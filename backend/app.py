import os
import time
import random
import joblib

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from google import genai
from google.genai import errors as genai_errors

from utils import clean_text

load_dotenv()

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

ml_model = joblib.load("models/model.pkl")
tfidf = joblib.load("models/tfidf.pkl")


class NewsRequest(BaseModel):
    text: str


@app.get("/")
def home():
    return {"message": "TruthLens AI Backend Running"}


@app.post("/predict")
def predict(news: NewsRequest):

    cleaned = clean_text(news.text)

    vector = tfidf.transform([cleaned])

    prediction = ml_model.predict(vector)[0]

    label = "REAL" if prediction == 1 else "FAKE"

    confidence = 100.0

    if hasattr(ml_model, "predict_proba"):
        probabilities = ml_model.predict_proba(vector)
        confidence = round(max(probabilities[0]) * 100, 2)

    prompt = f"""
You are an AI assistant helping explain machine learning predictions.

News Article:
{news.text}

Prediction:
{label}

Confidence:
{confidence}%

Write a concise explanation (3–5 sentences) that:
- Explains why the article may have been classified this way.
- Mentions that this is an ML prediction and not absolute fact.
- Advises users to verify important claims using trusted news sources.
Do not mention that you are Gemini.
"""

    explanation = None
    max_retries = 3

    for attempt in range(max_retries):
        try:
            response = client.models.generate_content(
                model="gemini-flash-latest",
                contents=prompt,
            )
            explanation = (
                response.text.strip()
                if response.text
                else "No explanation generated."
            )
            break
        except genai_errors.ServerError as e:
            # 503 UNAVAILABLE / 500 INTERNAL — transient, server-side overload.
            print(f"Gemini server error (attempt {attempt + 1}/{max_retries}):", e)
            if attempt < max_retries - 1:
                time.sleep((2 ** attempt) + random.uniform(0, 1))
        except genai_errors.ClientError as e:
            # Bad request, invalid key, quota exceeded, etc. — retrying won't help.
            print("Gemini client error:", e)
            break
        except Exception as e:
            print("Unexpected Gemini error:", e)
            break

    if explanation is None:
        explanation = (
            "Explanation could not be generated right now — the AI service is "
            "temporarily busy. Please try again in a moment."
        )

    return {
        "prediction": label,
        "confidence": confidence,
        "explanation": explanation,
    }
