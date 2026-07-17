import numpy as np
import pandas as pd
import joblib

true=pd.read_csv("data/true.csv")
fake=pd.read_csv("data/fake.csv")

print(true.head())

fake["label"]=0
true["label"]=1

df=pd.concat([fake,true],axis=0)

#eda
print(df.info())
print(df.shape)
print(df.describe())
print(df.isnull().sum())

df.dropna(inplace=True)
df.drop_duplicates(subset=["text"])


#cleaning
import string
from nltk.tokenize import word_tokenize
from nltk.corpus import stopwords
from nltk.stem import WordNetLemmatizer

stop_words = set(stopwords.words("english"))
lemmatizer = WordNetLemmatizer()

def clean_text(text):
    text = str(text).lower()

    
    words = word_tokenize(text)

    
    words = [
        lemmatizer.lemmatize(word)
        for word in words
        if word.isalpha() and word not in stop_words
    ]

    return " ".join(words)

df["text"] = df["text"].apply(clean_text)

#feature and label
X=df["text"]
y=df["label"]
 
 #train test split
from sklearn.model_selection import train_test_split
X_train,X_test,y_train,y_test=train_test_split(X,y,test_size=0.2,random_state=42)



#FEATURE extraction
from sklearn.feature_extraction.text import TfidfVectorizer
tfidf_vectorizer = TfidfVectorizer(max_features=3000,ngram_range=(1,2),min_df=3)
X_train_tfidf=tfidf_vectorizer.fit_transform(X_train)
X_test_tfidf=tfidf_vectorizer.transform(X_test)


#Models
from sklearn.metrics import accuracy_score,f1_score,classification_report
from sklearn.naive_bayes import MultinomialNB
from sklearn.linear_model import LogisticRegression
from sklearn.svm import SVC
from sklearn.ensemble import RandomForestClassifier

results=[]

models={
 "logistic Regression":LogisticRegression(max_iter=1000),
 "Naive Bayes": MultinomialNB(),
 "SVM":SVC(kernel="linear", probability=True),
 "RandomForest":RandomForestClassifier(n_estimators=50,random_state=42)
}

best_acc=0
best_model=None
best_name=" "
for name,model in models.items():
  model.fit(X_train_tfidf,y_train)
  y_pred=model.predict(X_test_tfidf)

  acc=accuracy_score(y_test,y_pred)
  f1=f1_score(y_test,y_pred)

  print(f"{name} -> Accuracy: {acc:.4f}, F1 Score: {f1:.4f}")

  if acc > best_acc:
     best_acc = acc
     best_model = model
     best_name = name

 
import os
os.makedirs("models", exist_ok=True)

joblib.dump(best_model,"models/model.pkl")
joblib.dump(tfidf_vectorizer,"models/tfidf.pkl")

print(f"Best Model:{best_name}")
print("Model Saved Successfully")

