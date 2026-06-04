"use client";

import { useState } from "react";
import type { GenerateResult } from "@/app/api/generate/route";

interface ResultDisplayProps {
  result: GenerateResult;
  subject: string;
}

function DifficultyStars({ level }: { level: number }) {
  const stars = Math.min(Math.max(Math.round(level), 1), 5);
  return (
    <span className="flex items-center gap-0.5 text-base">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < stars ? "star-filled" : "star-empty"}>★</span>
      ))}
    </span>
  );
}

export function ResultDisplay({ result }: ResultDisplayProps) {
  const [revealed, setRevealed] = useState<Set<number>>(new Set());
  const [fillRevealed, setFillRevealed] = useState<Set<number>>(new Set());

  function toggleReveal(idx: number) {
    setRevealed((prev) => {
      const next = new Set(prev);
      next.has(idx) ? next.delete(idx) : next.add(idx);
      return next;
    });
  }

  function toggleFill(idx: number) {
    setFillRevealed((prev) => {
      const next = new Set(prev);
      next.has(idx) ? next.delete(idx) : next.add(idx);
      return next;
    });
  }

  return (
    <div className="space-y-8">
      {/* 개념 분석 */}
      <section className="concept-card p-6">
        <h2 className="text-lg font-bold mb-3 flex items-center gap-2" style={{ color: "#0077B6" }}>
          🌊 주제 분석 및 핵심 개념
        </h2>
        <div className="text-sm leading-relaxed whitespace-pre-wrap" style={{ color: "#2d4a5a" }}>
          {result.conceptAnalysis}
        </div>
      </section>

      {/* 유사 문제 */}
      <section>
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: "#0077B6" }}>
          🐠 유사 문제 ({result.problems.length}개)
        </h2>
        <div className="space-y-4">
          {result.problems.map((problem, idx) => (
            <div key={idx} className="problem-card p-5">
              <div className="flex items-start gap-3">
                <span
                  className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
                  style={{ background: "linear-gradient(135deg, #00B4D8, #0077B6)" }}
                >
                  {idx + 1}
                </span>
                <div className="flex-1 space-y-3">
                  {/* 난이도 */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold" style={{ color: "#00B4D8" }}>난이도</span>
                    <DifficultyStars level={problem.difficulty ?? 3} />
                  </div>
                  <p className="font-medium text-sm" style={{ color: "#1a3a4a" }}>
                    {problem.question}
                  </p>
                  {problem.options && problem.options.length > 0 && (
                    <ol className="space-y-1 pl-2">
                      {problem.options.map((opt, oi) => (
                        <li key={oi} className="text-sm" style={{ color: "#2d4a5a" }}>
                          {opt}
                        </li>
                      ))}
                    </ol>
                  )}
                  <button
                    onClick={() => toggleReveal(idx)}
                    className="ocean-btn rounded-lg px-4 py-1.5 text-xs"
                  >
                    {revealed.has(idx) ? "해설 숨기기 🫧" : "못 풀겠어요! 해설 보기 🐡"}
                  </button>
                  {revealed.has(idx) && (
                    <div className="mt-2 p-3 rounded-xl text-sm space-y-1" style={{ background: "rgba(144,224,239,0.25)", border: "1px solid rgba(0,180,216,0.3)" }}>
                      <p style={{ color: "#0077B6" }}><strong>정답:</strong> {problem.answer}</p>
                      {problem.explanation && (
                        <p className="mt-1 leading-relaxed" style={{ color: "#2d4a5a" }}>
                          <strong>해설:</strong> {problem.explanation}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 빈칸 문제 */}
      <section>
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: "#0077B6" }}>
          🌟 핵심 개념 빈칸 채우기 (10개)
        </h2>
        <div className="space-y-3">
          {result.fillInBlanks.map((item, idx) => (
            <div key={idx} className="fill-card p-4">
              <div className="flex items-center gap-3">
                <span
                  className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{ background: "#FFE000", color: "#0a3200" }}
                >
                  {idx + 1}
                </span>
                <div className="flex-1">
                  <p className="text-sm mb-2" style={{ color: "#1a3a4a" }}>
                    {item.sentence}
                  </p>
                  <button
                    onClick={() => toggleFill(idx)}
                    className="text-xs px-3 py-1 rounded-full font-semibold transition-all"
                    style={{
                      background: fillRevealed.has(idx) ? "rgba(255,224,0,0.35)" : "rgba(255,224,0,0.15)",
                      color: "#7a5a00",
                      border: "1.5px solid #FFE000",
                    }}
                  >
                    {fillRevealed.has(idx) ? `정답: ${item.answer}` : "정답 확인 🌟"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
