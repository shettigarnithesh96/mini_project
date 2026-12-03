import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.svm import SVC
from sklearn.neighbors import KNeighborsClassifier
from sklearn.naive_bayes import GaussianNB
from sklearn.multioutput import MultiOutputClassifier
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.metrics import accuracy_score, confusion_matrix, classification_report


# Load Dataset
Data = pd.read_csv("pregnancy_monitoring.csv")
print(Data.head(10))

# Dataset Info
print(Data.info())


# Handle Missing Values
# Fill missing categorical values
Data['Symptoms'] = Data['Symptoms'].fillna('No Symptoms Reported')

# Fill numeric and categorical columns
num_cols = Data.select_dtypes(include=['number']).columns
cat_cols = Data.select_dtypes(include=['object']).columns

for col in num_cols:
    Data[col].fillna(Data[col].median(), inplace=True)
for col in cat_cols:
    Data[col].fillna(Data[col].mode()[0], inplace=True)

encoder = LabelEncoder()
for col in cat_cols:
    Data[col] = encoder.fit_transform(Data[col])

# Features and Targets
#last two columns are target variables:(Risk_Level and Diet_Recommendation)
X =Data.drop('Risk_Level',axis=1)
y =Data['Risk_Level']


# Features and Targets
#last two columns are target variables:(Risk_Level and Diet_Recommendation)
X =Data.drop('Risk_Level',axis=1)
y =Data['Risk_Level']

# Split dataset into train and test
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Feature Scaling
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

# Random Forest Classifier Model
random_forest = RandomForestClassifier(n_estimators=100,max_depth=5,min_samples_split=10,random_state=42)

random_forest.fit(X_train_scaled, y_train)

# Prediction
y_pred = random_forest.predict(X_test_scaled)

accuracy_RF=accuracy_score(y_test,y_pred)
print(f'Random Forest Accuracy:{accuracy_RF:.2f}')


svm=SVC(kernel='linear', random_state=42)

svm.fit(X_train_scaled, y_train)


y_pred = svm.predict(X_test_scaled)

accuracy_SVM=accuracy_score(y_test,y_pred)
print(f'SVM Accuracy:{accuracy_SVM:.2f}')

KNN=KNeighborsClassifier(n_neighbors=200)

KNN.fit(X_train_scaled, y_train)

y_pred = KNN.predict(X_test_scaled)


accuracy_KNN=accuracy_score(y_test,y_pred)
print(f'KNN Accuracy:{accuracy_KNN:.2f}')

GNB=GaussianNB()

GNB.fit(X_train_scaled, y_train)

y_pred = GNB.predict(X_test_scaled)

accuracy_GNB=accuracy_score(y_test,y_pred)
print(f'GNB Accuracy:{accuracy_GNB:.2f}')

models = ['Random Forest', 'SVM', 'KNN', 'Gaussian NB']
accuracies = [accuracy_RF, accuracy_SVM, accuracy_KNN, accuracy_GNB]

plt.figure(figsize=(8,5))
bars = plt.bar(models, accuracies, color=['skyblue', 'lightgreen', 'salmon', 'orange'])
for bar in bars:
    yval = bar.get_height()
    plt.text(bar.get_x() + bar.get_width()/2, yval + 0.01, f"{yval:.2f}", ha='center', va='bottom')
plt.ylim(0, 1)
plt.ylabel('Accuracy')
plt.title('Comparison of Model Accuracies')
plt.show()


plt.figure(figsize=(8,5))
sns.countplot(data=Data, x='Risk_Level')
plt.title("Bar Graph – Risk Level Count")
plt.xlabel("Risk Level")
plt.ylabel("Count")
plt.tight_layout()
plt.show()

plt.figure(figsize=(8,5))
sns.scatterplot(data=Data, x='Age', y='BP_Systolic', hue='Risk_Level')
plt.title("Scatter Plot – Age vs Blood Pressure")
plt.xlabel("Age")
plt.ylabel("Blood Pressure")
plt.tight_layout()
plt.show()