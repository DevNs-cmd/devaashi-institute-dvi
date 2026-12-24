import type { HubTopic } from "../learning-hub";

export const OFFICE_ACCOUNTING_GRAPHICS_TOPICS: HubTopic[] = [
  {
    id: "office-word-powerpoint",
    subjectId: "office",
    chapter: "MS Word & PowerPoint",
    title: "MS Word Formatting, Mail Merge & PowerPoint",
    intro: "Create polished business documents, automated Mail Merge letters, and clean slide decks.",
    access: "public",
    objectives: [
      "Use Heading Styles, Page Breaks, Headers/Footers, and Tables in MS Word",
      "Automate bulk personalized letters or certificates using Mail Merge",
      "Design readable, visually balanced slides in MS PowerPoint",
    ],
    explanation: [
      "Using built-in Heading Styles in MS Word keeps formatting uniform and lets you generate an automatic Table of Contents in one click.",
      "In MS PowerPoint, follow the 6×6 rule (concise bullet points, high-contrast text, and aligned visuals) so audiences focus on your message.",
    ],
    terminology: [
      { term: "Mail Merge", definition: "Combining a Word template with an Excel contact list to generate personalized letters." },
      { term: "Slide Master", definition: "The top-level template controlling fonts, logos, and footers across all slides." },
    ],
    steps: [
      "Apply Heading 1 and Heading 2 styles instead of manually bolding titles.",
      "Prepare your recipient list in Excel before starting Mail Merge.",
      "Use Slide Master in PowerPoint for consistent institute/company branding.",
    ],
    exercises: [
      "Create a 1-page resume in MS Word using clean tables and consistent margins.",
      "Design a 5-slide presentation on Digital Skills using Slide Master.",
    ],
    quiz: [
      {
        question: "Which MS Word feature generates personalized letters from an Excel recipient list?",
        options: ["Track Changes", "Mail Merge", "SmartArt", "Macros"],
        correctIndex: 1,
        explanation: "Mail Merge merges a Word document template with an Excel data source.",
      },
    ],
    miniAssignment: "Create a formal Certificate Template in MS Word ready for Mail Merge.",
    relatedTopicIds: ["office-excel-pivots"],
  },
  {
    id: "office-excel-pivots",
    subjectId: "office",
    chapter: "MS Excel & MS Access",
    title: "Excel Formulas, VLOOKUP & Pivot Tables",
    intro: "Turn raw spreadsheets into executive summaries with IF, VLOOKUP/XLOOKUP, and Pivot Tables.",
    access: "public",
    w3schoolsUrl: "https://www.w3schools.com/excel/",
    objectives: [
      "Lock cell ranges using absolute references ($A$2:$D$100)",
      "Use IF, SUMIF, COUNTIF, and VLOOKUP/XLOOKUP",
      "Summarize large tables in seconds with Pivot Tables and Slicers",
    ],
    explanation: [
      "Excel is essential across MIS, finance, HR, and operations. Locking lookup tables with $ signs prevents formula errors when dragging down rows.",
      "Pivot Tables let you group, count, and sum thousands of records interactively without writing complex formulas.",
    ],
    terminology: [
      { term: "Absolute Reference", definition: "A cell reference with $ signs ($A$1) that stays fixed when copied." },
      { term: "Pivot Table", definition: "An interactive summary table for grouping and aggregating spreadsheet data." },
    ],
    steps: [
      "Convert raw data into an Excel Table using Ctrl + T.",
      "Write VLOOKUP(lookup_val, $A$2:$D$50, col_index, FALSE) for exact matches.",
      "Insert -> PivotTable and drag fields to Rows and Values.",
    ],
    exercises: [
      "Write an IF formula labeling marks >= 50 as 'Pass' and < 50 as 'Retry'.",
      "Build a Pivot Table summarizing total fees collected per course.",
    ],
    quiz: [
      {
        question: "What does FALSE (or 0) as the 4th argument in VLOOKUP mean?",
        options: ["Approximate match", "Exact match", "Case-sensitive", "Sort descending"],
        correctIndex: 1,
        explanation: "FALSE instructs VLOOKUP to search for an exact match.",
      },
    ],
    miniAssignment: "Build a 20-row Student Attendance & Fee Tracker with SUMIF, COUNTIF, and a bar chart.",
    relatedTopicIds: ["data-analytics-pandas", "accounting-tally-gst"],
  },
  {
    id: "accounting-tally-gst",
    subjectId: "accounting",
    chapter: "Tally Prime & GST",
    title: "Accounting Fundamentals, Tally Prime & GST Vouchers",
    intro: "Master double-entry bookkeeping, Tally Prime voucher keys (F4–F9), Ledgers, and GST invoicing.",
    access: "public",
    objectives: [
      "Apply the Golden Rules for Personal, Real, and Nominal accounts",
      "Record Contra (F4), Payment (F5), Receipt (F6), Sales (F8), and Purchase (F9) vouchers",
      "Configure CGST, SGST, and IGST and inspect Trial Balance & P&L",
    ],
    explanation: [
      "Every business transaction in Tally Prime is recorded via a Voucher affecting at least two Ledgers so Debits always equal Credits.",
      "For GST compliance, intra-state sales split tax equally into CGST and SGST, while inter-state sales charge IGST.",
    ],
    terminology: [
      { term: "Contra Voucher (F4)", definition: "Used for cash-to-bank, bank-to-cash, and bank-to-bank transfers." },
      { term: "Input Tax Credit", definition: "GST paid on business purchases that offsets GST collected on sales." },
    ],
    steps: [
      "Create a Company and enable GST under F11 Features.",
      "Create Party, Purchase/Sales, and Tax Ledgers.",
      "Enter vouchers and verify GSTR-1, Balance Sheet, and P&L.",
    ],
    exercises: [
      "Choose the right voucher key for: (a) Cash deposited into bank, (b) Rent paid by cheque.",
      "Calculate 18% GST split into CGST and SGST on a ₹10,000 invoice.",
    ],
    quiz: [
      {
        question: "Which Tally Prime shortcut key opens the Sales Voucher?",
        options: ["F4", "F5", "F8", "F9"],
        correctIndex: 2,
        explanation: "F8 opens Sales, F9 Purchase, F5 Payment, F6 Receipt, and F4 Contra.",
      },
    ],
    miniAssignment: "Prepare a 5-transaction voucher table showing Date, Voucher Type, Debit Ledger, Credit Ledger, and GST.",
    relatedTopicIds: ["office-excel-pivots"],
  },
  {
    id: "graphics-print-digital",
    subjectId: "graphics",
    chapter: "CorelDRAW, Photoshop, Illustrator & InDesign",
    title: "Vector vs Raster Design, Retouching & Print Publishing",
    intro: "Learn when to use CorelDRAW, Illustrator, Photoshop, or InDesign for logos, photos, and multi-page layouts.",
    access: "public",
    objectives: [
      "Distinguish vector artwork (CDR/AI/SVG) from raster images (PSD/JPEG/PNG)",
      "Configure CMYK at 300 DPI with Bleed for print vs RGB for screens",
      "Execute passport photo sheets, background removal, posters, and magazine layouts",
    ],
    explanation: [
      "CorelDRAW and Adobe Illustrator create scalable vector graphics ideal for logos, visiting cards, and posters. Adobe Photoshop specializes in pixel-based photo retouching, background removal, and text blending.",
      "Adobe InDesign is the industry standard for multi-page publishing such as books, e-books, magazines, and newspapers.",
    ],
    terminology: [
      { term: "CMYK", definition: "Cyan, Magenta, Yellow, and Key (Black) — the four-ink color model for printing." },
      { term: "Bleed", definition: "Extra artwork margin (usually 3mm) beyond the trim edge to avoid white borders after cutting." },
    ],
    steps: [
      "Set CMYK + 300 DPI + 3mm bleed before designing print materials.",
      "Use layers and masks in Photoshop for non-destructive photo editing.",
      "Export final print layouts as Press-Quality PDF.",
    ],
    exercises: [
      "Pick the best tool for: (a) Company logo, (b) Passport photo sheet, (c) 32-page magazine.",
    ],
    quiz: [
      {
        question: "Which color mode and resolution are standard for professional print design?",
        options: ["RGB at 72 DPI", "CMYK at 300 DPI", "HEX at 96 DPI", "Grayscale at 150 DPI"],
        correctIndex: 1,
        explanation: "Commercial printing uses CMYK inks at 300 DPI for crisp output.",
      },
    ],
    miniAssignment: "Write a pre-press checklist covering color mode, DPI, bleed, font embedding, and export format.",
    relatedTopicIds: ["html-basics"],
  },
];
