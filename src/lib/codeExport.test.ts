import { describe, expect, it } from "vitest";
import { codeFiles, kstStamp, safeName, type CodeRow } from "./codeExport";

const row = (o: Partial<CodeRow>): CodeRow => ({
  id: 1, key: "20301", studentId: "20301", name: "홍길동", problem: "1-1", submittedAt: "2026-11-03T00:05:00Z", code: "print(1)\n", description: "설명", ...o,
});

describe("코드·설명 내려받기", () => {
  it("학생·문제마다 최근 제출 하나, 코드와 설명은 그대로", () => {
    const files = codeFiles(
      [
        row({ id: 1, code: "옛 코드" }),
        row({ id: 2, submittedAt: "2026-11-04T00:00:00Z", code: "x = 1\n\tprint( x )  \n", description: "  여러 줄\n설명  " }),
        row({ id: 3, key: "이름:김영희", studentId: "", name: "김영희", problem: "1-2" }),
      ],
      { all: false },
    );
    expect(files).toEqual([
      { name: "1-1/20301_홍길동.py", text: "x = 1\n\tprint( x )  \n" },
      { name: "1-1/20301_홍길동_설명.txt", text: "  여러 줄\n설명  " },
      { name: "1-2/김영희.py", text: "print(1)\n" },
      { name: "1-2/김영희_설명.txt", text: "설명" },
    ]);
  });
  it("모든 제출은 제출 시각(한국 시간)을 붙이고, 익명이면 학번·이름 대신 익명 ID", () => {
    const files = codeFiles([row({ id: 1 }), row({ id: 2, submittedAt: "2026-11-04T01:30:00Z" })], { all: true, anon: () => "R1234ABCD" });
    expect(files.map((f) => f.name)).toEqual([
      "1-1/R1234ABCD_2026-11-03_0905.py",
      "1-1/R1234ABCD_2026-11-03_0905_설명.txt",
      "1-1/R1234ABCD_2026-11-04_1030.py",
      "1-1/R1234ABCD_2026-11-04_1030_설명.txt",
    ]);
    expect(JSON.stringify(files)).not.toMatch(/홍길동|20301/);
  });
  it("파일 이름에 못 쓰는 글자는 바꾼다", () => {
    expect(safeName('a/b:c*?"<>|')).toBe("a_b_c______");
    expect(kstStamp("2026-12-31T15:00:00Z")).toBe("2027-01-01_0000");
  });
});
