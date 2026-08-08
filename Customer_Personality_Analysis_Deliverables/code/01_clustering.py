"""
01_clustering.py
Loads the cleaned customer personality dataset, engineers features,
selects the optimal number of clusters (elbow + silhouette), fits
K-Means, and saves the clustered dataset for downstream analysis.
"""
import pandas as pd
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score
from sklearn.decomposition import PCA

INPUT_CSV = "../data/customer_personality_cleaned.csv"
OUTPUT_CSV = "../data/df_clustered.csv"
CHART_DIR = "../charts/"

# ---------- Load ----------
df = pd.read_csv(INPUT_CSV)

# ---------- Feature engineering ----------
df['Total_Spending'] = df[['MntWines', 'MntFruits', 'MntMeatProducts',
                            'MntFishProducts', 'MntSweetProducts', 'MntGoldProds']].sum(axis=1)
df['Total_Purchases'] = df[['NumWebPurchases', 'NumCatalogPurchases',
                             'NumStorePurchases', 'NumDealsPurchases']].sum(axis=1)
df['Family_Size'] = (df['Kidhome'] + df['Teenhome'] +
                      df['Marital_Status'].isin(['Married', 'Together']).astype(int) + 1)
df['Children'] = df['Kidhome'] + df['Teenhome']
df['Total_Campaigns_Accepted'] = df[['AcceptedCmp1', 'AcceptedCmp2', 'AcceptedCmp3',
                                      'AcceptedCmp4', 'AcceptedCmp5', 'Response']].sum(axis=1)

# Remove extreme income outliers (a small number of records with income > $200K)
df = df[df['Income'] < 200000].reset_index(drop=True)

# ---------- Scale ----------
cluster_features = [
    'Income', 'Recency', 'Total_Spending', 'MntWines', 'MntFruits', 'MntMeatProducts',
    'MntFishProducts', 'MntSweetProducts', 'MntGoldProds', 'NumDealsPurchases',
    'NumWebPurchases', 'NumCatalogPurchases', 'NumStorePurchases', 'NumWebVisitsMonth',
    'Age', 'Family_Size', 'Children', 'Total_Campaigns_Accepted'
]
X = df[cluster_features].copy()
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# ---------- Select k via elbow + silhouette ----------
K_range = range(2, 9)
inertias, sil_scores = [], []
for k in K_range:
    km = KMeans(n_clusters=k, random_state=42, n_init=10)
    labels = km.fit_predict(X_scaled)
    inertias.append(km.inertia_)
    sil_scores.append(silhouette_score(X_scaled, labels))
    print(f"k={k}: inertia={km.inertia_:.0f}, silhouette={sil_scores[-1]:.4f}")

fig, axes = plt.subplots(1, 2, figsize=(12, 4.5))
axes[0].plot(list(K_range), inertias, marker='o', color='#2c3e50')
axes[0].set_xlabel('Number of Clusters (k)'); axes[0].set_ylabel('Inertia')
axes[0].set_title('Elbow Method'); axes[0].grid(alpha=0.3)
axes[1].plot(list(K_range), sil_scores, marker='o', color='#c0392b')
axes[1].set_xlabel('Number of Clusters (k)'); axes[1].set_ylabel('Silhouette Score')
axes[1].set_title('Silhouette Analysis'); axes[1].grid(alpha=0.3)
plt.tight_layout()
plt.savefig(CHART_DIR + '00_k_selection.png', dpi=150)
plt.close()

# k=4 selected: sits at the elbow bend, and silhouette stabilizes from here onward,
# giving the best balance of statistical fit and business interpretability.
K_FINAL = 4

# ---------- Fit final model ----------
km = KMeans(n_clusters=K_FINAL, random_state=42, n_init=10)
df['Cluster'] = km.fit_predict(X_scaled)
print("\nCluster sizes:\n", df['Cluster'].value_counts().sort_index())

# ---------- PCA for visualization ----------
pca = PCA(n_components=2, random_state=42)
pcs = pca.fit_transform(X_scaled)
df['PC1'], df['PC2'] = pcs[:, 0], pcs[:, 1]
print("Explained variance:", pca.explained_variance_ratio_)

df.to_csv(OUTPUT_CSV, index=False)
print(f"\nSaved clustered dataset to {OUTPUT_CSV}")
