"""
03_visualizations.py
Activity 7: Generates the full visualization package -
distribution, income, spending, product heatmap, channel comparison,
campaign response, recency, radar chart, and PCA cluster plot.
"""
import pandas as pd
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import seaborn as sns

df = pd.read_csv("../data/df_clustered.csv")
CHART_DIR = "../charts/"

colors = ['#3498db', '#e67e22', '#27ae60', '#9b59b6']
cluster_names_short = {0: 'Budget-Conscious', 1: 'Discount-Driven',
                        2: 'Premium Loyal', 3: 'Affluent Digital'}
cluster_names_full = {0: 'Budget-Conscious\nSingles', 1: 'Discount-Driven\nFamilies',
                       2: 'Premium Loyal\nCustomers', 3: 'Affluent Digital\nShoppers'}
plt.rcParams.update({'font.size': 10})

# 1. Cluster distribution
fig, ax = plt.subplots(figsize=(7, 5))
counts = df['Cluster'].value_counts().sort_index()
bars = ax.bar([cluster_names_full[i] for i in counts.index], counts.values, color=colors)
for b in bars:
    ax.text(b.get_x() + b.get_width() / 2, b.get_height() + 5, str(int(b.get_height())),
            ha='center', fontweight='bold')
ax.set_ylabel('Number of Customers'); ax.set_title('Cluster Distribution')
plt.xticks(fontsize=9); plt.tight_layout()
plt.savefig(CHART_DIR + '01_cluster_distribution.png', dpi=150); plt.close()

# 2. Income comparison
fig, ax = plt.subplots(figsize=(7, 5))
bp = ax.boxplot([df[df.Cluster == c]['Income'] for c in range(4)],
                 tick_labels=[cluster_names_full[i] for i in range(4)], patch_artist=True)
for patch, c in zip(bp['boxes'], colors):
    patch.set_facecolor(c); patch.set_alpha(0.7)
ax.set_ylabel('Income ($)'); ax.set_title('Income Comparison by Cluster')
plt.xticks(fontsize=9); plt.tight_layout()
plt.savefig(CHART_DIR + '02_income_comparison.png', dpi=150); plt.close()

# 3. Total spending comparison
fig, ax = plt.subplots(figsize=(7, 5))
spend_mean = df.groupby('Cluster')['Total_Spending'].mean()
bars = ax.bar([cluster_names_full[i] for i in range(4)], spend_mean, color=colors)
for b in bars:
    ax.text(b.get_x() + b.get_width() / 2, b.get_height() + 15, f"${b.get_height():,.0f}",
            ha='center', fontweight='bold')
ax.set_ylabel('Avg Total Spending ($)'); ax.set_title('Total Spending Comparison by Cluster')
plt.xticks(fontsize=9); plt.tight_layout()
plt.savefig(CHART_DIR + '03_spending_comparison.png', dpi=150); plt.close()

# 4. Product preference heatmap
prod_cols = ['MntWines', 'MntFruits', 'MntMeatProducts', 'MntFishProducts', 'MntSweetProducts', 'MntGoldProds']
prod_labels = ['Wine', 'Fruit', 'Meat', 'Fish', 'Sweets', 'Gold']
heat = df.groupby('Cluster')[prod_cols].mean()
heat.index = [cluster_names_short[i] for i in heat.index]
heat.columns = prod_labels
fig, ax = plt.subplots(figsize=(8, 5))
sns.heatmap(heat, annot=True, fmt='.0f', cmap='YlGnBu', ax=ax, cbar_kws={'label': 'Avg Spend ($)'})
ax.set_title('Product Preference Heatmap (Avg Spend by Cluster)')
plt.tight_layout()
plt.savefig(CHART_DIR + '04_product_heatmap.png', dpi=150); plt.close()

# 5. Channel comparison
chan_cols = ['NumWebPurchases', 'NumCatalogPurchases', 'NumStorePurchases', 'NumDealsPurchases']
chan_labels = ['Web', 'Catalog', 'Store', 'Deals']
chan = df.groupby('Cluster')[chan_cols].mean()
fig, ax = plt.subplots(figsize=(8.5, 5))
x = np.arange(4); width = 0.2
for i, (col, lab) in enumerate(zip(chan_cols, chan_labels)):
    ax.bar(x + i * width, chan[col], width, label=lab)
ax.set_xticks(x + 1.5 * width); ax.set_xticklabels([cluster_names_short[i] for i in range(4)])
ax.set_ylabel('Avg Purchases'); ax.set_title('Purchasing Channel Comparison by Cluster')
ax.legend(); plt.tight_layout()
plt.savefig(CHART_DIR + '05_channel_comparison.png', dpi=150); plt.close()

# 6. Campaign response comparison
camp_cols = ['AcceptedCmp1', 'AcceptedCmp2', 'AcceptedCmp3', 'AcceptedCmp4', 'AcceptedCmp5', 'Response']
camp_labels = ['Cmp1', 'Cmp2', 'Cmp3', 'Cmp4', 'Cmp5', 'Final']
camp = df.groupby('Cluster')[camp_cols].mean() * 100
fig, ax = plt.subplots(figsize=(8.5, 5))
for i, c in enumerate(range(4)):
    ax.plot(camp_labels, camp.loc[c], marker='o', label=cluster_names_short[c], color=colors[i])
ax.set_ylabel('Acceptance Rate (%)'); ax.set_title('Campaign Response Comparison by Cluster')
ax.legend(); ax.grid(alpha=0.3); plt.tight_layout()
plt.savefig(CHART_DIR + '06_campaign_response.png', dpi=150); plt.close()

# 7. Recency comparison
fig, ax = plt.subplots(figsize=(7, 5))
rec = df.groupby('Cluster')['Recency'].mean()
bars = ax.bar([cluster_names_short[i] for i in range(4)], rec, color=colors)
for b in bars:
    ax.text(b.get_x() + b.get_width() / 2, b.get_height() + 0.5, f"{b.get_height():.1f}",
            ha='center', fontweight='bold')
ax.set_ylabel('Avg Days Since Last Purchase'); ax.set_title('Recency Comparison by Cluster')
plt.tight_layout()
plt.savefig(CHART_DIR + '07_recency_comparison.png', dpi=150); plt.close()

# 8. Radar chart
radar_cols = ['Income', 'Total_Spending', 'NumWebPurchases', 'NumCatalogPurchases',
              'NumStorePurchases', 'NumDealsPurchases', 'Total_Campaigns_Accepted', 'Recency']
radar_labels = ['Income', 'Spending', 'Web\nPurchases', 'Catalog\nPurchases',
                 'Store\nPurchases', 'Deal\nPurchases', 'Campaign\nAcceptance', 'Recency\n(inverted)']
means = df.groupby('Cluster')[radar_cols].mean()
norm = means.copy()
for col in radar_cols:
    if col == 'Recency':
        norm[col] = 1 - (means[col] - means[col].min()) / (means[col].max() - means[col].min())
    else:
        norm[col] = (means[col] - means[col].min()) / (means[col].max() - means[col].min())

angles = np.linspace(0, 2 * np.pi, len(radar_labels), endpoint=False).tolist()
angles += angles[:1]
fig, ax = plt.subplots(figsize=(8, 8), subplot_kw=dict(polar=True))
for i, c in enumerate(range(4)):
    vals = norm.loc[c].tolist(); vals += vals[:1]
    ax.plot(angles, vals, linewidth=2, label=cluster_names_short[c], color=colors[i])
    ax.fill(angles, vals, alpha=0.1, color=colors[i])
ax.set_xticks(angles[:-1]); ax.set_xticklabels(radar_labels, fontsize=9)
ax.set_yticklabels([])
ax.set_title('Radar Chart: Cluster Characteristics (Normalized)', pad=20)
ax.legend(loc='upper right', bbox_to_anchor=(1.3, 1.1))
plt.tight_layout()
plt.savefig(CHART_DIR + '08_radar_chart.png', dpi=150); plt.close()

# 9. PCA visualization
fig, ax = plt.subplots(figsize=(8, 6))
for i, c in enumerate(range(4)):
    sub = df[df.Cluster == c]
    ax.scatter(sub['PC1'], sub['PC2'], s=15, alpha=0.5, color=colors[i], label=cluster_names_short[c])
ax.set_xlabel('Principal Component 1'); ax.set_ylabel('Principal Component 2')
ax.set_title('PCA Cluster Visualization'); ax.legend()
plt.tight_layout()
plt.savefig(CHART_DIR + '09_pca_clusters.png', dpi=150); plt.close()

print("All 10 charts generated in", CHART_DIR)
