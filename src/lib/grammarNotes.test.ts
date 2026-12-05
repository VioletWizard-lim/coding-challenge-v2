import { describe, expect, it } from "vitest";
import { ERROR_TO_CARDS, GRAMMAR_CARDS, recommendCards } from "./grammarNotes";
import { DEFAULT_CONCEPTS } from "./practice";

describe("문법 노트", () => {
  it("카드 12장, 번호 차례, id가 겹치지 않고 연습 개념은 연습 모드 목록에 있다", () => {
    expect(GRAMMAR_CARDS.map((c) => c.no)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
    expect(new Set(GRAMMAR_CARDS.map((c) => c.id)).size).toBe(12);
    for (const c of GRAMMAR_CARDS) {
      expect(c.examples.length).toBeGreaterThan(0);
      if (c.practiceConcept) expect(DEFAULT_CONCEPTS).toContain(c.practiceConcept);
    }
    for (const ids of Object.values(ERROR_TO_CARDS)) for (const id of ids) expect(GRAMMAR_CARDS.some((c) => c.id === id)).toBe(true);
  });
  it("내 기록의 오류로 카드 추천: 많이 난 오류 먼저, 같은 카드는 한 번", () => {
    const rec = recommendCards([
      { kind: "TypeError", count: 2, label: "TypeError 2번" },
      { kind: "NameError", count: 4, label: "NameError 4번" },
      { kind: "ValueError", count: 3, label: "ValueError 3번" },
      { kind: "MysteryError", count: 9, label: "MysteryError 9번" },
    ]);
    expect(rec.map((r) => r.card.id)).toEqual(["types", "input", "variable", "function"]);
    expect(rec[0].because).toEqual(["ValueError 3번", "TypeError 2번"]);
    expect(recommendCards([])).toEqual([]);
  });
});
