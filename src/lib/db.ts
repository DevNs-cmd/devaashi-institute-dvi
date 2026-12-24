import type { DatabaseSync as DatabaseSyncType } from "node:sqlite";
import { createRequire } from "node:module";
import path from "node:path";
import fs from "node:fs";
import bcrypt from "bcryptjs";
import { INITIAL_COURSES } from "@/data/courses-seed";

const nodeRequire = createRequire(import.meta.url);
const { DatabaseSync } = nodeRequire("node:sqlite") as {
  DatabaseSync: typeof DatabaseSyncType;
};

const DATA_DIR = process.env.VERCEL
  ? path.join("/tmp", "devaashi-data")
  : path.join(process.cwd(), "data");
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
const UPLOADS_DIR = path.join(DATA_DIR, "uploads");
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

export function getUploadsDir(): string {
  return UPLOADS_DIR;
}

const DB_PATH = path.join(DATA_DIR, "devaashi.db");

declare global {
  var __dviDb: DatabaseSyncType | undefined;
  var __dviSeeded: boolean | undefined;
}

export function getDb(): DatabaseSyncType {
  if (!global.__dviDb) {
    global.__dviDb = new DatabaseSync(DB_PATH);
    global.__dviDb.exec("PRAGMA journal_mode = WAL;");
    global.__dviDb.exec("PRAGMA foreign_keys = ON;");
  }
  if (!global.__dviSeeded) {
    initializeSchema(global.__dviDb);
    seedDatabase(global.__dviDb);
    global.__dviSeeded = true;
  }
  return global.__dviDb;
}

function initializeSchema(db: DatabaseSyncType) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL CHECK(role IN ('admin', 'instructor', 'student', 'partner_rep')),
      phone TEXT DEFAULT '',
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS courses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      short_code TEXT NOT NULL,
      program_type TEXT NOT NULL CHECK(program_type IN ('individual', 'diploma')),
      category TEXT NOT NULL,
      level TEXT NOT NULL,
      duration TEXT NOT NULL,
      fee_inr INTEGER,
      fee_status TEXT NOT NULL DEFAULT 'pending_verification',
      overview TEXT NOT NULL,
      who_should_join TEXT NOT NULL,
      prerequisites TEXT NOT NULL,
      learning_outcomes_json TEXT NOT NULL,
      practical_assignments_json TEXT NOT NULL,
      projects_json TEXT NOT NULL,
      assessment_structure TEXT NOT NULL,
      certificate_eligibility TEXT NOT NULL,
      modules_json TEXT NOT NULL,
      featured INTEGER NOT NULL DEFAULT 0,
      published INTEGER NOT NULL DEFAULT 1,
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS enrollments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      student_id INTEGER NOT NULL,
      course_id INTEGER NOT NULL,
      status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active', 'completed')),
      progress_pct INTEGER NOT NULL DEFAULT 0,
      enrolled_at TEXT DEFAULT (datetime('now')),
      UNIQUE(student_id, course_id),
      FOREIGN KEY(student_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY(course_id) REFERENCES courses(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS learning_progress (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      topic_id TEXT NOT NULL,
      completed INTEGER NOT NULL DEFAULT 0,
      bookmarked INTEGER NOT NULL DEFAULT 0,
      quiz_score INTEGER,
      quiz_total INTEGER,
      updated_at TEXT DEFAULT (datetime('now')),
      UNIQUE(user_id, topic_id),
      FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS saved_snippets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      language TEXT NOT NULL,
      html_code TEXT DEFAULT '',
      css_code TEXT DEFAULT '',
      js_code TEXT DEFAULT '',
      code TEXT DEFAULT '',
      updated_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      course_slug TEXT DEFAULT '',
      message TEXT DEFAULT '',
      type TEXT NOT NULL DEFAULT 'enquiry' CHECK(type IN ('enquiry', 'admission')),
      status TEXT NOT NULL DEFAULT 'new' CHECK(status IN ('new', 'contacted', 'enrolled', 'archived')),
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS testimonials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      student_name TEXT NOT NULL,
      course_title TEXT NOT NULL,
      quote TEXT NOT NULL,
      rating INTEGER NOT NULL DEFAULT 5,
      verified INTEGER NOT NULL DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS certificates (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      certificate_code TEXT NOT NULL UNIQUE,
      student_id INTEGER,
      student_name TEXT NOT NULL,
      course_title TEXT NOT NULL,
      issue_date TEXT NOT NULL,
      grade TEXT NOT NULL DEFAULT 'A',
      status TEXT NOT NULL DEFAULT 'valid' CHECK(status IN ('valid', 'revoked')),
      issued_by TEXT NOT NULL DEFAULT 'Dev Aashi Institute',
      FOREIGN KEY(student_id) REFERENCES users(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS institute_settings (
      key TEXT PRIMARY KEY,
      value_json TEXT NOT NULL
    );

    -- ==========================================
    -- PARTNERSHIP & INTERNSHIP TABLES (Prompt 02)
    -- ==========================================
    CREATE TABLE IF NOT EXISTS partners (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      logo_url TEXT NOT NULL,
      website TEXT NOT NULL,
      designation TEXT NOT NULL,
      description TEXT NOT NULL,
      published INTEGER NOT NULL DEFAULT 1,
      show_on_homepage INTEGER NOT NULL DEFAULT 1,
      page_content_json TEXT DEFAULT '{}',
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS partnership_agreements (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      partner_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      scope TEXT NOT NULL,
      external_apply_url TEXT DEFAULT '',
      active INTEGER NOT NULL DEFAULT 1,
      updated_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY(partner_id) REFERENCES partners(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS partner_programmes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      partner_id INTEGER NOT NULL,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      description TEXT NOT NULL,
      published INTEGER NOT NULL DEFAULT 1,
      FOREIGN KEY(partner_id) REFERENCES partners(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS internship_opportunities (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      partner_id INTEGER NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      department TEXT NOT NULL,
      category_group TEXT NOT NULL CHECK(category_group IN ('Technology', 'Business and Creative')),
      short_description TEXT NOT NULL,
      required_skills_json TEXT NOT NULL DEFAULT '[]',
      eligibility TEXT NOT NULL DEFAULT 'Devaashi Institute students and eligible learners',
      duration TEXT NOT NULL DEFAULT 'To be announced',
      work_mode TEXT NOT NULL DEFAULT 'Hybrid' CHECK(work_mode IN ('Remote', 'Hybrid', 'On-site')),
      stipend_label TEXT NOT NULL DEFAULT 'To be announced' CHECK(stipend_label IN ('Paid', 'Unpaid', 'Performance-based', 'To be announced')),
      openings_count INTEGER,
      deadline TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'Awaiting Partner Approval',
      external_apply_url TEXT DEFAULT '',
      published INTEGER NOT NULL DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY(partner_id) REFERENCES partners(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS internship_applications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      application_code TEXT NOT NULL UNIQUE,
      opportunity_id INTEGER,
      student_id INTEGER,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      dob TEXT DEFAULT '',
      address TEXT DEFAULT '',
      institute_name TEXT NOT NULL,
      qualification TEXT NOT NULL,
      devaashi_course TEXT DEFAULT '',
      year_semester TEXT DEFAULT '',
      skills TEXT NOT NULL,
      preferred_role TEXT NOT NULL,
      preferred_mode TEXT NOT NULL,
      availability TEXT NOT NULL,
      start_date TEXT DEFAULT '',
      experience TEXT DEFAULT '',
      portfolio_url TEXT DEFAULT '',
      linkedin_url TEXT DEFAULT '',
      github_url TEXT DEFAULT '',
      declaration_accepted INTEGER NOT NULL DEFAULT 1,
      status TEXT NOT NULL DEFAULT 'Submitted',
      interview_info TEXT DEFAULT '',
      applicant_message TEXT DEFAULT '',
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY(opportunity_id) REFERENCES internship_opportunities(id) ON DELETE SET NULL,
      FOREIGN KEY(student_id) REFERENCES users(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS internship_application_documents (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      application_id INTEGER NOT NULL,
      doc_type TEXT NOT NULL,
      file_name TEXT NOT NULL,
      stored_path TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY(application_id) REFERENCES internship_applications(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS internship_interviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      application_id INTEGER NOT NULL,
      scheduled_at TEXT NOT NULL,
      mode TEXT NOT NULL,
      meeting_link TEXT DEFAULT '',
      notes TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'Scheduled',
      FOREIGN KEY(application_id) REFERENCES internship_applications(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS internship_offers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      application_id INTEGER NOT NULL,
      offer_title TEXT NOT NULL,
      joining_instructions TEXT NOT NULL,
      supervisor_name TEXT NOT NULL,
      duration TEXT NOT NULL,
      offer_doc_name TEXT DEFAULT '',
      issued_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY(application_id) REFERENCES internship_applications(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS internship_enrollments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      application_id INTEGER NOT NULL UNIQUE,
      student_id INTEGER,
      partner_id INTEGER NOT NULL,
      role_title TEXT NOT NULL,
      supervisor_name TEXT NOT NULL DEFAULT 'Assigned Mentor',
      objectives TEXT NOT NULL DEFAULT '',
      completion_pct INTEGER NOT NULL DEFAULT 0,
      final_status TEXT NOT NULL DEFAULT 'In Progress',
      started_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY(application_id) REFERENCES internship_applications(id) ON DELETE CASCADE,
      FOREIGN KEY(student_id) REFERENCES users(id) ON DELETE SET NULL,
      FOREIGN KEY(partner_id) REFERENCES partners(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS internship_tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      enrollment_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      description TEXT DEFAULT '',
      due_date TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'Assigned',
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY(enrollment_id) REFERENCES internship_enrollments(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS internship_submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      enrollment_id INTEGER NOT NULL,
      task_id INTEGER,
      student_id INTEGER,
      week_label TEXT NOT NULL,
      summary TEXT NOT NULL,
      submission_url TEXT DEFAULT '',
      submitted_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY(enrollment_id) REFERENCES internship_enrollments(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS internship_reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      application_id INTEGER,
      enrollment_id INTEGER,
      reviewer_id INTEGER,
      is_internal_note INTEGER NOT NULL DEFAULT 0,
      comment TEXT NOT NULL,
      rating INTEGER,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS internship_certificates (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      certificate_code TEXT NOT NULL UNIQUE,
      application_id INTEGER,
      student_id INTEGER,
      student_name TEXT NOT NULL,
      role_title TEXT NOT NULL,
      issuing_organisation TEXT NOT NULL,
      doc_type TEXT NOT NULL DEFAULT 'Internship Completion Certificate',
      duration TEXT NOT NULL,
      issue_date TEXT NOT NULL,
      authorized_signatory TEXT NOT NULL,
      authorized_by_partner INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'valid' CHECK(status IN ('valid', 'revoked')),
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS partnership_announcements (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      partner_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      body TEXT NOT NULL,
      published INTEGER NOT NULL DEFAULT 1,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY(partner_id) REFERENCES partners(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS industry_projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      project_type TEXT NOT NULL DEFAULT 'Guided Classroom Project',
      description TEXT NOT NULL,
      technologies_json TEXT NOT NULL DEFAULT '[]',
      learning_objectives_json TEXT NOT NULL DEFAULT '[]',
      image_url TEXT DEFAULT '/images/campus/lab-1.jpeg',
      contributors TEXT DEFAULT 'Devaashi Institute Students (with consent)',
      mentor_name TEXT DEFAULT 'Devaashi Institute Faculty',
      completion_date TEXT DEFAULT '',
      demo_url TEXT DEFAULT '',
      published INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS audit_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      actor_id INTEGER,
      actor_role TEXT DEFAULT '',
      action TEXT NOT NULL,
      target_type TEXT NOT NULL,
      target_id TEXT NOT NULL,
      details TEXT DEFAULT '',
      created_at TEXT DEFAULT (datetime('now'))
    );
  `);
}

function seedDatabase(db: DatabaseSyncType) {
  // Seed default users
  const userCount = (db.prepare("SELECT COUNT(*) as c FROM users").get() as { c: number }).c;
  if (userCount === 0) {
    const insertUser = db.prepare(
      "INSERT INTO users (name, email, password_hash, role, phone) VALUES (?, ?, ?, ?, ?)"
    );
    insertUser.run("Institute Administrator", "admin@devaashi.edu.in", bcrypt.hashSync("Admin@2026", 10), "admin", "");
    insertUser.run("Senior Faculty Instructor", "instructor@devaashi.edu.in", bcrypt.hashSync("Instructor@2026", 10), "instructor", "");
    insertUser.run("Demo Student", "student@devaashi.edu.in", bcrypt.hashSync("Student@2026", 10), "student", "");
    insertUser.run("AlgoForce Partnership Manager", "partner@algoforceaii.com", bcrypt.hashSync("Partner@2026", 10), "partner_rep", "");
  }

  // Seed courses
  const courseCount = (db.prepare("SELECT COUNT(*) as c FROM courses").get() as { c: number }).c;
  if (courseCount === 0) {
    const insertCourse = db.prepare(`
      INSERT INTO courses (
        slug, title, short_code, program_type, category, level, duration,
        fee_inr, fee_status, overview, who_should_join, prerequisites,
        learning_outcomes_json, practical_assignments_json, projects_json,
        assessment_structure, certificate_eligibility, modules_json, featured, published
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    `);

    for (const c of INITIAL_COURSES) {
      insertCourse.run(
        c.slug,
        c.title,
        c.short_code,
        c.program_type,
        c.category,
        c.level,
        c.duration,
        c.fee_inr,
        c.fee_status,
        c.overview,
        c.who_should_join,
        c.prerequisites,
        JSON.stringify(c.learning_outcomes),
        JSON.stringify(c.practical_assignments),
        JSON.stringify(c.projects),
        c.assessment_structure,
        c.certificate_eligibility,
        JSON.stringify(c.modules),
        c.featured ? 1 : 0
      );
    }
  }

  // Seed default enrollment for Demo Student
  const enrollmentCount = (db.prepare("SELECT COUNT(*) as c FROM enrollments").get() as { c: number }).c;
  if (enrollmentCount === 0) {
    const student = db.prepare("SELECT id FROM users WHERE email = ?").get("student@devaashi.edu.in") as
      | { id: number }
      | undefined;
    const pythonCourse = db.prepare("SELECT id FROM courses WHERE slug = ?").get("python") as
      | { id: number }
      | undefined;
    const dcaCourse = db.prepare("SELECT id FROM courses WHERE slug = ?").get("dca-diploma-in-computer-applications") as
      | { id: number }
      | undefined;
    if (student && pythonCourse) {
      db.prepare("INSERT OR IGNORE INTO enrollments (student_id, course_id, status, progress_pct) VALUES (?, ?, 'active', 35)").run(
        student.id,
        pythonCourse.id
      );
    }
    if (student && dcaCourse) {
      db.prepare("INSERT OR IGNORE INTO enrollments (student_id, course_id, status, progress_pct) VALUES (?, ?, 'active', 20)").run(
        student.id,
        dcaCourse.id
      );
    }
  }

  // Seed institute settings
  const settingsCount = (db.prepare("SELECT COUNT(*) as c FROM institute_settings").get() as { c: number }).c;
  if (settingsCount === 0) {
    const insertSetting = db.prepare("INSERT INTO institute_settings (key, value_json) VALUES (?, ?)");
    insertSetting.run(
      "verified_stats",
      JSON.stringify({
        verified: false,
        students_trained: "",
        courses_offered: "22",
        placement_rate: "",
        years_established: "",
      })
    );
    insertSetting.run(
      "contact_info",
      JSON.stringify({
        verified: false,
        address: "Institute address pending admin verification",
        phone: "Phone number pending admin verification",
        email: "admissions@devaashi.edu.in",
        hours: "Mon–Sat, 8:00 AM – 7:00 PM (Admin to verify)",
      })
    );
  }

  // Seed sample certificate
  const certCount = (db.prepare("SELECT COUNT(*) as c FROM certificates").get() as { c: number }).c;
  if (certCount === 0) {
    const student = db.prepare("SELECT id FROM users WHERE email = ?").get("student@devaashi.edu.in") as
      | { id: number }
      | undefined;
    db.prepare(`
      INSERT INTO certificates (certificate_code, student_id, student_name, course_title, issue_date, grade, status, issued_by)
      VALUES (?, ?, ?, ?, ?, ?, 'valid', ?)
    `).run(
      "DVI-2026-0001",
      student?.id ?? null,
      "Demo Student",
      "HTML/CSS",
      "2026-11-15",
      "A+",
      "Dev Aashi Institute Academic Board"
    );
  }

  // Seed AlgoForce AI Partner & Categories
  const partnerCount = (db.prepare("SELECT COUNT(*) as c FROM partners").get() as { c: number }).c;
  if (partnerCount === 0) {
    const pRes = db.prepare(`
      INSERT INTO partners (slug, name, logo_url, website, designation, description, published, show_on_homepage, page_content_json)
      VALUES (?, ?, ?, ?, ?, ?, 1, 1, ?)
    `).run(
      "algoforce-ai",
      "AlgoForce AI",
      "/images/brand/algoforce-logo.jpg",
      "https://www.algoforceaii.com/",
      "Official Technology Partner & Internship Programme Partner of Devaashi Institute",
      "AlgoForce AI is a technology company working across software engineering, AI, automation, enterprise solutions, technology consulting, and managed services.",
      JSON.stringify({
        capabilities: [
          "Technology consulting",
          "Software engineering",
          "AI and automation",
          "Enterprise solutions",
          "Managed services",
          "Products and research",
        ],
      })
    );
    const partnerId = Number(pRes.lastInsertRowid);

    db.prepare(`
      INSERT INTO partnership_agreements (partner_id, title, scope, external_apply_url, active)
      VALUES (?, ?, ?, ?, 1)
    `).run(
      partnerId,
      "Devaashi Institute × AlgoForce AI Collaboration",
      "Technology exposure, industry-oriented project alignment, and eligible internship pathway.",
      ""
    );

    const categories: {
      slug: string;
      title: string;
      dept: string;
      group: "Technology" | "Business and Creative";
      desc: string;
      skills: string[];
    }[] = [
      // TECHNOLOGY (9)
      { slug: "web-development-intern", title: "Web Development Intern", dept: "Engineering", group: "Technology", desc: "Build responsive web interfaces and full-stack web features using modern standards.", skills: ["HTML5", "CSS3", "JavaScript"] },
      { slug: "frontend-development-intern", title: "Frontend Development Intern", dept: "Engineering", group: "Technology", desc: "Craft accessible UI components, responsive layouts, and interactive client flows.", skills: ["HTML", "CSS Grid", "JavaScript"] },
      { slug: "backend-development-intern", title: "Backend Development Intern", dept: "Engineering", group: "Technology", desc: "Work on APIs, server-side logic, and relational database integration.", skills: ["APIs", "SQL", "Python / Java"] },
      { slug: "python-development-intern", title: "Python Development Intern", dept: "Engineering", group: "Technology", desc: "Develop Python scripts, data utilities, and backend automation modules.", skills: ["Python", "OOP", "File Handling"] },
      { slug: "ai-ml-intern", title: "AI and Machine Learning Intern", dept: "AI & Automation", group: "Technology", desc: "Explore data preprocessing, applied AI workflows, and intelligent automation.", skills: ["Python", "NumPy", "Pandas"] },
      { slug: "data-analytics-intern", title: "Data Analytics Intern", dept: "Analytics", group: "Technology", desc: "Clean datasets, write analytical SQL queries, and create clear reporting visuals.", skills: ["Excel", "SQL", "Pandas"] },
      { slug: "software-development-intern", title: "Software Development Intern", dept: "Engineering", group: "Technology", desc: "Assist with structured software modules, debugging, and testing.", skills: ["C++ / Java / Python", "Problem Solving"] },
      { slug: "ui-ux-design-intern", title: "UI/UX Design Intern", dept: "Design", group: "Technology", desc: "Create wireframes, digital layouts, and user-friendly interface assets.", skills: ["Photoshop", "Illustrator", "Web UI"] },
      { slug: "database-intern", title: "Database Intern", dept: "Data Systems", group: "Technology", desc: "Design normalized schemas, write SQL joins, and maintain data integrity.", skills: ["Oracle SQL", "MySQL", "RDBMS"] },
      // BUSINESS AND CREATIVE (8)
      { slug: "digital-marketing-intern", title: "Digital Marketing Intern", dept: "Growth", group: "Business and Creative", desc: "Support digital campaign planning, analytics tracking, and online outreach.", skills: ["Digital Campaigns", "Excel", "Analytics"] },
      { slug: "seo-intern", title: "SEO Intern", dept: "Growth", group: "Business and Creative", desc: "Assist with on-page structure, keyword organization, and search visibility.", skills: ["HTML Basics", "Content Structure"] },
      { slug: "social-media-marketing-intern", title: "Social Media Marketing Intern", dept: "Marketing", group: "Business and Creative", desc: "Prepare social calendars, visual creatives, and engagement summaries.", skills: ["Canva / Photoshop", "Copywriting"] },
      { slug: "content-writing-intern", title: "Content Writing Intern", dept: "Editorial", group: "Business and Creative", desc: "Draft clear technical documentation, blogs, and educational guides.", skills: ["MS Word", "Research", "Writing"] },
      { slug: "graphic-design-intern", title: "Graphic Design Intern", dept: "Creative", group: "Business and Creative", desc: "Design posters, brand collateral, and digital visuals.", skills: ["CorelDRAW", "Photoshop", "Illustrator"] },
      { slug: "business-development-intern", title: "Business Development Intern", dept: "Operations", group: "Business and Creative", desc: "Assist with client research, outreach coordination, and proposals.", skills: ["MS Office", "Communication"] },
      { slug: "sales-intern", title: "Sales Intern", dept: "Business", group: "Business and Creative", desc: "Support lead tracking, CRM updates, and client follow-ups.", skills: ["Excel", "Communication"] },
      { slug: "human-resources-intern", title: "Human Resources Intern", dept: "People Ops", group: "Business and Creative", desc: "Assist with candidate coordination, onboarding records, and scheduling.", skills: ["MS Office", "Excel", "Documentation"] },
    ];

    const insertOpp = db.prepare(`
      INSERT INTO internship_opportunities (
        partner_id, slug, title, department, category_group, short_description,
        required_skills_json, status, published
      ) VALUES (?, ?, ?, ?, ?, ?, ?, 'Awaiting Partner Approval', 0)
    `);
    for (const cat of categories) {
      insertOpp.run(
        partnerId,
        cat.slug,
        cat.title,
        cat.dept,
        cat.group,
        cat.desc,
        JSON.stringify(cat.skills)
      );
    }
  }

  // Seed Industry Project Showcase items (classroom/guided projects)
  const projCount = (db.prepare("SELECT COUNT(*) as c FROM industry_projects").get() as { c: number }).c;
  if (projCount === 0) {
    const insertProj = db.prepare(`
      INSERT INTO industry_projects (slug, title, project_type, description, technologies_json, learning_objectives_json, image_url, contributors, mentor_name, completion_date, published)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    `);
    insertProj.run(
      "responsive-institute-portal-ui",
      "Responsive Educational Portal UI",
      "Guided Classroom Project",
      "A mobile-first multi-section web layout built with semantic HTML5, CSS Grid, and DOM form validation.",
      JSON.stringify(["HTML5", "CSS3", "CSS Grid", "JavaScript"]),
      JSON.stringify(["Semantic markup", "Responsive grid breakpoints", "Client-side form validation"]),
      "/images/campus/lab-1.jpeg",
      "Web Designing Batch Students (with consent)",
      "Devaashi Institute Web Faculty",
      "2026-11-10"
    );
    insertProj.run(
      "sales-analytics-dashboard-suite",
      "Retail Sales & Inventory Analytics Suite",
      "Student Portfolio Project",
      "End-to-end data cleaning in Excel, SQL KPI queries, and Python Pandas summary visualizations.",
      JSON.stringify(["Advanced Excel", "SQL", "Python", "Pandas"]),
      JSON.stringify(["Data cleaning", "Relational SQL joins", "Exploratory visualization"]),
      "/images/campus/lab-4.jpeg",
      "Data Analytics Batch Students (with consent)",
      "Devaashi Institute Analytics Faculty",
      "2026-11-22"
    );
  }
}
