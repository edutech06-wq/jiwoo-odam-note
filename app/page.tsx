"use client";

import { useState } from "react";
import { OceanDecor } from "@/components/OceanDecor";
import { SubjectSelector, getSubjectLabel } from "@/components/SubjectSelector";
import { ImageUploader } from "@/components/ImageUploader";
import { ProblemCountSelector } from "@/components/ProblemCountSelector";
import { ResultDisplay } from "@/components/ResultDisplay";
import type { GenerateResult } from "@/app/api/generate/route";

export default function Home() {
  const [subject, setSubject] = useState("korean");
  const [count, setCount] = useState(5);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerateResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleGenerate() {
    if (!imageBase64) return;
    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: imageBase64, subject, count }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "오류가 발생했습니다.");
        return;
      }

      setResult(data);
      setTimeout(() => {
        document.getElementById("result-section")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } catch {
      setError("네트워크 오류가 발생했습니다. 다시 시도해주세요.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center py-10 px-4">
      <OceanDecor />

      <div className="w-full max-w-2xl space-y-8">
        {/* 헤더 */}
        <header className="text-center space-y-3 pt-16">
          <div className="flex justify-center items-center gap-3">
            <span className="text-3xl">🐠</span>
            <h1 className="text-3xl font-black shimmer-text">
              최지우의 오답노트
            </h1>
            <span className="text-3xl">🌊</span>
          </div>
          <p className="text-sm font-medium" style={{ color: "#0077B6" }}>
            🫧 문제 사진을 올리면 AI가 유사한 문제를 만들어드려요 🫧
          </p>
          <div className="flex justify-center gap-1 text-xs" style={{ color: "#00B4D8" }}>
            <span>🌊 중학교 AI 오답노트</span>
            <span>•</span>
            <span>Powered by GPT-4o 🐡</span>
          </div>
        </header>

        {/* 카드 */}
        <div className="glass-card rounded-3xl p-6 space-y-7">
          {/* 과목 선택 */}
          <section className="space-y-3">
            <h2 className="text-sm font-bold text-center" style={{ color: "#0077B6" }}>
              🏫 과목 선택
            </h2>
            <SubjectSelector selected={subject} onChange={setSubject} />
          </section>

          <Divider />

          {/* 사진 업로드 */}
          <section className="space-y-3">
            <h2 className="text-sm font-bold text-center" style={{ color: "#0077B6" }}>
              📸 문제 사진 업로드
            </h2>
            <ImageUploader
              onImageSelect={(b64, prev) => {
                setImageBase64(b64);
                setPreview(prev);
                setResult(null);
              }}
              preview={preview}
            />
          </section>

          <Divider />

          {/* 문제 개수 선택 */}
          <section>
            <ProblemCountSelector count={count} onChange={setCount} />
          </section>

          <Divider />

          {/* 생성 버튼 */}
          <section>
            <button
              onClick={handleGenerate}
              disabled={!imageBase64 || loading}
              className="generate-btn w-full py-4 rounded-2xl text-base"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-3">
                  <span className="spinner inline-block" style={{ width: 20, height: 20, borderWidth: 2, borderTopColor: "#0077B6" }} />
                  AI가 문제를 만들고 있어요...
                </span>
              ) : (
                <span>
                  🐠 {getSubjectLabel(subject)} 문제 {count}개 생성하기 🌊
                </span>
              )}
            </button>

            {!imageBase64 && (
              <p className="text-center text-xs mt-2" style={{ color: "#00B4D8" }}>
                문제 사진을 먼저 업로드해주세요
              </p>
            )}
          </section>
        </div>

        {/* 에러 */}
        {error && (
          <div className="glass-card rounded-2xl p-4 text-center" style={{ borderColor: "#00B4D8", background: "rgba(144,224,239,0.25)" }}>
            <p className="text-sm font-medium" style={{ color: "#003f6e" }}>⚠️ {error}</p>
          </div>
        )}

        {/* 결과 */}
        {result && (
          <div id="result-section" className="glass-card rounded-3xl p-6">
            <ResultDisplay result={result} subject={subject} />
          </div>
        )}

        {/* 푸터 */}
        <footer className="text-center text-xs pb-4 space-y-1" style={{ color: "#0077B6" }}>
          <p>🌊 최지우의 오답노트 • Powered by GPT-4o 🐠</p>
          <p style={{ color: "#00B4D8" }}>🫧 바다처럼 깊게, 스폰지밥처럼 씩씩하게 🫧</p>
        </footer>
      </div>
    </main>
  );
}

function Divider() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-px" style={{ background: "linear-gradient(to right, transparent, #90E0EF)" }} />
      <span className="text-xs">🫧</span>
      <div className="flex-1 h-px" style={{ background: "linear-gradient(to left, transparent, #90E0EF)" }} />
    </div>
  );
}
