const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell,
  WidthType, ShadingType, AlignmentType, ImageRun, BorderStyle, PageBreak, VerticalAlign
} = require("docx");

const IMG = "/home/claude/charts/";

function img(path, width, height) {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { before: 200, after: 200 },
    children: [
      new ImageRun({
        type: "png",
        data: fs.readFileSync(path),
        transformation: { width, height },
      }),
    ],
  });
}

function h1(text) {
  return new Paragraph({ text, heading: HeadingLevel.HEADING_1, spacing: { before: 400, after: 200 } });
}
function h2(text) {
  return new Paragraph({ text, heading: HeadingLevel.HEADING_2, spacing: { before: 300, after: 150 } });
}
function h3(text) {
  return new Paragraph({ text, heading: HeadingLevel.HEADING_3, spacing: { before: 200, after: 100 } });
}
function body(text, opts = {}) {
  return new Paragraph({
    spacing: { after: 150 },
    children: [new TextRun({ text, ...opts })],
  });
}
function bullet(text) {
  return new Paragraph({
    text,
    bullet: { level: 0 },
    spacing: { after: 80 },
  });
}
function caption(text) {
  return new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 300 },
    children: [new TextRun({ text, italics: true, size: 18, color: "555555" })],
  });
}

// Table helper: headerRow = [str,...], rows = [[str,...], ...]
function makeTable(headerRow, rows, colWidths) {
  const totalWidth = 9360; // usable width in DXA for letter w/ margins
  const widths = colWidths || headerRow.map(() => Math.floor(totalWidth / headerRow.length));

  const headerCells = headerRow.map((text, i) => new TableCell({
    width: { size: widths[i], type: WidthType.DXA },
    shading: { type: ShadingType.CLEAR, fill: "2C3E50" },
    verticalAlign: VerticalAlign.CENTER,
    children: [new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ text, bold: true, color: "FFFFFF", size: 18 })],
    })],
  }));

  const bodyRows = rows.map((row, ri) => new TableRow({
    children: row.map((cell, i) => new TableCell({
      width: { size: widths[i], type: WidthType.DXA },
      shading: { type: ShadingType.CLEAR, fill: ri % 2 === 0 ? "FFFFFF" : "F2F4F5" },
      verticalAlign: VerticalAlign.CENTER,
      children: [new Paragraph({
        alignment: i === 0 ? AlignmentType.LEFT : AlignmentType.CENTER,
        children: [new TextRun({ text: String(cell), size: 18 })],
      })],
    })),
  }));

  return new Table({
    width: { size: totalWidth, type: WidthType.DXA },
    columnWidths: widths,
    rows: [new TableRow({ children: headerCells, tableHeader: true }), ...bodyRows],
  });
}

// ============ DATA ============
const clusters = [
  {
    id: 0, name: "Budget-Conscious Singles & Small Families", n: 682,
    age: 48.9, income: 32264, family: 2.4, children: 0.8,
    spend: 103, wine: 41, fruit: 6.0, meat: 25, fish: 8.5, sweet: 6.0, gold: 16.1,
    web: 2.2, cat: 0.6, store: 3.2, deals: 1.7, visits: 6.6, recency: 48.5,
    campaigns: 0.19, response: 10.0,
  },
  {
    id: 1, name: "Discount-Driven Families", n: 430,
    age: 59.9, income: 41973, family: 3.7, children: 2.0,
    spend: 127, wine: 73, fruit: 3.5, meat: 27, fish: 5.1, sweet: 3.5, gold: 14.6,
    web: 2.4, cat: 0.7, store: 3.5, deals: 2.8, visits: 6.2, recency: 50.5,
    campaigns: 0.17, response: 7.7,
  },
  {
    id: 2, name: "Premium Loyal Customers", n: 553,
    age: 55.6, income: 76173, family: 1.8, children: 0.2,
    spend: 1281, wine: 623, fruit: 52.2, meat: 405, fish: 80.4, sweet: 53.1, gold: 66.6,
    web: 5.1, cat: 6.1, store: 8.4, deals: 1.2, visits: 2.8, recency: 50.2,
    campaigns: 1.04, response: 30.6,
  },
  {
    id: 3, name: "Affluent Digital Shoppers", n: 572,
    age: 58.3, income: 59132, family: 2.8, children: 1.1,
    spend: 766, wine: 475, fruit: 24.5, meat: 148, fish: 33.8, sweet: 24.7, gold: 59.7,
    web: 6.6, cat: 3.3, store: 8.1, deals: 3.7, visits: 5.6, recency: 47.8,
    campaigns: 0.38, response: 11.2,
  },
];
const fmt = (n) => n.toLocaleString("en-US");

const children = [];

// ===== TITLE PAGE =====
children.push(
  new Paragraph({ spacing: { before: 2000 }, alignment: AlignmentType.CENTER,
    children: [new TextRun({ text: "Customer Personality Analysis", bold: true, size: 56, color: "2C3E50" })] }),
  new Paragraph({ spacing: { before: 200, after: 600 }, alignment: AlignmentType.CENTER,
    children: [new TextRun({ text: "Cluster Evaluation & Customer Profiling Report", size: 32, color: "555555" })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 800 },
    children: [new TextRun({ text: "Module 7: Cluster Evaluation & Customer Profiling", size: 22, italics: true })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 100 },
    children: [new TextRun({ text: "Dataset: Customer Personality Analysis Dataset (2,237 customers)", size: 22, italics: true })] }),
  new Paragraph({ children: [new PageBreak()] }),
);

// ===== EXECUTIVE SUMMARY =====
children.push(h1("Executive Summary"));
children.push(body(
  "This report converts unsupervised machine-learning clusters into actionable, business-ready customer segments. Using K-Means clustering on standardized demographic, spending, channel, and engagement features, four statistically distinct and commercially meaningful customer segments were identified across 2,237 customers. Each segment is profiled below across demographics, purchasing behavior, marketing engagement, and business value, followed by named personas and tailored marketing recommendations."
));
children.push(makeTable(
  ["Segment", "Size", "Avg Income", "Avg Spending", "Campaign Response"],
  clusters.map(c => [c.name, `${c.n} (${(c.n/2237*100).toFixed(1)}%)`, `$${fmt(c.income)}`, `$${fmt(c.spend)}`, `${c.response.toFixed(1)}%`]),
  [3200, 1500, 1700, 1700, 1260]
));
children.push(new Paragraph({ spacing: { after: 200 } }));

// ===== METHODOLOGY =====
children.push(h1("Methodology"));
children.push(body(
  "Eighteen features spanning income, recency, product spending, purchase channels, age, family composition, and campaign acceptance were standardized (z-score) and clustered using K-Means. The optimal number of clusters was selected using the elbow method and silhouette analysis, both of which pointed to k = 4 as the point where additional clusters yielded diminishing statistical and interpretive returns."
));
children.push(img(IMG + "00_k_selection.png", 580, 218));
children.push(caption("Figure 1. Elbow method (left) and silhouette analysis (right) used to select k = 4."));

children.push(h1("Activity 1: Cluster Statistics & Demographic Analysis"));
children.push(body("The four clusters differ sharply on income and family composition, the two strongest demographic drivers of segment membership."));
children.push(makeTable(
  ["Segment", "N", "Avg Age", "Avg Income", "Family Size", "Children"],
  clusters.map(c => [c.name, c.n, c.age, `$${fmt(c.income)}`, c.family, c.children]),
  [3200, 900, 1300, 1700, 1300, 1160]
));
children.push(new Paragraph({ spacing: { after: 200 } }));
children.push(img(IMG + "01_cluster_distribution.png", 380, 271));
children.push(img(IMG + "02_income_comparison.png", 380, 271));
children.push(caption("Figure 2. Cluster size distribution and income comparison across segments."));
children.push(bullet("Premium Loyal Customers have the highest income (~$76K) and the smallest households — largely income-rich, family-light professionals."));
children.push(bullet("Discount-Driven Families have the largest households (3.7 members, 2.0 children) but comparatively modest income (~$42K)."));
children.push(bullet("Budget-Conscious Singles are the youngest segment (48.9 yrs) with the lowest income (~$32K)."));
children.push(bullet("Affluent Digital Shoppers sit in the upper-middle income band (~$59K) with moderate family size."));

// ===== ACTIVITY 2 =====
children.push(h1("Activity 2: Spending Behavior Analysis"));
children.push(body("Total spending varies by more than 12x between the highest and lowest-spending segments, driven overwhelmingly by wine and meat purchases."));
children.push(makeTable(
  ["Segment", "Total", "Wine", "Fruit", "Meat", "Fish", "Sweets", "Gold"],
  clusters.map(c => [c.name, `$${fmt(c.spend)}`, `$${c.wine}`, `$${c.fruit}`, `$${c.meat}`, `$${c.fish}`, `$${c.sweet}`, `$${c.gold}`]),
  [2560, 1000, 1000, 1000, 1000, 1000, 900, 900]
));
children.push(new Paragraph({ spacing: { after: 200 } }));
children.push(img(IMG + "03_spending_comparison.png", 380, 271));
children.push(img(IMG + "04_product_heatmap.png", 400, 250));
children.push(caption("Figure 3. Total spending by segment (left) and product-level spending heatmap (right)."));
children.push(bullet("Highest-spending segment: Premium Loyal Customers ($1,281/yr avg) — premium product buyers across every category, especially meat and wine."));
children.push(bullet("Lowest-spending segments: Budget-Conscious Singles ($103) and Discount-Driven Families ($127) — both are budget-conscious, wine-only spenders with negligible spend on perishables."));
children.push(bullet("Affluent Digital Shoppers ($766) are strong secondary spenders, especially on wine and gold products."));

// ===== ACTIVITY 3 =====
children.push(h1("Activity 3: Shopping Channel & Customer Engagement Analysis"));
children.push(body("Channel preference diverges clearly: high-value segments favor catalog and web; budget segments over-index on deals and browse the website often without buying."));
children.push(makeTable(
  ["Segment", "Web", "Catalog", "Store", "Deals", "Web Visits/Mo", "Recency (days)"],
  clusters.map(c => [c.name, c.web, c.cat, c.store, c.deals, c.visits, c.recency]),
  [2960, 1100, 1150, 1000, 1000, 1400, 1150]
));
children.push(new Paragraph({ spacing: { after: 200 } }));
children.push(img(IMG + "05_channel_comparison.png", 480, 282));
children.push(caption("Figure 4. Average purchases by channel, by segment."));
children.push(img(IMG + "07_recency_comparison.png", 380, 271));
children.push(caption("Figure 5. Average days since last purchase, by segment."));
children.push(bullet("Digital-first: Affluent Digital Shoppers (6.6 web purchases/yr, highest of any channel for any segment)."));
children.push(bullet("Catalog-oriented: Premium Loyal Customers (6.1 catalog purchases/yr — far above other segments)."));
children.push(bullet("Deal-seeking: Discount-Driven Families (2.8 deal purchases/yr, alongside the highest website-visit-to-purchase ratio, indicating price comparison behavior)."));
children.push(bullet("Store-oriented: Premium Loyal and Affluent Digital Shoppers both purchase heavily in-store (8+ purchases/yr) alongside their other channels."));
children.push(bullet("All segments show similar recency (~48–50 days), so no segment is meaningfully more \"inactive\" than another on pure recency — engagement differences are better explained by campaign response (Activity 4)."));

// ===== ACTIVITY 4 =====
children.push(h1("Activity 4: Marketing Campaign Analysis"));
children.push(body("Campaign responsiveness is the sharpest differentiator of all: Premium Loyal Customers accept campaigns at 3–5x the rate of every other segment."));
children.push(makeTable(
  ["Segment", "Avg Campaigns Accepted (of 6)", "Final Campaign Response", "Complaint Rate"],
  [
    ["Budget-Conscious Singles", "0.19", "10.0%", "0.9%"],
    ["Discount-Driven Families", "0.17", "7.7%", "1.2%"],
    ["Premium Loyal Customers", "1.04", "30.6%", "0.5%"],
    ["Affluent Digital Shoppers", "0.38", "11.2%", "1.0%"],
  ],
  [3200, 2500, 2160, 1500]
));
children.push(new Paragraph({ spacing: { after: 200 } }));
children.push(img(IMG + "06_campaign_response.png", 480, 282));
children.push(caption("Figure 6. Acceptance rate by campaign (Cmp1–5) and final campaign, by segment."));
children.push(bullet("Campaign-responsive: Premium Loyal Customers — accept campaigns at more than double the rate of any other group and have the lowest complaint rate."));
children.push(bullet("Marketing-resistant: Discount-Driven Families and Budget-Conscious Singles both show near-zero acceptance on Campaigns 1–5 and the lowest final response rate."));
children.push(bullet("Requiring re-engagement: Affluent Digital Shoppers spend well but respond to campaigns only modestly (11.2%) — a high-value segment that isn't yet being converted by current campaign messaging."));

// ===== ACTIVITY 5 =====
children.push(h1("Activity 5: Business Segmentation & Cluster Naming"));
children.push(h2("Segment 1 (Cluster 2): Premium Loyal Customers"));
children.push(body("Highest income, highest spend across every product category, and by far the highest campaign acceptance rate. Small households, catalog- and store-oriented. This is the business's core high-value, high-loyalty segment."));
children.push(h2("Segment 2 (Cluster 3): Affluent Digital Shoppers"));
children.push(body("Second-highest income and spend, and the heaviest web purchasers of any segment. Moderate campaign response suggests strong latent value that current campaigns under-convert."));
children.push(h2("Segment 3 (Cluster 1): Discount-Driven Families"));
children.push(body("Largest households and most children, but the lowest income, lowest spend, and lowest campaign response of all segments. Heavy deal-purchase reliance signals strong price sensitivity."));
children.push(h2("Segment 4 (Cluster 0): Budget-Conscious Singles & Small Families"));
children.push(body("Youngest and lowest-income segment, smallest average spend excluding Discount-Driven Families. Frequent website browsing without converting into large baskets."));

children.push(h2("Commercial Usefulness & Recommended Strategy"));
children.push(makeTable(
  ["Segment", "Commercial Value", "Recommended Strategy"],
  [
    ["Premium Loyal Customers", "Very High — protect & grow", "VIP loyalty perks, early access, cross-sell premium bundles, catalog-led offers"],
    ["Affluent Digital Shoppers", "High — convert", "Targeted digital campaigns, personalized web offers, retarget cart abandoners"],
    ["Discount-Driven Families", "Low-Medium — activate on price", "Family bundle deals, coupon-led campaigns, value-tier promotions"],
    ["Budget-Conscious Singles", "Low — nurture long-term", "Low-cost entry offers, loyalty-point accumulation, low-frequency email nurture"],
  ],
  [2660, 2260, 4440]
));
children.push(new Paragraph({ spacing: { after: 200 } }));

// ===== ACTIVITY 6: PERSONAS =====
children.push(new Paragraph({ children: [new PageBreak()] }));
children.push(h1("Activity 6: Customer Persona Development"));

const personas = [
  {
    name: "\"Margaret, the Loyal Gourmet\"", cluster: "Premium Loyal Customers",
    age: "50–65", income: "$70K–$95K", family: "Married or partnered, no/adult children",
    habits: "Frequent, high-value purchases across catalog, store, and web; buys often and broadly",
    products: "Wine, meat, fish — premium and perishable categories",
    channel: "Catalog-led, supplemented by store visits",
    responsiveness: "Very high — accepts over 1 campaign on average, 30.6% final response rate",
    challenges: "Small pool size relative to total base; risk of being under-marketed to since they already convert well",
    strategy: "VIP/loyalty program, early access to premium products, personalized catalog mailings",
    clv: "Highest of all segments — top priority for retention investment",
  },
  {
    name: "\"David, the Convenience Spender\"", cluster: "Affluent Digital Shoppers",
    age: "48–68", income: "$50K–$70K", family: "Married with 1–2 children, moderate household size",
    habits: "Buys frequently online and in-store; second-highest spender overall",
    products: "Wine and gold products, moderate meat spend",
    channel: "Web-first, strong store secondary",
    responsiveness: "Moderate — 11.2% response, under-converted relative to spend",
    challenges: "High value but not yet loyal; campaign messaging isn't landing",
    strategy: "Personalized digital retargeting, app-based offers, behavior-triggered emails",
    clv: "High — high current value, high potential if campaign response improves",
  },
  {
    name: "\"Sofia, the Budget-Minded Parent\"", cluster: "Discount-Driven Families",
    age: "55–70", income: "$35K–$50K", family: "Largest households — married, 2+ children",
    habits: "Shops around, relies heavily on deals, low overall spend",
    products: "Wine dominant, minimal spend elsewhere",
    channel: "Store-first, high deal-purchase share (29.8%)",
    responsiveness: "Lowest of all segments — 7.7% response",
    challenges: "Price-sensitive, hardest to convert via traditional campaigns",
    strategy: "Family-size bundles, coupon/discount-led campaigns, value messaging",
    clv: "Low — but large volume of households; incremental margin from deal efficiency",
  },
  {
    name: "\"Alex, the Casual Browser\"", cluster: "Budget-Conscious Singles & Small Families",
    age: "40–55", income: "$25K–$40K", family: "Single or small family, few/no children",
    habits: "Visits the website often (6.6 visits/mo) but converts rarely, lowest spend",
    products: "Wine-dominant, minimal spend elsewhere",
    channel: "Store-first with high web-visit-to-purchase ratio",
    responsiveness: "Low-moderate — 10.0% response",
    challenges: "High browsing intent not converting into purchases",
    strategy: "Entry-level offers, cart-abandonment nudges, loyalty point accumulation to build habit",
    clv: "Lowest — long-term nurture segment, not a near-term revenue driver",
  },
];

for (const p of personas) {
  children.push(h2(`${p.name} — ${p.cluster}`));
  const rows = [
    ["Age Range", p.age], ["Income Level", p.income], ["Family Status", p.family],
    ["Shopping Habits", p.habits], ["Preferred Products", p.products], ["Preferred Channel", p.channel],
    ["Marketing Responsiveness", p.responsiveness], ["Customer Challenges", p.challenges],
    ["Recommended Strategy", p.strategy], ["Estimated CLV", p.clv],
  ];
  children.push(makeTable(["Attribute", "Detail"], rows, [2500, 6860]));
  children.push(new Paragraph({ spacing: { after: 250 } }));
}

// ===== ACTIVITY 7 =====
children.push(new Paragraph({ children: [new PageBreak()] }));
children.push(h1("Activity 7: Cluster Visualization & Final Documentation"));
children.push(h2("Radar Chart of Cluster Characteristics"));
children.push(img(IMG + "08_radar_chart.png", 420, 420));
children.push(caption("Figure 7. Normalized comparison of income, spending, channel usage, campaign acceptance, and recency across all four segments."));
children.push(h2("PCA Cluster Visualization"));
children.push(img(IMG + "09_pca_clusters.png", 460, 345));
children.push(caption("Figure 8. Two-dimensional PCA projection showing separation between the four customer segments."));

children.push(h1("Final Recommendations"));
children.push(bullet("Prioritize retention investment in Premium Loyal Customers — they are few in count but disproportionately valuable and already responsive."));
children.push(bullet("Run targeted, personalized digital campaigns for Affluent Digital Shoppers to close the gap between their spend and their campaign response."));
children.push(bullet("Use price- and bundle-led promotions for Discount-Driven Families rather than generic campaigns, which have historically underperformed with this group."));
children.push(bullet("Treat Budget-Conscious Singles as a long-horizon nurture segment — invest in habit-building (loyalty points, low-cost offers) rather than immediate conversion pressure."));

const doc = new Document({
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, bottom: 1080, left: 1080, right: 1080 } } },
    children,
  }],
});

Packer.toBuffer(doc).then((buf) => {
  fs.writeFileSync("/home/claude/report/Customer_Profiling_Report.docx", buf);
  console.log("done");
});
