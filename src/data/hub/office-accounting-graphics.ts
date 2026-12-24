import type { HubTopic } from "../learning-hub";

export const OFFICE_ACCOUNTING_GRAPHICS_TOPICS: HubTopic[] = [
  {
    id: "office-word-powerpoint",
    subjectId: "office",
    languageName: "MS Office",
    level: "Level 1: Beginner",
    chapter: "MS Word & PowerPoint",
    title: "MS Word Formatting, Mail Merge & PowerPoint",
    intro: "Create polished business documents, automated Mail Merge letters, and clean slide decks.",
    access: "public",
    objectives: [
      "Use Heading Styles, Page Breaks, Headers/Footers, and Tables in MS Word",
      "Automate bulk personalized letters using Mail Merge",
      "Design clean, consistent slides using PowerPoint Slide Master",
    ],
    explanation: [
      "Using built-in Heading Styles in MS Word keeps formatting uniform and enables one-click Table of Contents generation. Slide Master in PowerPoint keeps fonts and logos consistent across every slide.",
    ],
    terminology: [
      { term: "Mail Merge", definition: "Combining a Word template with an Excel list for bulk personalized letters." },
      { term: "Slide Master", definition: "Master template controlling branding across all slides." },
    ],
    steps: ["Apply Heading 1/2 styles.", "Prepare recipient data in Excel before Mail Merge."],
    exercises: ["Create a 1-page resume in MS Word using clean tables."],
    quiz: [
      {
        question: "Which MS Word feature generates personalized letters from an Excel recipient list?",
        options: ["Track Changes", "Mail Merge", "SmartArt", "Macros"],
        correctIndex: 1,
        explanation: "Mail Merge connects a Word document with an Excel data source.",
      },
    ],
    miniAssignment: "Create a formal Certificate Template in MS Word ready for Mail Merge.",
    relatedTopicIds: ["office-excel-pivots"],
  },
  {
    id: "office-excel-pivots",
    subjectId: "office",
    languageName: "MS Excel",
    level: "Level 2: Intermediate",
    chapter: "MS Excel & MS Access",
    title: "Excel Formulas, VLOOKUP & Pivot Tables",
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
    relatedTopicIds: ["pandas-level-3", "accounting-tally-gst"],
  },
  {
    id: "accounting-tally-gst",
    subjectId: "accounting",
    languageName: "Tally Prime",
    level: "Level 2: Intermediate",
    chapter: "Tally Prime & GST",
    title: "Accounting Fundamentals, Tally Prime & GST Vouchers",
    intro: "Master double-entry bookkeeping, Tally Prime voucher keys (F4–F9), Ledgers, and GST invoicing.",
    access: "public",
    objectives: [
      "Apply Golden Rules for Personal, Real, and Nominal accounts",
      "Record Contra (F4), Payment (F5), Receipt (F6), Sales (F8), and Purchase (F9) vouchers",
      "Configure CGST, SGST, and IGST and inspect Trial Balance & P&L",
    ],
    explanation: [
      "Every transaction in Tally Prime is recorded via a Voucher affecting at least two Ledgers so Debits equal Credits. Intra-state supplies split GST into CGST + SGST; inter-state supplies charge IGST.",
    ],
    terminology: [
      { term: "Contra Voucher (F4)", definition: "Cash-to-bank, bank-to-cash, and bank-to-bank transfers." },
      { term: "Input Tax Credit", definition: "GST paid on purchases offsetting GST collected on sales." },
    ],
    steps: ["Enable GST under F11 Features.", "Verify GSTR-1, Balance Sheet, and P&L."],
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
    relatedTopicIds: ["office-excel-pivots"],
  },
  {
    id: "graphics-print-digital",
    subjectId: "graphics",
    languageName: "Graphic Design",
    level: "Level 2: Intermediate",
    chapter: "CorelDRAW, Photoshop, Illustrator & InDesign",
    title: "Vector vs Raster Design, Retouching & Print Publishing",
    intro: "Learn when to use CorelDRAW, Illustrator, Photoshop, or InDesign for logos, photos, and publications.",
    access: "public",
    objectives: [
      "Distinguish vector artwork (CDR/AI/SVG) from raster images (PSD/JPEG/PNG)",
      "Configure CMYK at 300 DPI with Bleed for print vs RGB for screens",
      "Execute passport photo sheets, background removal, posters, and magazine layouts",
    ],
    explanation: [
      "CorelDRAW and Adobe Illustrator create scalable vector logos and posters. Adobe Photoshop handles pixel photo editing and retouching. Adobe InDesign handles multi-page books and magazines.",
    ],
    terminology: [
      { term: "CMYK", definition: "Cyan, Magenta, Yellow, and Key (Black) for commercial printing." },
      { term: "Bleed", definition: "Extra 3mm margin beyond trim edge to avoid white borders." },
    ],
    steps: ["Set CMYK + 300 DPI + 3mm bleed for print.", "Export Press-Quality PDF."],
    exercises: ["Pick the right software for: Logo, Passport Photo Sheet, 32-page Magazine."],
    quiz: [
      {
        question: "Which color mode and resolution are standard for professional print design?",
        options: ["RGB at 72 DPI", "CMYK at 300 DPI", "HEX at 96 DPI", "Grayscale at 150 DPI"],
        correctIndex: 1,
        explanation: "Commercial printing uses CMYK inks at 300 DPI.",
      },
    ],
    miniAssignment: "Write a pre-press checklist covering color mode, DPI, bleed, and export format.",
    relatedTopicIds: ["html-basics"],
  },
];
