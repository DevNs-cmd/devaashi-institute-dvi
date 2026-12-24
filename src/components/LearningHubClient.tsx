"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Bookmark,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
  Menu,
  X,
} from "lucide-react";
import { HUB_SUBJECTS, HUB_TOPICS, type HubTopic } from "@/data/learning-hub";
import { CodePlayground } from "@/components/CodePlayground";

interface ProgressRow {
  topic_id: string;
  completed: number;
  bookmarked: number;
  quiz_score: number | null;
  quiz_total: number | null;
}

export function LearningHubClient({
  initialSubject,
  initialTopic,
  isLoggedIn,
}: {
  initialSubject?: string;
  initialTopic?: string;
  isLoggedIn: boolean;
}) {
  const startTopic = useMemo(() => {
    if (initialTopic) {
      const found = HUB_TOPICS.find((t) => t.id === initialTopic);
      if (found) return found;
    }
    if (initialSubject) {
      const found = HUB_TOPICS.find((t) => t.subjectId === initialSubject);
      if (found) return found;
    }
    return HUB_TOPICS[0];
  }, [initialSubject, initialTopic]);

  const [activeTopicId, setActiveTopicId] = useState(startTopic.id);
  const [levelFilter, setLevelFilter] = useState<string>("All");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [progressMap, setProgressMap] = useState<Record<string, ProgressRow>>({});
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const activeTopic: HubTopic =
    HUB_TOPICS.find((t) => t.id === activeTopicId) || HUB_TOPICS[0];

  const activeSubject = HUB_SUBJECTS.find((s) => s.id === activeTopic.subjectId)!;

  useEffect(() => {
    if (!isLoggedIn) return;
    fetch("/api/learning-progress")
      .then((r) => r.json())
      .then((data) => {
        const map: Record<string, ProgressRow> = {};
        for (const p of data.progress || []) {
          map[p.topic_id] = p;
        }
        setProgressMap(map);
      })
      .catch(() => {});
  }, [isLoggedIn]);

  const currentProgress = progressMap[activeTopic.id];
  const isCompleted = Boolean(currentProgress?.completed);
  const isBookmarked = Boolean(currentProgress?.bookmarked);

  const completedCount = HUB_TOPICS.filter((t) => progressMap[t.id]?.completed).length;
  const overallPct = Math.round((completedCount / HUB_TOPICS.length) * 100);

  async function toggleCompleted() {
    if (!isLoggedIn) return;
    const next = !isCompleted;
    setProgressMap((prev) => ({
      ...prev,
      [activeTopic.id]: {
        topic_id: activeTopic.id,
        completed: next ? 1 : 0,
        bookmarked: prev[activeTopic.id]?.bookmarked ?? 0,
        quiz_score: prev[activeTopic.id]?.quiz_score ?? null,
        quiz_total: prev[activeTopic.id]?.quiz_total ?? null,
      },
    }));
    await fetch("/api/learning-progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic_id: activeTopic.id, completed: next }),
    });
  }

  async function toggleBookmark() {
    if (!isLoggedIn) return;
    const next = !isBookmarked;
    setProgressMap((prev) => ({
      ...prev,
      [activeTopic.id]: {
        topic_id: activeTopic.id,
        completed: prev[activeTopic.id]?.completed ?? 0,
        bookmarked: next ? 1 : 0,
        quiz_score: prev[activeTopic.id]?.quiz_score ?? null,
        quiz_total: prev[activeTopic.id]?.quiz_total ?? null,
      },
    }));
    await fetch("/api/learning-progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic_id: activeTopic.id, bookmarked: next }),
    });
  }

  async function submitQuiz() {
    setQuizSubmitted(true);
    let score = 0;
    activeTopic.quiz.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) score++;
    });
    if (isLoggedIn) {
      await fetch("/api/learning-progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic_id: activeTopic.id,
          quiz_score: score,
          quiz_total: activeTopic.quiz.length,
        }),
      });
    }
  }

  const currentIdx = HUB_TOPICS.findIndex((t) => t.id === activeTopic.id);
  const prevTopic = currentIdx > 0 ? HUB_TOPICS[currentIdx - 1] : null;
  const nextTopic = HUB_TOPICS[(currentIdx + 1) % HUB_TOPICS.length];
  const subjectChapters = Array.from(
    new Set(HUB_TOPICS.filter((t) => t.subjectId === activeTopic.subjectId).map((t) => t.chapter))
  );
  const activeChapterIdx = subjectChapters.indexOf(activeTopic.chapter) + 1;

  function selectTopic(id: string) {
    setActiveTopicId(id);
    setSelectedAnswers({});
    setQuizSubmitted(false);
    setSidebarOpen(false);
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Top Hub Banner */}
      <div className="bg-[#321078] text-white py-4 border-b border-white/10">
        <div className="dvi-container flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg bg-white/10 text-white"
              aria-label="Toggle topics sidebar"
            >
              {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#D8A52B]">
                Dev Aashi Learning Hub
              </p>
              <h1 className="text-lg font-bold">
                {activeSubject.name} — {activeTopic.chapter}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            {isLoggedIn ? (
              <span className="px-3 py-1.5 rounded-full bg-white/10 font-semibold">
                Progress: {completedCount}/{HUB_TOPICS.length} Topics ({overallPct}%)
              </span>
            ) : (
              /* Sign in to Save Progress temporarily commented out
              <Link
                href="/login"
                className="px-3.5 py-1.5 rounded-lg bg-[#D8A52B] text-[#202033] font-bold"
              >
                Sign in to Save Progress
              </Link>
              */
              <span className="px-3 py-1.5 rounded-full bg-white/10 font-semibold">
                {HUB_TOPICS.length} Free Interactive Lessons
              </span>
            )}
          </div>
        </div>
      </div>

      {/* 3-Column Documentation Layout */}
      <div className="dvi-container py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT SIDEBAR: Subjects & Topics */}
        <aside
          className={`lg:col-span-3 space-y-5 ${
            sidebarOpen ? "block" : "hidden lg:block"
          }`}
        >
          <div className="border border-[#E8E9F0] rounded-2xl bg-[#F7F8FC] p-4 space-y-4">
            <div className="space-y-1.5">
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#697386] px-1">
                Filter by Level
              </p>
              <div className="grid grid-cols-2 gap-1">
                {["All", "Level 1: Beginner", "Level 2: Intermediate", "Level 3: Advanced"].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setLevelFilter(lvl)}
                    className={`px-2 py-1 rounded-md text-[10px] font-bold border text-center ${
                      levelFilter === lvl
                        ? "bg-[#4B16A8] text-white border-[#4B16A8]"
                        : "bg-white text-[#697386] border-[#E8E9F0]"
                    }`}
                  >
                    {lvl === "All" ? "All Levels" : lvl.split(":")[0]}
                  </button>
                ))}
              </div>
            </div>

            {HUB_SUBJECTS.map((subj) => {
              const subjTopics = HUB_TOPICS.filter(
                (t) => t.subjectId === subj.id && (levelFilter === "All" || t.level === levelFilter)
              );
              if (subjTopics.length === 0) return null;
              // Group topics by Chapter inside each Subject
              const chapters = Array.from(new Set(subjTopics.map((t) => t.chapter)));
              return (
                <div key={subj.id} className="space-y-2.5">
                  <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#321078] px-2 pt-2 border-t border-[#E8E9F0]">
                    {subj.name}
                  </h2>
                  <div className="space-y-3">
                    {chapters.map((chapterName) => {
                      const chapterTopics = subjTopics.filter((t) => t.chapter === chapterName);
                      return (
                        <div key={chapterName} className="space-y-1">
                          <p className="text-[11px] font-bold text-[#4B16A8] px-2">
                            {chapterName}
                          </p>
                          <div className="space-y-1 pl-1">
                            {chapterTopics.map((topic) => {
                              const active = topic.id === activeTopic.id;
                              const done = Boolean(progressMap[topic.id]?.completed);
                              const shortLvl = topic.level.startsWith("Level 1")
                                ? "L1"
                                : topic.level.startsWith("Level 2")
                                ? "L2"
                                : "L3";
                              return (
                                <button
                                  key={topic.id}
                                  type="button"
                                  onClick={() => selectTopic(topic.id)}
                                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center justify-between gap-2 transition-colors ${
                                    active
                                      ? "bg-[#4B16A8] text-white font-semibold"
                                      : "text-[#202033] hover:bg-white"
                                  }`}
                                >
                                  <span className="flex items-center gap-1.5 min-w-0">
                                    <span
                                      className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded shrink-0 ${
                                        active
                                          ? "bg-white/20 text-white"
                                          : shortLvl === "L1"
                                          ? "bg-emerald-100 text-emerald-800"
                                          : shortLvl === "L2"
                                          ? "bg-amber-100 text-amber-800"
                                          : "bg-purple-100 text-[#321078]"
                                      }`}
                                    >
                                      {shortLvl}
                                    </span>
                                    <span className="truncate">{topic.title}</span>
                                  </span>
                                  <span className="flex items-center gap-1 shrink-0">
                                    {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <div className="lg:col-span-6 space-y-8">
          <>
              {/* Title & Actions */}
              <div className="space-y-4 border-b border-[#E8E9F0] pb-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#321078] text-white">
                      {activeTopic.languageName}
                    </span>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#D8A52B]/20 text-[#202033]">
                      {activeTopic.level}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#F7F8FC] border border-[#E8E9F0] text-[#4B16A8]">
                      Chapter {activeChapterIdx} of {subjectChapters.length}: {activeTopic.chapter}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={toggleBookmark}
                      disabled={!isLoggedIn}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 ${
                        isBookmarked
                          ? "bg-[#D8A52B]/15 border-[#D8A52B] text-[#202033]"
                          : "border-[#E8E9F0] text-[#697386] hover:text-[#321078]"
                      } disabled:opacity-50`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      {isBookmarked ? "Bookmarked" : "Bookmark"}
                    </button>
                    <button
                      type="button"
                      onClick={toggleCompleted}
                      disabled={!isLoggedIn}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 ${
                        isCompleted
                          ? "bg-emerald-600 text-white"
                          : "bg-[#4B16A8] text-white"
                      } disabled:opacity-50`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {isCompleted ? "Completed" : "Mark as Completed"}
                    </button>
                  </div>
                </div>

                <h2 className="text-3xl font-extrabold text-[#202033]">{activeTopic.title}</h2>
                <p className="text-base text-[#697386] leading-relaxed">{activeTopic.intro}</p>
              </div>

              {/* Learning Objectives */}
              <div id="objectives" className="rounded-2xl bg-[#F7F8FC] border border-[#E8E9F0] p-5 space-y-2.5">
                <h3 className="text-sm font-bold text-[#321078] uppercase tracking-wider">
                  Learning Objectives
                </h3>
                <ul className="space-y-1.5 text-sm text-[#202033]">
                  {activeTopic.objectives.map((obj) => (
                    <li key={obj} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#4B16A8] shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Explanation */}
              <div id="explanation" className="space-y-3">
                <h3 className="text-xl font-bold text-[#202033]">Concept Explanation</h3>
                {activeTopic.explanation.map((para, i) => (
                  <p key={i} className="text-sm text-[#202033] leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>

              {/* Terminology */}
              <div id="terminology" className="space-y-3">
                <h3 className="text-xl font-bold text-[#202033]">Important Terminology</h3>
                <div className="grid grid-cols-1 gap-3">
                  {activeTopic.terminology.map((item) => (
                    <div key={item.term} className="p-4 rounded-xl border border-[#E8E9F0] bg-white">
                      <span className="text-sm font-bold text-[#321078]">{item.term}: </span>
                      <span className="text-sm text-[#697386]">{item.definition}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step-by-Step */}
              <div id="steps" className="space-y-3">
                <h3 className="text-xl font-bold text-[#202033]">Step-by-Step Guide</h3>
                <ol className="space-y-2 list-decimal list-inside text-sm text-[#202033]">
                  {activeTopic.steps.map((step) => (
                    <li key={step} className="leading-relaxed">
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              {/* Code Example + Playground */}
              {activeTopic.codeExample && (
                <div id="playground" className="space-y-4">
                  <h3 className="text-xl font-bold text-[#202033]">Code Example &amp; Live Playground</h3>
                  <pre className="p-4 rounded-xl bg-[#202033] text-white font-mono text-xs overflow-x-auto">
                    {activeTopic.codeExample.code}
                  </pre>
                  {activeTopic.codeExample.outputPreview && (
                    <div className="p-3.5 rounded-xl bg-[#F7F8FC] border border-[#E8E9F0] text-xs font-mono text-[#321078] whitespace-pre-wrap">
                      <span className="font-sans font-bold text-[#697386] uppercase block mb-1">
                        Expected Output Preview
                      </span>
                      {activeTopic.codeExample.outputPreview}
                    </div>
                  )}
                  <CodePlayground
                    key={activeTopic.id}
                    initialLanguage={activeTopic.codeExample.language}
                    initialCode={activeTopic.codeExample.code}
                    isLoggedIn={isLoggedIn}
                  />
                </div>
              )}

              {/* Practice Exercises */}
              <div id="exercises" className="space-y-3">
                <h3 className="text-xl font-bold text-[#202033]">Practice Exercises</h3>
                <ul className="space-y-2 text-sm text-[#697386] list-disc list-inside">
                  {activeTopic.exercises.map((ex) => (
                    <li key={ex}>{ex}</li>
                  ))}
                </ul>
              </div>

              {/* MCQ Quiz */}
              <div id="quiz" className="dvi-card p-6 space-y-5">
                <h3 className="text-lg font-bold text-[#202033] flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-[#4B16A8]" /> Topic Quiz
                </h3>
                {activeTopic.quiz.map((q, qIdx) => (
                  <div key={q.question} className="space-y-2.5">
                    <p className="text-sm font-semibold text-[#202033]">
                      {qIdx + 1}. {q.question}
                    </p>
                    <div className="space-y-1.5">
                      {q.options.map((opt, oIdx) => {
                        const chosen = selectedAnswers[qIdx] === oIdx;
                        const isCorrect = q.correctIndex === oIdx;
                        let style = "border-[#E8E9F0] bg-white";
                        if (quizSubmitted) {
                          if (isCorrect) style = "border-emerald-500 bg-emerald-50";
                          else if (chosen) style = "border-red-400 bg-red-50";
                        } else if (chosen) {
                          style = "border-[#4B16A8] bg-[#F7F8FC]";
                        }
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              !quizSubmitted &&
                              setSelectedAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))
                            }
                            className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs font-medium ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {quizSubmitted && (
                      <p className="text-xs text-[#697386] bg-[#F7F8FC] p-2.5 rounded-lg">
                        {q.explanation}
                      </p>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  onClick={submitQuiz}
                  className="dvi-btn-primary px-5 py-2.5 text-xs"
                >
                  Check Quiz Answers
                </button>
              </div>

              {/* Common Mistakes to Avoid */}
              {activeTopic.commonMistakes && activeTopic.commonMistakes.length > 0 && (
                <div className="rounded-2xl bg-amber-50/70 border border-amber-200 p-5 space-y-2">
                  <h3 className="text-sm font-bold text-[#202033] uppercase tracking-wider">
                    Common Mistakes to Avoid
                  </h3>
                  <ul className="space-y-1.5 text-sm text-[#202033] list-disc list-inside">
                    {activeTopic.commonMistakes.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Mini Assignment */}
              <div className="rounded-2xl bg-[#321078] text-white p-6 space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#D8A52B]">
                  Mini Assignment
                </span>
                <p className="text-sm text-white/90 leading-relaxed">{activeTopic.miniAssignment}</p>
              </div>

              {/* Previous / Next Chapter Lesson Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E8E9F0]">
                {prevTopic ? (
                  <button
                    type="button"
                    onClick={() => selectTopic(prevTopic.id)}
                    className="dvi-btn-outline px-4 py-2.5 text-xs"
                  >
                    ← Prev: {prevTopic.title}
                  </button>
                ) : (
                  <span />
                )}
                <button
                  type="button"
                  onClick={() => selectTopic(nextTopic.id)}
                  className="dvi-btn-primary px-5 py-2.5 text-xs inline-flex items-center gap-1.5"
                >
                  Next: {nextTopic.title} <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </>
        </div>

        {/* RIGHT SIDEBAR: TOC, Progress, Next Lesson, Related */}
        <aside className="lg:col-span-3 space-y-5">
          <div className="sticky top-24 space-y-5">
            <div className="border border-[#E8E9F0] rounded-2xl p-5 space-y-3 bg-[#F7F8FC]">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#321078]">
                On This Page
              </h3>
              <ul className="space-y-2 text-xs text-[#697386]">
                <li><a href="#objectives" className="hover:text-[#4B16A8]">Learning Objectives</a></li>
                <li><a href="#explanation" className="hover:text-[#4B16A8]">Concept Explanation</a></li>
                <li><a href="#terminology" className="hover:text-[#4B16A8]">Important Terminology</a></li>
                <li><a href="#steps" className="hover:text-[#4B16A8]">Step-by-Step Guide</a></li>
                {activeTopic.codeExample && (
                  <li><a href="#playground" className="hover:text-[#4B16A8]">Code Playground</a></li>
                )}
                <li><a href="#exercises" className="hover:text-[#4B16A8]">Practice Exercises</a></li>
                <li><a href="#quiz" className="hover:text-[#4B16A8]">Topic Quiz</a></li>
              </ul>
            </div>

            <div className="border border-[#E8E9F0] rounded-2xl p-5 space-y-3 bg-white">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#321078]">
                Next Lesson
              </h3>
              <p className="text-sm font-bold text-[#202033]">{nextTopic.title}</p>
              <button
                type="button"
                onClick={() => selectTopic(nextTopic.id)}
                className="w-full dvi-btn-outline py-2 text-xs inline-flex items-center justify-center gap-1"
              >
                Continue <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {activeTopic.relatedTopicIds.length > 0 && (
              <div className="border border-[#E8E9F0] rounded-2xl p-5 space-y-2.5 bg-white">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#321078]">
                  Related Topics
                </h3>
                {activeTopic.relatedTopicIds.map((rid) => {
                  const rel = HUB_TOPICS.find((t) => t.id === rid);
                  if (!rel) return null;
                  return (
                    <button
                      key={rid}
                      type="button"
                      onClick={() => selectTopic(rid)}
                      className="block w-full text-left text-xs font-medium text-[#4B16A8] hover:underline"
                    >
                      → {rel.title}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
