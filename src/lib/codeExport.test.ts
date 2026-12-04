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

describe("엑셀: 학생마다 시트", async () => {
  const { codeSheets } = await import("./codeExport");
  const { sheetNames, xlsxEntries } = await import("./xlsx");
  it("목록 시트 + 학생마다 시트, 코드·설명 그대로", () => {
    const sheets = codeSheets(
      [row({ id: 1, problem: "1-2" }), row({ id: 2, problem: "1-1", code: "=1+1\n" }), row({ id: 3, key: "20302", studentId: "20302", name: "김영희" })],
      { all: false, classOf: () => "2-3" },
    );
    expect(sheets.map((s) => s.name)).toEqual(["목록", "20301 홍길동", "20302 김영희"]);
    expect(sheets[0].rows[1]).toEqual(["20301 홍길동", "2-3", 2, "1-1, 1-2"]);
    expect(sheets[1].rows.slice(1).map((r) => [r[0], r[2], r[3]])).toEqual([
      ["1-1", "=1+1\n", "설명"],
      ["1-2", "print(1)\n", "설명"],
    ]);
  });
  it("시트 이름 규칙과 XML", () => {
    expect(sheetNames(["a/b", "목록", "목록", "x".repeat(40)])).toEqual(["a_b", "목록", "목록(2)", "x".repeat(31)]);
    const entries = xlsxEntries([{ name: "시트", rows: [["코드"], ["<a> & \"b\"\u0001"]] }]);
    const sheet = new TextDecoder().decode([...(entries.find((e) => e.name === "xl/worksheets/sheet1.xml")!.data as Uint8Array[])][0]);
    expect(sheet).toContain("&lt;a&gt; &amp; &quot;b&quot;</t>");
    expect(sheet).toContain('t="inlineStr"'); // 수식으로 실행되지 않음
  });
});
