import type { HubTopic } from "../learning-hub";

export const OFFICE_ACCOUNTING_GRAPHICS_TOPICS: HubTopic[] = [
  // ================= OFFICE PRODUCTIVITY (L1, L2, L3) =================
  {
    id: "office-word-powerpoint",
    subjectId: "office",
    languageName: "MS Office",
    level: "Level 1: Beginner",
    chapter: "Chapter 1: Office Basics (Word & PPT)",
    title: "MS Word & PowerPoint L1: Formatting, Styles & Slides",
    intro: "Create clean business documents, resumes, and structured presentations using MS Word and PowerPoint.",
    access: "public",
    objectives: [
      "Format documents using Heading Styles, Page Breaks, Headers/Footers, and Tables",
      "Create consistent slide layouts using PowerPoint Slide Master",
      "Export documents to PDF cleanly",
    ],
    explanation: [
      "Using built-in Heading Styles in MS Word ensures uniform typography and enables one-click Table of Contents generation. Slide Master in PowerPoint keeps logos and footers consistent across every slide.",
    ],
    terminology: [
      { term: "Heading Styles", definition: "Predefined formatting templates (Heading 1, Heading 2) for document structure." },
      { term: "Slide Master", definition: "Top-level template controlling branding across all slides." },
    ],
    steps: ["Apply Heading 1/2 styles.", "Use Slide Master for institute/company logos."],
    exercises: ["Create a 1-page resume in MS Word using clean tables."],
    quiz: [
      {
        question: "Which PowerPoint feature controls fonts and logos across all slides at once?",
        options: ["Animations", "Slide Master", "Transitions", "SmartArt"],
        correctIndex: 1,
        explanation: "Slide Master applies global styling across all slides.",
      },
    ],
    miniAssignment: "Create a 5-slide Digital Skills presentation using Slide Master.",
    relatedTopicIds: ["office-excel-pivots", "office-level-3"],
  },
  {
    id: "office-excel-pivots",
    subjectId: "office",
    languageName: "MS Excel",
    level: "Level 2: Intermediate",
    chapter: "Chapter 2: MS Excel & Access",
    title: "MS Excel L2: Formulas, VLOOKUP & Pivot Tables",
    intro: "Turn raw spreadsheets into executive summaries with IF, VLOOKUP/XLOOKUP, and Pivot Tables.",
    access: "public",
    objectives: [
      "Lock cell ranges using absolute references ($A$2:$D$100)",
      "Use IF, SUMIF, COUNTIF, and VLOOKUP/XLOOKUP",
      "Summarize large tables with Pivot Tables and Slicers",
    ],
    explanation: [
      "Locking lookup ranges with $ signs prevents broken formulas when copying down rows. Pivot Tables group and sum thousands of records interactively.",
    ],
    terminology: [
      { term: "Absolute Reference", definition: "Cell reference with $ signs ($A$1) that stays fixed when copied." },
      { term: "Pivot Table", definition: "Interactive summary table for grouping spreadsheet data." },
    ],
    steps: ["Convert data to an Excel Table (Ctrl + T).", "Use FALSE for exact match in VLOOKUP."],
    exercises: ["Write an IF formula labeling marks >= 50 as 'Pass' and < 50 as 'Retry'."],
    quiz: [
      {
        question: "What does FALSE (or 0) as the 4th argument in VLOOKUP mean?",
        options: ["Approximate match", "Exact match", "Case-sensitive", "Sort descending"],
        correctIndex: 1,
        explanation: "FALSE instructs VLOOKUP to find an exact match.",
      },
    ],
    miniAssignment: "Build a 20-row Student Attendance & Fee Tracker with SUMIF and Pivot Table.",
    relatedTopicIds: ["office-word-powerpoint", "office-level-3"],
  },
  {
    id: "office-level-3",
    subjectId: "office",
    languageName: "MS Office",
    level: "Level 3: Advanced",
    chapter: "Chapter 3: Mail Merge, MIS & Access",
    title: "Office L3: Mail Merge, MIS Dashboards & MS Access",
    intro: "Automate bulk letters with Mail Merge, build KPI dashboards in Excel, and manage relational tables in MS Access.",
    access: "public",
    objectives: [
      "Automate bulk personalized certificates/letters via Word + Excel Mail Merge",
      "Build interactive Excel MIS dashboards with Slicers and Conditional Formatting",
      "Design relational tables, forms, and queries in MS Access",
    ],
    explanation: [
      "Combining MS Word Mail Merge with an Excel database automates hundreds of personalized letters in seconds, while MS Access provides desktop relational database forms and reports.",
    ],
    terminology: [
      { term: "Mail Merge", definition: "Generating personalized Word documents from an Excel data source." },
      { term: "MIS Dashboard", definition: "Management Information System summary displaying KPIs and trends." },
    ],
    steps: ["Clean your Excel recipient columns before Mail Merge.", "Define primary keys in MS Access tables."],
    exercises: ["Design a Mail Merge certificate template linked to a 5-row Excel list."],
    quiz: [
      {
        question: "Which MS Word feature generates personalized letters from an Excel recipient list?",
        options: ["Track Changes", "Mail Merge", "SmartArt", "Macros"],
        correctIndex: 1,
        explanation: "Mail Merge connects a Word template with an Excel data source.",
      },
    ],
    miniAssignment: "Build an Executive MIS Dashboard in Excel with 2 Pivot Charts and 2 Slicers.",
    relatedTopicIds: ["office-excel-pivots", "accounting-level-1"],
  },

  // ================= ACCOUNTING (L1, L2, L3) =================
  {
    id: "accounting-level-1",
    subjectId: "accounting",
    languageName: "Accounting",
    level: "Level 1: Beginner",
    chapter: "Chapter 1: Accounting Fundamentals",
    title: "Accounting L1: Golden Rules, Debits, Credits & Ledgers",
    intro: "Understand double-entry bookkeeping, Personal/Real/Nominal accounts, and Journal-to-Ledger posting.",
    access: "public",
    objectives: [
      "Classify accounts into Personal, Real, and Nominal",
      "Apply the Golden Rules of Debit and Credit accurately",
      "Post Journal entries into Ledgers and Trial Balance",
    ],
    explanation: [
      "Every financial transaction has a Debit and an equal Credit. Mastering the three Golden Rules ensures every journal entry balances before you even open Tally Prime.",
    ],
    terminology: [
      { term: "Double-Entry", definition: "Every transaction affects at least two accounts (Debit = Credit)." },
      { term: "Trial Balance", definition: "Summary statement verifying total Debits equal total Credits." },
    ],
    steps: ["Identify the two accounts involved.", "Determine each account type and apply Debit/Credit rules."],
    exercises: ["Journalize: Started business with ₹1,00,000 cash; Paid ₹10,000 rent."],
    quiz: [
      {
        question: "According to the Real Account rule, what is Credited?",
        options: ["What comes in", "What goes out", "All expenses", "The receiver"],
        correctIndex: 1,
        explanation: "Real Account rule: Debit what comes in, Credit what goes out.",
      },
    ],
    miniAssignment: "Prepare a 5-entry Journal and Trial Balance for a small trading business.",
    relatedTopicIds: ["accounting-tally-gst", "accounting-level-3"],
  },
  {
    id: "accounting-tally-gst",
    subjectId: "accounting",
    languageName: "Tally Prime",
    level: "Level 2: Intermediate",
    chapter: "Chapter 2: Tally Prime & GST",
    title: "Tally Prime L2: Vouchers (F4–F9), Inventory & GST",
    intro: "Master Tally Prime company setup, voucher keys (F4–F9), stock items, and CGST/SGST/IGST billing.",
    access: "public",
    objectives: [
      "Record Contra (F4), Payment (F5), Receipt (F6), Sales (F8), and Purchase (F9)",
      "Configure stock groups, units, and HSN/SAC codes",
      "Apply CGST + SGST (intra-state) and IGST (inter-state)",
    ],
    explanation: [
      "Tally Prime streamlines daily business accounting through keyboard-driven vouchers. Choosing the right voucher key keeps your Day Book and GST reports accurate.",
    ],
    terminology: [
      { term: "Contra Voucher (F4)", definition: "Cash-to-bank, bank-to-cash, and bank-to-bank transfers." },
      { term: "Input Tax Credit", definition: "GST paid on purchases offsetting GST collected on sales." },
    ],
    steps: ["Enable GST under F11 Features.", "Create Party, Sales/Purchase, and Tax Ledgers."],
    exercises: ["Calculate 18% GST split into CGST and SGST on a ₹10,000 invoice."],
    quiz: [
      {
        question: "Which Tally Prime shortcut key opens the Sales Voucher?",
        options: ["F4", "F5", "F8", "F9"],
        correctIndex: 2,
        explanation: "F8 opens Sales, F9 Purchase, F5 Payment, F6 Receipt, and F4 Contra.",
      },
    ],
    miniAssignment: "Prepare a 5-transaction voucher table showing Date, Voucher Type, Debit, Credit, and GST.",
    relatedTopicIds: ["accounting-level-1", "accounting-level-3"],
  },
  {
    id: "accounting-level-3",
    subjectId: "accounting",
    languageName: "Tally Prime",
    level: "Level 3: Advanced",
    chapter: "Chapter 3: BRS, Returns & Statements",
    title: "Tally Prime L3: BRS, GST Returns & Financial Statements",
    intro: "Perform Bank Reconciliation (BRS), review GSTR-1/GSTR-3B, and finalize Profit & Loss and Balance Sheet.",
    access: "public",
    objectives: [
      "Reconcile bank statements with Bank Reconciliation Statement (BRS)",
      "Audit GSTR-1, GSTR-2B, and GSTR-3B summaries in Tally Prime",
      "Analyze Profit & Loss Account and Balance Sheet",
    ],
    explanation: [
      "Finalizing books requires reconciling bank passbooks against Tally ledgers, verifying GST tax liability vs Input Tax Credit, and reviewing Balance Sheet ratios.",
    ],
    terminology: [
      { term: "BRS", definition: "Bank Reconciliation Statement matching cash book with bank passbook." },
      { term: "GSTR-1 / 3B", definition: "Monthly/quarterly outward supply and summary GST return reports." },
    ],
    steps: ["Inspect Display More Reports -> GST Reports.", "Verify Closing Stock valuation."],
    exercises: ["List 3 reasons a bank passbook balance differs from a company's bank ledger."],
    quiz: [
      {
        question: "Which report shows a business's Assets and Liabilities on a specific date?",
        options: ["Day Book", "Balance Sheet", "Contra Register", "Sales Register"],
        correctIndex: 1,
        explanation: "The Balance Sheet presents Assets, Liabilities, and Capital on a specific date.",
      },
    ],
    miniAssignment: "Write a Month-End Accounting & GST Closing Checklist for a trading firm.",
    relatedTopicIds: ["accounting-tally-gst", "office-excel-pivots"],
  },

  // ================= GRAPHIC DESIGNING (L1, L2, L3) =================
  {
    id: "graphics-level-1",
    subjectId: "graphics",
    languageName: "CorelDRAW",
    level: "Level 1: Beginner",
    chapter: "Chapter 1: CorelDRAW & Vector",
    title: "Graphic Design L1: CorelDRAW Vectors, Logos & Posters",
    intro: "Learn vector shapes, Bezier curves, PowerClip, and typography in CorelDRAW for logos and posters.",
    access: "public",
    objectives: [
      "Distinguish scalable Vector artwork from pixel-based Raster images",
      "Use Weld, Trim, Intersect, and PowerClip in CorelDRAW",
      "Design visiting cards, invitation cards, and event posters",
    ],
    explanation: [
      "Vector graphics use mathematical paths so logos can scale from a business card to a billboard with zero pixelation.",
    ],
    terminology: [
      { term: "Vector Graphic", definition: "Resolution-independent artwork defined by curves and paths." },
      { term: "PowerClip", definition: "CorelDRAW feature placing objects/photos inside a vector container." },
    ],
    steps: ["Convert text to curves before sending CDR files to print.", "Use CMYK palette for print."],
    exercises: ["Sketch a 3-shape geometric logo concept using Weld and Trim."],
    quiz: [
      {
        question: "Why are logos always designed as Vector graphics rather than Raster images?",
        options: [
          "Smaller text",
          "They scale to any size without losing sharpness",
          "Only vectors support black color",
          "Vectors cannot be printed",
        ],
        correctIndex: 1,
        explanation: "Vector paths scale infinitely without pixelation.",
      },
    ],
    miniAssignment: "Design specifications for an A4 Institute Poster (dimensions, margins, fonts, CMYK).",
    relatedTopicIds: ["graphics-print-digital", "graphics-level-3"],
  },
  {
    id: "graphics-print-digital",
    subjectId: "graphics",
    languageName: "Photoshop",
    level: "Level 2: Intermediate",
    chapter: "Chapter 2: Adobe Photoshop",
    title: "Graphic Design L2: Photoshop Layers, Masks & Retouching",
    intro: "Master non-destructive photo editing, background removal, passport photo sheets, and text blending.",
    access: "public",
    objectives: [
      "Use Layers, Layer Masks, and Adjustment Layers non-destructively",
      "Remove backgrounds cleanly with Pen Tool & Select Subject",
      "Create passport-size photo print sheets and text-blended banners",
    ],
    explanation: [
      "Layer Masks let you hide or reveal parts of an image without permanently erasing pixels, making edits reversible at any time.",
    ],
    terminology: [
      { term: "Layer Mask", definition: "Grayscale mask hiding (black) or revealing (white) layer pixels." },
      { term: "Blend Mode", definition: "Controls how a layer's pixels combine with layers underneath (Multiply, Screen, Overlay)." },
    ],
    steps: ["Never erase pixels directly — use a Layer Mask.", "Set 300 DPI for passport photo print sheets."],
    exercises: ["List the steps to create a 4×6 inch passport photo sheet at 300 DPI."],
    quiz: [
      {
        question: "Which Photoshop feature hides parts of a layer non-destructively?",
        options: ["Eraser Tool", "Layer Mask", "Flatten Image", "Crop Tool"],
        correctIndex: 1,
        explanation: "Layer Masks hide pixels non-destructively.",
      },
    ],
    miniAssignment: "Write a step-by-step workflow for clean hair/edge background removal in Photoshop.",
    relatedTopicIds: ["graphics-level-1", "graphics-level-3"],
  },
  {
    id: "graphics-level-3",
    subjectId: "graphics",
    languageName: "InDesign & Illustrator",
    level: "Level 3: Advanced",
    chapter: "Chapter 3: InDesign & Illustrator",
    title: "Graphic Design L3: Illustrator Branding & InDesign Publishing",
    intro: "Combine Adobe Illustrator vector branding with Adobe InDesign multi-page magazines, books, and pre-press.",
    access: "public",
    objectives: [
      "Design vector brand marks and flyers in Adobe Illustrator",
      "Build multi-page magazines, books, and e-books with Master Pages in InDesign",
      "Configure CMYK, 300 DPI, and 3mm Bleed for Press-Quality PDF export",
    ],
    explanation: [
      "Adobe InDesign excels at multi-page editorial layouts using Master Pages, Paragraph Styles, and automatic page numbering, then packages fonts and links cleanly for print.",
    ],
    terminology: [
      { term: "CMYK", definition: "Cyan, Magenta, Yellow, and Key (Black) for commercial printing." },
      { term: "Bleed", definition: "Extra 3mm artwork margin beyond trim edge preventing white borders." },
    ],
    steps: ["Set 3mm bleed on print documents.", "Use Paragraph Styles for consistent body text."],
    exercises: ["Pick the best tool for: Logo, Passport Photo Sheet, 32-page Magazine."],
    quiz: [
      {
        question: "Which color mode and resolution are standard for professional print design?",
        options: ["RGB at 72 DPI", "CMYK at 300 DPI", "HEX at 96 DPI", "Grayscale at 150 DPI"],
        correctIndex: 1,
        explanation: "Commercial printing uses CMYK inks at 300 DPI.",
      },
    ],
    miniAssignment: "Write a complete Pre-Press Print Checklist (color mode, DPI, bleed, fonts, export).",
    relatedTopicIds: ["graphics-print-digital", "html-basics"],
  },
];
