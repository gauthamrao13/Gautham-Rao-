import { ProjectItem, WorkExperience, EducationItem, CertificationItem } from "./types";

export const PERSONAL_BIO = {
  fullName: "Gautham Rao",
  professionalTitle: "Finance & Accounting Professional",
  tagline: "I am a finance graduate with an MSc in Money, Banking & Finance from Lancaster University and more than two years of experience in accounting and audit. I keep financial records that stand up to scrutiny, and I build valuation models that explain what the numbers mean.",
  email: "gauthamrao13@outlook.com",
  phone: "+44 7553349858",
  location: "United Kingdom",
  openToOpportunities: "United Kingdom & Worldwide",
  linkedinUrl: "https://www.linkedin.com/in/gautham-rao-852b70232/",
  githubUrl: "https://github.com/gauthamrao13",
  aboutMeParagraph: "My career began in the detail. At Dexian, I worked in an in-house audit team across Indian and US entities, preparing month-end journals, investigating discrepancies and reporting to senior directors. At Laxmi Finance, I kept the books for the firm and its small business clients, from daily ledgers to year-end accounts. Between them I learned how a figure is produced, and what it takes for someone else to rely on it. At Lancaster University, I studied risk management, financial markets and quantitative methods. I now apply that training to independent research: a dividend discount valuation of Barclays, a discounted cash flow model of Tesla, and a £50 million portfolio analysis for a fictional family office. I am based in the UK and working towards the CIMA qualification. I am looking for a role where careful accounting and sound analysis matter equally.",
  keyStats: [
    { value: "2+", label: "Years of Experience" },
    { value: "7+", label: "Financial Models Shipped" },
    { value: "4x", label: "Bloomberg Certifications" },
    { value: "100+", label: "Statements Analyzed" },
    { value: "8.43", label: "BCom CGPA Merit" }
  ]
};

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "tesla-dcf",
    title: "Tesla Inc. Intrinsic Valuation Model (DCF)",
    category: "Valuation",
    description: "A five-year free cash flow DCF of Tesla with bull, base and bear cases, a terminal value, and a sensitivity table for WACC and long-term growth. It starts from Tesla's total revenue, including energy and services, and gives no extra value to robotaxi or AI.",
    keySkills: ["Valuation Modelling", "Scenario Analysis", "Cash Flow Forecasting", "Sensitivity Analysis", "Python & Excel"],
    excelUrl: "/assets/Tesla_DCF_Valuation_Model.xlsx",
    googleSheetUrl: "https://docs.google.com/spreadsheets/d/1xRBssxv0Uqqszb0xBxN5EtSH5_gQggi6BjTwHFNZTfs/edit?usp=drive_link",
    metrics: [
      { label: "Valuation Methodology", value: "Discounted Cash Flow (DCF)" },
      { label: "Analysis Horizon", value: "2026–2030, Three Scenarios" }
    ]
  },
  {
    id: "barclays-valuation",
    title: "Barclays PLC Equity Valuation Model (DDM)",
    category: "Financial Modeling",
    description: "A dividend discount valuation of Barclays with five-year dividend projections and a CAPM cost of equity, cross-checked against a return-on-equity and price-to-book approach, with a sensitivity table.",
    keySkills: ["Dividend Discount Model", "CAPM", "Price-to-Book Cross-Check", "Sensitivity Analysis", "Python & Excel"],
    excelUrl: "/assets/Barclays_Valuation_Model.xlsx",
    googleSheetUrl: "https://docs.google.com/spreadsheets/d/1P_m0GYJN-Mld-qLxUnebRbpUvDbXW6oPceF8dL5Pm-4/edit?usp=drive_link",
    metrics: [
      { label: "Valuation Methodology", value: "Dividend Discount Model (DDM)" },
      { label: "Analysis Horizon", value: "2025–2029" }
    ]
  },
  {
    id: "ratio-analysis",
    title: "Financial Ratio Analysis Dashboard",
    category: "Dashboards",
    description: "Engineered an interactive dashboard visualizing liquidity, leverage, activity, and profitability ratios. Includes automated vertical and horizontal analysis engines for cross-industry public companies, facilitating swift risk audits.",
    keySkills: ["Ratio Analysis", "Tableau", "Enterprise Performance Audit", "Dupont Analysis Formulae"],
    metrics: [
      { label: "Ratios Monitored", value: "18 Active" },
      { label: "Visual Components", value: "Dupont Cascade Chart" }
    ]
  },
  {
    id: "banking-risk",
    title: "Banking Credit Risk Assessment Engine",
    category: "Banking",
    description: "Built a risk scorecard evaluating commercial loan applicants by calculating probability of default (PD) and loss given default (LGD) models using macroeconomic risk variables and balanced corporate scorecard parameters.",
    keySkills: ["Credit Risk Analysis", "LGD / PD Metrics", "Risk Identification", "Financial Statement Audit"],
    metrics: [
      { label: "Risk Factors Tracked", value: "12 Core Parameters" },
      { label: "Score Level Calibration", value: "High-Fidelity Heatmap" }
    ]
  },
  {
    id: "stock-portfolio",
    title: "Stock Portfolio Performance Tracker",
    category: "Data Analytics",
    description: "Constructed a portfolio optimizer analyzing historic risk-return ratios. Tracks Sharpe ratio, beta index parameters, maximum drawdown, and Jensen's alpha, optimizing active weights using historic stock covariance matrices.",
    keySkills: ["SQL", "Data Analytics", "Capital Asset Pricing Model (CAPM)", "Portfolio Optimization"],
    metrics: [
      { label: "Historical Horizon", value: "5 Years Daily" },
      { label: "Risk Measure", value: "Sharpe & Beta Optimizer" }
    ]
  },
  {
    id: "performance-analysis",
    title: "Company Performance Comparative Analysis",
    category: "Data Analytics",
    description: "Conducted exhaustive comparative auditing of performance indicators across top competitors in the automotive and energy sectors to map market share dynamics and cost-efficiency trends.",
    keySkills: ["Financial Analysis", "Benchmarking", "SQL Querying", "Strategic Cost Structures"],
    metrics: [
      { label: "Peer Firms Audited", value: "5 Competitors" },
      { label: "Financial Data Cleaned", value: "15,000+ Cells via SQL" }
    ]
  },
  {
    id: "excel-forecasting",
    title: "Strategic Corporate Forecasting Model",
    category: "Financial Modeling",
    description: "Engineered a recursive 5-year budget forecasting and trend-projection tool incorporating automatic linear and non-linear regression inputs driven by historical cost centers.",
    keySkills: ["Advanced Excel", "Linear Regression Forecasting", "VBA & Macro Optimization", "Quantitative Analytics"],
    metrics: [
      { label: "Forecast Interval", value: "20 Quarters Out" },
      { label: "Standard Error Limit", value: "<4.2% Residual Variance" }
    ]
  }
];

export const EXPERIENCE_DATA: WorkExperience[] = [
  {
    role: "Administrator",
    company: "Travelodge",
    location: "United Kingdom",
    duration: "Nov 2026 – Present",
    bullets: [
      "Reconcile daily card and cash takings, process invoices and receipts, and follow up chargebacks to resolution.",
      "Manage the shared inbox, telephone and written correspondence, resolving queries and escalating issues promptly.",
      "Carry out data entry, filing, document control and scheduling, keeping records accurate and GDPR-compliant."
    ]
  },
  {
    role: "Accounting & Finance Executive",
    company: "Laxmi Finance",
    location: "Pune, India",
    duration: "Nov 2024 – May 2025",
    bullets: [
      "Maintained purchase and sales ledgers in Zoho Books for the firm and its small business clients, processing sales and purchase invoices, customer receipts and supplier payments.",
      "Performed bank and ledger reconciliations, reconciling card and cash receipts to bank statements, investigating unmatched transactions and following up chargebacks until resolved.",
      "Allocated incoming payments and cleared suspense account items by tracing and matching unallocated entries to the correct customer and nominal accounts.",
      "Prepared GST returns (India’s Goods and Services Tax, which replaced VAT in 2017) for the firm and its clients, and recorded and reconciled petty cash expenses.",
      "Used SQL, ChatGPT and Claude to automate routine bank matching and daily reporting, reducing repetitive manual work and errors.",
      "Monitored daily cash flow and produced daily bank balance reporting, giving the firm a clear, up-to-date view of its cash position.",
      "Completed year-end accounts and supporting schedules, and ran monthly payroll for 20–30 employees, calculating salaries and deductions.",
      "Maintained accurate and confidential digital financial records."
    ]
  },
  {
    role: "Junior Auditor / Analyst",
    company: "Dexian, In-house Finance & Audit Team",
    location: "India",
    duration: "Jan 2023 – Oct 2024",
    bullets: [
      "Prepared month-end journals, accruals, reconciliations and reporting schedules across the India and US entities, supporting a month-end close of approximately 6–7 working days.",
      "Reconciled payment and payroll data to the general ledger in CODA, SAP, Sage, Xero and Zoho Books, checking postings and supporting documents and clearing differences to deadline.",
      "Investigated discrepancies in vendor invoices and payment records in SAP and Vendor Management Systems (VMS), working with internal teams and vendors to resolve them.",
      "Automated manual reconciliations and reporting using advanced Excel and VBA, SQL queries, and ChatGPT and Claude to build and debug scripts, saving approximately 4–5 hours of manual work and improving accuracy.",
      "Used SQL to identify duplicate transactions and support audit verification.",
      "Coordinated intercompany transactions between the India and US entities, checking charges were accurate, approved and posted to the correct period.",
      "Processed monthly payroll payments for approximately 1,000 employees in India and a smaller US workforce, validating inputs and ensuring accurate, on-time payment.",
      "Produced weekly KPI and performance reports for senior directors, using Power BI and Tableau to present variances and trends to finance and non-finance colleagues across a team of 30–40.",
      "Supported internal audits and credit and liquidity checks by reviewing cash flows, working capital and financial statements, strengthening audit readiness and internal controls."
    ]
  }
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    degree: "MSc in Money, Banking & Finance",
    institution: "Lancaster University (Top 10 UK Institution)",
    location: "Lancaster, United Kingdom",
    duration: "2025 – 2026",
    gpaOrGrade: "Completed – 2026",
    relevantModules: [
      "Risk Management",
      "Financial Markets & Institutions",
      "Banking & Financial Intermediation",
      "Quantitative Methods in Finance"
    ],
    keyFocus: "Core emphasis on treasury risk management, credit analysis frameworks, macroeconomic trends, and monetary transmission policy."
  },
  {
    degree: "Bachelor of Commerce (BCom) - Accounting & Finance Focus",
    institution: "Savitribai Phule Pune University",
    location: "India",
    duration: "2019 – 2022",
    gpaOrGrade: "8.43 CGPA (Distinction)",
    relevantModules: [
      "Financial Accounting",
      "Corporate Finance",
      "Auditing",
      "Auditing Practices & Costing Systems",
      "Taxation Law"
    ],
    keyFocus: "First-class honors emphasizing rigorous financial reporting standards, costing structures, corporate tax compliance, and auditing methodology."
  },
  {
    degree: "CIMA Professional Qualification",
    institution: "Chartered Institute of Management Accountants (CIMA)",
    location: "United Kingdom",
    duration: "Working Towards",
    gpaOrGrade: "",
    isCurrentlyPursuing: true,
    keyFocus: "Management accounting, financial reporting, planning and strategy, building on my accounting and audit experience."
  }
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: "grant-thornton-fmv",
    name: "Financial Modelling & Valuation",
    issuer: "Grant Thornton",
    status: "Completed",
    isBloomberg: false,
    notes: "Distinguished credentials for masterclass proficiency in building three-statement corporate models, valuation matrices, and structured transaction logic."
  },
  {
    id: "bloomberg-bmc",
    name: "Bloomberg Market Concepts (BMC)",
    issuer: "Bloomberg Professional",
    status: "Downloaded Proof",
    isBloomberg: true,
    notes: "Verified core certificate demonstrating professional competence in terminal operation, economic indicators, currencies, fixed income, and equity markets."
  },
  {
    id: "bloomberg-excel",
    name: "Bloomberg Spreadsheet Analysis",
    issuer: "Bloomberg Professional",
    status: "Downloaded Proof",
    isBloomberg: true,
    notes: "Proficient integration of Bloomberg Terminal data live streams directly to Excel models using standard cell functions, API commands, and data widgets."
  },
  {
    id: "bloomberg-esg",
    name: "Bloomberg ESG Fundamentals",
    issuer: "Bloomberg Professional",
    status: "Downloaded Proof",
    isBloomberg: true,
    notes: "Incorporating environmental, social, and governance rating datasets inside active financial analysis to construct responsible, risk-adjusted portfolios."
  },
  {
    id: "bloomberg-finance",
    name: "Bloomberg Finance Fundamentals",
    issuer: "Bloomberg Professional",
    status: "Downloaded Proof",
    isBloomberg: true,
    notes: "Practical exploration of market mechanics, interest rate policies, equity analyst workflows, and portfolio risk evaluation."
  }
];
