# Customer Personality Analysis — Cluster Evaluation & Profiling

## Folder contents

**/data**
- `customer_personality_cleaned.csv` — original cleaned input dataset (2,237 customers)
- `df_clustered.csv` — dataset with engineered features + assigned Cluster label + PCA coordinates
- `act1_demographics.csv`, `act2_spending.csv`, `act3_channels_engagement.csv`, `act4_campaigns.csv` — per-activity comparison tables
- `full_cluster_summary.csv` — master table of all metrics by cluster

**/code**
- `01_clustering.py` — feature engineering, k selection (elbow + silhouette), K-Means fit, PCA
- `02_cluster_profiling.py` — Activities 1–4: demographic, spending, channel, and campaign analysis
- `03_visualizations.py` — Activity 7: generates the full 10-chart visualization package
- `04_build_word_report.js` — Node/docx-js script that compiles the final Word report

Run order: `01_clustering.py` → `02_cluster_profiling.py` → `03_visualizations.py` → `node 04_build_word_report.js`
(Python scripts assume they're run from inside `/code`, with `../data` and `../charts` as relative paths.)

**/charts**
Full visualization package (10 PNGs): k-selection, cluster distribution, income, spending,
product heatmap, channel comparison, campaign response, recency, radar chart, PCA plot.

**/report**
- `Customer_Profiling_Report.docx` — final compiled report covering all 7 activities:
  demographics, spending behavior, channel & engagement, campaign analysis, segment naming,
  customer personas, and the visualization package with final recommendations.

## Summary of segments (k=4, chosen via elbow + silhouette analysis)

| Segment | Size | Avg Income | Avg Spend | Campaign Response |
|---|---|---|---|---|
| Premium Loyal Customers | 553 | $76,173 | $1,281 | 30.6% |
| Affluent Digital Shoppers | 572 | $59,132 | $766 | 11.2% |
| Discount-Driven Families | 430 | $41,973 | $127 | 7.7% |
| Budget-Conscious Singles | 682 | $32,264 | $103 | 10.0% |
