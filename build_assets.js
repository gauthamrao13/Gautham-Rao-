import fs from "fs";
import path from "path";
import PDFDocument from "pdfkit";

async function generateResume() {
  const doc = new PDFDocument({
    size: "A4",
    margins: { top: 30, bottom: 30, left: 45, right: 40 }
  });

  const uploadDir = path.join(process.cwd(), "public", "assets");
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const stream = fs.createWriteStream(path.join(uploadDir, "Gautham_Rao_Resume.pdf"));
  doc.pipe(stream);

  // Styling Helpers
  const palette = {
    primary: "#0f172a", // slate-900
    accent: "#10b981",  // emerald-500
    muted: "#64748b",   // slate-500
    body: "#334155"     // slate-700
  };

  // Typography helpers
  const useFont = (size, isBold = false) => {
    doc.font(is_bold_or_regular(isBold)).fontSize(size);
  };

  const is_bold_or_regular = (bold) => {
    return bold ? "Helvetica-Bold" : "Helvetica";
  };

  // Header - Name
  doc.fillColor(palette.primary);
  useFont(22, true);
  doc.text("GAUTHAM RAVIRAJ RAO", { align: "center" });
  doc.moveDown(0.15);

  // Header - Contact Details
  useFont(8.5, false);
  doc.fillColor(palette.muted);
  doc.text("Lancaster, United Kingdom | +44 7553349858 | gauthamrao13@outlook.com | LinkedIn: linkedin.com/in/gautham-rao-852b70232/", { align: "center" });
  doc.moveDown(0.4);

  // Line Divider
  doc.strokeColor("#e2e8f0").lineWidth(1).moveTo(45, doc.y).lineTo(550, doc.y).stroke();
  doc.moveDown(0.5);

  // Section titles function
  const renderSectionHeader = (title) => {
    doc.moveDown(0.35);
    doc.font("Helvetica-Bold").fontSize(10.5).fillColor("#0f172a").text(title.toUpperCase(), 45);
    doc.moveDown(0.15);
    doc.lineWidth(1).strokeColor("#10b981").moveTo(45, doc.y).lineTo(550, doc.y).stroke();
    doc.moveDown(0.35);
  };

  function renderHeading(title) {
    renderSectionHeader(title);
  }

  // --- I - PERSONAL PROFILE ---
  renderHeading("PERSONAL PROFILE");
  doc.font("Helvetica").fontSize(9.5).fillColor("#334155").text(
    "MSc Money, Banking & Finance candidate at Lancaster University with professional experience as a Junior Analyst/Auditor at Dexian. Strong foundation in financial statement analysis, risk identification, and data-driven decision-making. Advanced Excel user with experience supporting audit, compliance, and financial reporting processes. Seeking entry-level roles in banking, credit risk, or financial analysis within the UK financial sector.",
    { align: "justify", lineGap: 1.5 }
  );
  doc.moveDown(0.3);

  // --- II - EDUCATION ---
  renderHeading("EDUCATION");
  
  // MSc
  doc.font("Helvetica-Bold").fontSize(10).fillColor(palette.primary).text("MSc Money, Banking & Finance");
  doc.font("Helvetica-Oblique").fontSize(9).fillColor(palette.accent).text("Lancaster University, UK  |  2025 - Present");
  doc.font("Helvetica").fontSize(9).fillColor(palette.body).text("Relevant modules: Risk Management, Financial Markets & Institutions, Banking & Financial Intermediation, Quantitative Methods");
  doc.moveDown(0.4);

  // Bachelor
  doc.font("Helvetica-Bold").fontSize(10).fillColor(palette.primary).text("Bachelor of Commerce, Accounting & Finance");
  doc.font("Helvetica-Oblique").fontSize(9).fillColor(palette.muted).text("Savitribai Phule Pune University, Pune, India  |  2022  |  8.43 CGPA", { lineGap: 1 });
  doc.font("Helvetica").fontSize(9).fillColor(palette.body).text("Key areas: Financial Accounting, Corporate Finance, Auditing, Taxation, Cost Accounting");
  doc.moveDown(0.3);

  // --- III - PROFESSIONAL EXPERIENCE ---
  renderHeading("PROFESSIONAL EXPERIENCE");
  
  doc.font("Helvetica-Bold").fontSize(10).fillColor(palette.primary).text("Junior Analyst / Auditor");
  doc.font("Helvetica-Oblique").fontSize(9).fillColor(palette.accent).text("Dexian  |  2023 - 2024");
  doc.moveDown(0.2);

  // Bullets for Experience
  const experienceBullets = [
    "Conducted financial data analysis to support audit and compliance processes, reviewing financial statements to identify discrepancies and potential risk indicators.",
    "Performed credit risk awareness checks by examining financial statements and supporting documentation for inconsistencies, liquidity concerns, and reporting gaps.",
    "Built structured Excel reports using Pivot Tables, XLOOKUP, conditional logic (IF), and data validation tools to improve the speed and accuracy of analysis.",
    "Gained working exposure to Power BI and Tableau for presenting financial and risk data in a clear, visual format.",
    "Assisted in documentation review and regulatory compliance checks, helping ensure records met internal and external reporting standards.",
    "Supported Vendor Management System (VMS) operations, maintaining accurate and up-to-date financial records.",
    "Collaborated with internal teams to streamline reporting workflows and improve database auditing accuracy.",
    "Key impact: Strengthened internal financial controls by improving the consistency and accuracy of reporting through structured data verification and detailed analysis."
  ];

  experienceBullets.forEach(bullet => {
    doc.fillColor(palette.accent).fontSize(10).text("• ", 55, doc.y, { continued: true });
    doc.fillColor(palette.body).fontSize(9.5).text(bullet, 65, doc.y, { align: "justify", lineGap: 1.5 });
    doc.moveDown(0.18);
  });
  doc.moveDown(0.2);

  // --- IV - TECHNICAL SKILLS & CORE COMPETENCIES ---
  renderHeading("TECHNICAL SKILLS & CORE COMPETENCIES");
  
  const startY = doc.y;
  let leftY = startY;
  let rightY = startY;

  // Header Left
  doc.font("Helvetica-Bold").fontSize(9.5).fillColor(palette.primary).text("Technical Skills", 45, leftY);
  leftY += 13;

  const techSkills = [
    "Advanced Microsoft Excel (Pivot Tables, XLOOKUP, IF, VBA, data validation)",
    "Financial Statement Analysis & Reporting",
    "Risk Identification & Assessment",
    "Quantitative Analysis",
    "Power BI, Tableau, ERP Systems"
  ];
  doc.font("Helvetica").fontSize(9).fillColor(palette.body);
  techSkills.forEach(skill => {
    doc.text("• " + skill, 45, leftY, { width: 245 });
    leftY += doc.heightOfString("• " + skill, { width: 245 }) + 2;
  });

  // Header Right
  doc.font("Helvetica-Bold").fontSize(9.5).fillColor(palette.primary).text("Core Competencies", 310, rightY);
  rightY += 13;

  const coreComps = [
    "Credit Risk Awareness",
    "Analytical Thinking & Numerical Ability",
    "Regulatory & Compliance Understanding",
    "Professional Communication"
  ];
  doc.font("Helvetica").fontSize(9).fillColor(palette.body);
  coreComps.forEach(comp => {
    doc.text("• " + comp, 310, rightY, { width: 240 });
    rightY += doc.heightOfString("• " + comp, { width: 240 }) + 2;
  });
  
  doc.y = Math.max(leftY, rightY) + 6;

  // --- V - ADDITIONAL INFORMATION ---
  renderHeading("ADDITIONAL INFORMATION");
  
  const additionalItems = [
    { label: "Certifications", value: "Financial Modelling & Valuation - Grant Thornton; Bloomberg Market Concepts (BMC); Bloomberg Spreadsheet Analysis; Bloomberg ESG; Bloomberg Finance Fundamentals" },
    { label: "Technical exposure", value: "Foundational knowledge of SQL & Python, with experience using AI tools to support analytical workflows" },
    { label: "Academic focus", value: "Treasury & liquidity risk management, credit analysis, financial markets and institutions, ERP-based financial reporting concepts" },
    { label: "Professional development", value: "Ongoing study of UK banking regulation and macroeconomic trends affecting credit and liquidity risk" }
  ];

  additionalItems.forEach(item => {
    doc.font("Helvetica-Bold").fontSize(9.5).fillColor(palette.accent).text("• ", 45, doc.y, { continued: true });
    doc.font("Helvetica-Bold").text(`${item.label}: `, { continued: true, fillColor: palette.primary });
    doc.font("Helvetica").fontSize(9).fillColor(palette.body).text(item.value, { align: "justify", lineGap: 1.5 });
    doc.moveDown(0.28);
  });

  doc.end();
  
  return new Promise((resolve) => {
    stream.on("finish", () => {
      console.log("Resume PDF generated successfully.");
      resolve(true);
    });
  });
}

// The Tesla and Barclays workbooks in public/assets are the real models. Do not generate them here.

async function main() {
  try {
    await generateResume();
    console.log("All robust assets compiled and written to public/assets!");
  } catch (error) {
    console.error("Failure compiling static high-fidelity assets:", error);
  }
}

main();
