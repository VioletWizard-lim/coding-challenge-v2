"use client";

import { useEffect, useState } from "react";
import { useStudentNav } from "@/components/SideTabs";
import CloseButton from "@/components/CloseButton";
import { pythonErrorName } from "@/lib/editLog";
import { cardById, GRAMMAR_CARDS, recommendCards, type GrammarCard } from "@/lib/grammarNotes";
import { friendlyTraceback, INPUT_CANCELLED, loadPython, RUN_LIMIT_SECONDS, runStudentCode, TIME_LIMIT_ERROR } from "@/lib/pyodide";
import { loadGrammarHints } from "./practiceActions";
import { PRACTICE_CONCEPT_EVENT, PRACTICE_CONCEPT_KEY } from "./PracticeTab";

/**
 * 📘 자습: 문법 노트. 학생이 필요할 때 스스로 들어와 보는 기초 문법 카드 (수업 제출·점수와 상관없음, 예제 실행은 기록하지 않음).
 * 위쪽에 내 작성 기록에서 자주 난 오류로 고른 카드를 추천한다 (grammarNotes.ts recommendCards).
 */
export default function GrammarNotes() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [hints, setHints] = useState<ReturnType<typeof recommendCards> | null>(null);

  useEffect(() => {
    let alive = true;
    loadGrammarHints().then((r) => alive && setHints(r.ok ? recommendCards(r.errors) : []));
    return () => {
      alive = false;
    };
  }, []);

  const open = openId ? cardById(openId) : null;
  if (open) return <CardView card={open} onClose={() => setOpenId(null)} onOpen={setOpenId} />;

  return (
    <section className="flex flex-col gap-5">
      <div className="rounded-xl border border-line bg-white p-5">
        <h2 className="text-lg font-bold">📘 자습: 문법 노트</h2>
        <p className="mt-1 text-sm leading-6 text-muted">
          필요할 때 들어와서 기초 파이썬 문법을 다시 보는 곳이에요. 예제는 바로 고쳐서 실행해 볼 수 있어요. 여기서 한 것은 수업 제출·점수와 상관없고
          기록되지 않아요.
        </p>
      </div>

      <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
        <p className="font-bold">🧭 내 기록에서 자주 막힌 개념</p>
        {hints === null && <p className="mt-1 text-sm text-muted">내 작성 기록을 살펴보는 중…</p>}
        {hints?.length === 0 && (
          <p className="mt-1 text-sm text-muted">최근 작성 기록에서 여러 번 반복된 오류가 없어요. 아래 카드를 차례대로 봐도 좋아요.</p>
        )}
        {!!hints?.length && (
          <ul className="mt-2 flex flex-wrap gap-2">
            {hints.map(({ card, because }) => (
              <li key={card.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(card.id)}
                  className="flex flex-col items-start rounded-lg border border-amber-300 bg-white px-3 py-2 text-left hover:bg-amber-50"
                >
                  <span className="font-bold">
                    {card.no}. {card.title} →
                  </span>
                  <span className="text-xs text-muted">{because.join(", ")}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {GRAMMAR_CARDS.map((c) => (
          <li key={c.id}>
            <button
              type="button"
              onClick={() => setOpenId(c.id)}
              className="flex h-full w-full flex-col gap-1 rounded-xl border border-line bg-white p-4 text-left hover:border-brand hover:bg-brand-soft/30"
            >
              <span className="text-xs text-muted">{c.lesson}</span>
              <span className="font-bold">
                {c.no}. {c.title}
              </span>
              <span className="text-sm text-muted">{c.summary}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function CardView({ card, onClose, onOpen }: { card: GrammarCard; onClose: () => void; onOpen: (id: string) => void }) {
  const { showTab } = useStudentNav();
  const prev = GRAMMAR_CARDS.find((c) => c.no === card.no - 1);
  const next = GRAMMAR_CARDS.find((c) => c.no === card.no + 1);
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [card.id]);
  return (
    <article className="flex flex-col gap-5 rounded-xl border border-line bg-white p-5">
      <div className="flex items-start gap-2">
        <div>
          <p className="text-xs text-muted">
            📘 문법 노트 · {card.lesson}
          </p>
          <h2 className="text-xl font-bold">
            {card.no}. {card.title}
          </h2>
        </div>
        <CloseButton onClick={onClose} label="목록으로" />
      </div>

      <ul className="flex flex-col gap-2 leading-7">
        {card.points.map((p, i) => (
          <li key={i} className="flex gap-2">
            <span className="text-brand">●</span>
            <span>{p}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-col gap-4">
        <h3 className="font-bold">▶ 직접 실행해 보기</h3>
        {card.examples.map((e) => (
          <SnippetRunner key={`${card.id}-${e.title}`} title={e.title} initial={e.code} note={e.note} />
        ))}
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="font-bold">⚠️ 자주 나는 오류</h3>
        {card.errors.map((e) => (
          <div key={e.message} className="rounded-lg border border-line bg-page p-3 text-sm leading-6">
            <p className="font-mono text-danger">{e.message}</p>
            <p>
              <b>뜻</b> {e.meaning}
            </p>
            <p>
              <b>고치기</b> {e.fix}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-line pt-4">
        {card.practiceConcept && (
          <button
            type="button"
            onClick={() => {
              try {
                sessionStorage.setItem(PRACTICE_CONCEPT_KEY, JSON.stringify(card.practiceConcept));
              } catch {}
              window.dispatchEvent(new Event(PRACTICE_CONCEPT_EVENT));
              showTab("practice");
            }}
            className="rounded-lg bg-brand px-4 py-2 font-bold text-white hover:opacity-90"
          >
            🧪 이 개념으로 연습 문제 풀기
          </button>
        )}
        <span className="ml-auto flex gap-2">
          {prev && (
            <button type="button" onClick={() => onOpen(prev.id)} className="rounded-lg border border-line px-3 py-2 text-sm hover:bg-page">
              ← {prev.no}. {prev.title}
            </button>
          )}
          {next && (
            <button type="button" onClick={() => onOpen(next.id)} className="rounded-lg border border-line px-3 py-2 text-sm hover:bg-page">
              {next.no}. {next.title} →
            </button>
          )}
        </span>
      </div>
    </article>
  );
}

/** 예제 하나: 고쳐서 실행해 보기 (기록하지 않음). input()은 입력창으로 받는다 */
function SnippetRunner({ title, initial, note }: { title: string; initial: string; note?: string }) {
  const [code, setCode] = useState(initial);
  const [out, setOut] = useState<{ text: string; error: boolean } | null>(null);
  const [running, setRunning] = useState(false);

  async function run() {
    setRunning(true);
    setOut({ text: "실행 중… (처음 한 번은 파이썬을 불러오느라 몇 초 걸려요)", error: false });
    let buffer = "";
    const write = (s: string) => {
      if (buffer.length < 20_000) buffer += s + "\n";
    };
    try {
      const py = await loadPython();
      py.setStdout({ batched: write });
      py.setStderr({ batched: write });
      await new Promise((r) => setTimeout(r, 30));
      runStudentCode(py, code, (prompt) => {
        const answer = window.prompt(prompt.trim() || "input()에 넣을 값을 적어 주세요.");
        if (answer !== null) write(prompt + answer);
        return answer;
      });
      setOut({ text: buffer || "(출력 없음)", error: false });
    } catch (err) {
      const name = pythonErrorName(err);
      if (name === INPUT_CANCELLED) setOut({ text: (buffer ? buffer + "\n" : "") + "⏹ 입력을 취소해서 멈췄어요.", error: false });
      else if (name === TIME_LIMIT_ERROR) setOut({ text: `⏱ 실행이 ${RUN_LIMIT_SECONDS}초를 넘어서 멈췄어요. 끝나지 않는 반복이 있는지 보세요.`, error: true });
      else setOut({ text: (buffer ? buffer + "\n" : "") + friendlyTraceback(err), error: true });
    } finally {
      setRunning(false);
    }
  }

  return (
    <div className="flex flex-col gap-2 rounded-lg border border-line p-3">
      <div className="flex items-center gap-2">
        <span className="text-sm font-bold">{title}</span>
        {code !== initial && (
          <button type="button" onClick={() => (setCode(initial), setOut(null))} className="ml-auto text-xs text-muted hover:underline">
            ↺ 처음 코드로
          </button>
        )}
      </div>
      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        onKeyDown={(e) => {
          // Tab: 띄어쓰기 4칸 (들여쓰기 연습)
          if (e.key !== "Tab") return;
          e.preventDefault();
          const t = e.currentTarget;
          const { selectionStart: a, selectionEnd: b } = t;
          const next = code.slice(0, a) + "    " + code.slice(b);
          setCode(next);
          requestAnimationFrame(() => t.setSelectionRange(a + 4, a + 4));
        }}
        rows={Math.min(12, Math.max(2, code.split("\n").length + 1))}
        spellCheck={false}
        aria-label={`${title} 코드`}
        className="rounded-lg border border-line bg-white px-3 py-2 font-[family-name:var(--font-code)] text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/15"
      />
      {note && <p className="text-xs text-muted">💡 {note}</p>}
      <div>
        <button
          type="button"
          onClick={run}
          disabled={running}
          className="rounded-lg border border-brand bg-white px-4 py-1.5 text-sm font-bold text-brand hover:bg-brand-soft disabled:opacity-50"
        >
          {running ? "실행 중…" : "▶ 실행"}
        </button>
      </div>
      {out && (
        <pre className={`max-h-56 overflow-auto whitespace-pre-wrap rounded-lg bg-page p-3 text-sm ${out.error ? "text-danger" : "text-ink"}`} aria-live="polite">
          {out.text}
        </pre>
      )}
    </div>
  );
}
