"""
02_cluster_profiling.py
Activities 1-4: Demographic, spending, channel/engagement, and campaign
analysis on the clustered dataset. Saves each comparison table as CSV.
"""
import pandas as pd

df = pd.read_csv("../data/df_clustered.csv")
OUT = "../data/"

# ---------- Activity 1: Demographics ----------
demo = df.groupby('Cluster').agg(
    N=('ID', 'count'),
    Avg_Age=('Age', 'mean'),
    Avg_Income=('Income', 'mean'),
    Avg_Family_Size=('Family_Size', 'mean'),
    Avg_Children=('Children', 'mean'),
).round(1)
print("=== Activity 1: Demographics ===")
print(demo, "\n")
demo.to_csv(OUT + "act1_demographics.csv")

education = (pd.crosstab(df['Cluster'], df['Education'], normalize='index') * 100).round(1)
marital = (pd.crosstab(df['Cluster'], df['Marital_Status'], normalize='index') * 100).round(1)
education.to_csv(OUT + "act1_education_pct.csv")
marital.to_csv(OUT + "act1_marital_pct.csv")

# ---------- Activity 2: Spending ----------
spend_cols = ['Total_Spending', 'MntWines', 'MntFruits', 'MntMeatProducts',
              'MntFishProducts', 'MntSweetProducts', 'MntGoldProds']
spend = df.groupby('Cluster')[spend_cols].mean().round(1)
print("=== Activity 2: Spending ===")
print(spend, "\n")
spend.to_csv(OUT + "act2_spending.csv")

product_share = (spend[spend_cols[1:]].div(spend['Total_Spending'], axis=0) * 100).round(1)
product_share.to_csv(OUT + "act2_product_share_pct.csv")

# ---------- Activity 3: Channels & Engagement ----------
chan_cols = ['NumWebPurchases', 'NumCatalogPurchases', 'NumStorePurchases',
             'NumDealsPurchases', 'NumWebVisitsMonth', 'Recency']
chan = df.groupby('Cluster')[chan_cols].mean().round(2)
print("=== Activity 3: Channels & Engagement ===")
print(chan, "\n")
chan.to_csv(OUT + "act3_channels_engagement.csv")

# ---------- Activity 4: Campaigns ----------
camp_cols = ['AcceptedCmp1', 'AcceptedCmp2', 'AcceptedCmp3', 'AcceptedCmp4',
             'AcceptedCmp5', 'Response', 'Complain']
camp = (df.groupby('Cluster')[camp_cols].mean() * 100).round(1)
camp['Total_Campaigns_Accepted_avg'] = df.groupby('Cluster')['Total_Campaigns_Accepted'].mean().round(2)
print("=== Activity 4: Campaign Response ===")
print(camp, "\n")
camp.to_csv(OUT + "act4_campaigns.csv")

# ---------- Master cluster summary table ----------
summary_cols = ['Age', 'Income', 'Family_Size', 'Children', 'Total_Spending',
                 'MntWines', 'MntFruits', 'MntMeatProducts', 'MntFishProducts',
                 'MntSweetProducts', 'MntGoldProds', 'NumWebPurchases',
                 'NumCatalogPurchases', 'NumStorePurchases', 'NumDealsPurchases',
                 'NumWebVisitsMonth', 'Recency', 'Total_Campaigns_Accepted', 'Response']
summary = df.groupby('Cluster')[summary_cols].mean().round(1)
summary['N'] = df['Cluster'].value_counts().sort_index()
summary.to_csv(OUT + "full_cluster_summary.csv")
print("=== Full Cluster Summary ===")
print(summary.T)
