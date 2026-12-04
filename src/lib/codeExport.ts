/**
 * 학생 코드·설명 내려받기 (zip): 학생이 쓴 코드와 코드 설명을 한 글자도 바꾸지 않고 파일로.
 * 문제마다 폴더, 학생마다 "학번_이름.py"(코드)와 "학번_이름_설명.txt"(설명).
 * 익명이면 파일 이름에 학번·이름 대신 연구용 익명 ID(R…)를 쓴다 (연구용 지표 CSV와 같은 ID).
 * 순수 함수만 — 단위 테스트: codeExport.test.ts
 */

export type CodeRow = {
  id: number;
  /** 학생을 가리키는 값 (아이디, 모르면 "이름:홍길동") */
  key: string;
  studentId: string;
  name: string;
  problem: string;
  submittedAt: string;
  code: string;
  description: string;
};

/** 파일 이름에 쓸 수 없는 글자 빼기 (윈도·맥 공통) */
export const safeName = (s: string) =>
  s
    .replace(/[\\/:*?"<>|\u0000-\u001f]/g, "_")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 60) || "이름없음";

/** "2026-11-03T00:05:00Z" → "2026-11-03_0905" (한국 시간) */
export function kstStamp(iso: string): string {
  const d = new Date(new Date(iso).getTime() + 9 * 3_600_000).toISOString();
  return `${d.slice(0, 10)}_${d.slice(11, 13)}${d.slice(14, 16)}`;
}

/**
 * zip에 넣을 파일들.
 * all=false면 학생·문제마다 가장 최근 제출 하나, true면 모든 제출(파일 이름에 제출 시각을 붙임).
 * anon: 학생 → 익명 ID (주면 학번·이름 대신 씀)
 */
export function codeFiles(rows: CodeRow[], opts: { all: boolean; anon?: (key: string) => string }): { name: string; text: string }[] {
  const sorted = [...rows].sort((a, b) => a.submittedAt.localeCompare(b.submittedAt) || a.id - b.id);
  const picked = opts.all
    ? sorted
    : [...new Map(sorted.map((r) => [`${r.key}\u0000${r.problem}`, r])).values()];
  const who = (r: CodeRow) =>
    opts.anon ? opts.anon(r.key) : safeName(r.studentId && r.studentId !== r.name ? `${r.studentId}_${r.name}` : r.name);
  const used = new Set<string>();
  const files: { name: string; text: string }[] = [];
  for (const r of picked.sort((a, b) => a.problem.localeCompare(b.problem, "ko", { numeric: true }) || who(a).localeCompare(who(b), "ko", { numeric: true }) || a.submittedAt.localeCompare(b.submittedAt))) {
    let base = `${safeName(r.problem)}/${who(r)}${opts.all ? `_${kstStamp(r.submittedAt)}` : ""}`;
    // 같은 이름이 또 있으면 (같은 분에 두 번 낸 경우 등) 제출 번호를 붙인다
    if (used.has(base)) base = `${base}_${r.id}`;
    used.add(base);
    files.push({ name: `${base}.py`, text: r.code });
    files.push({ name: `${base}_설명.txt`, text: r.description });
  }
  return files;
}

/** CSV 한 줄씩 (학생·문제마다 최근 제출, all이면 모든 제출). 코드·설명은 원문 그대로 (엑셀 수식 막기만 toCsv가 함) */
export function codeCsvRows(rows: CodeRow[], opts: { all: boolean; anon?: (key: string) => string; classOf: (r: CodeRow) => string }) {
  const sorted = [...rows].sort((a, b) => a.submittedAt.localeCompare(b.submittedAt) || a.id - b.id);
  const picked = opts.all ? sorted : [...new Map(sorted.map((r) => [`${r.key}\u0000${r.problem}`, r])).values()];
  const kst = (iso: string) => kstStamp(iso).replace("_", " ").replace(/(\d{2})(\d{2})$/, "$1:$2");
  return picked
    .map((r) => ({
      ...(opts.anon ? { 익명ID: opts.anon(r.key) } : { "학번(아이디)": r.studentId, 이름: r.name }),
      반: opts.classOf(r),
      문제: r.problem,
      제출시각: kst(r.submittedAt),
      코드: r.code,
      "코드 설명": r.description,
    }))
    .sort((a, b) => a.문제.localeCompare(b.문제, "ko", { numeric: true }) || String(Object.values(a)[0]).localeCompare(String(Object.values(b)[0]), "ko", { numeric: true }) || a.제출시각.localeCompare(b.제출시각));
}

/**
 * 엑셀(.xlsx) 시트들: 맨 앞 "목록"(학생마다 낸 문제 수), 그다음 학생마다 시트 하나
 * (한 줄에 문제 하나: 문제 / 제출 시각 / 코드 / 코드 설명). 코드·설명은 원문 그대로.
 */
export function codeSheets(
  rows: CodeRow[],
  opts: { all: boolean; anon?: (key: string) => string; classOf: (r: CodeRow) => string },
): import("./xlsx").Sheet[] {
  const sorted = [...rows].sort((a, b) => a.submittedAt.localeCompare(b.submittedAt) || a.id - b.id);
  const picked = opts.all ? sorted : [...new Map(sorted.map((r) => [`${r.key}\u0000${r.problem}`, r])).values()];
  const label = (r: CodeRow) =>
    opts.anon ? opts.anon(r.key) : r.studentId && r.studentId !== r.name ? `${r.studentId} ${r.name}` : r.name;
  const byStudent = new Map<string, CodeRow[]>();
  for (const r of picked) byStudent.set(r.key, [...(byStudent.get(r.key) ?? []), r]);
  const students = [...byStudent.values()].sort(
    (a, b) => opts.classOf(a[0]).localeCompare(opts.classOf(b[0]), "ko", { numeric: true }) || label(a[0]).localeCompare(label(b[0]), "ko", { numeric: true }),
  );
  const kst = (iso: string) => kstStamp(iso).replace("_", " ").replace(/(\d{2})(\d{2})$/, "$1:$2");
  const byProblem = (a: CodeRow, b: CodeRow) => a.problem.localeCompare(b.problem, "ko", { numeric: true }) || a.submittedAt.localeCompare(b.submittedAt);
  return [
    {
      name: "목록",
      widths: [22, 8, 12, 50],
      rows: [
        [opts.anon ? "익명ID" : "학생", "반", "낸 제출 수", "문제"],
        ...students.map((list) => [label(list[0]), opts.classOf(list[0]), list.length, [...new Set(list.map((r) => r.problem))].sort((a, b) => a.localeCompare(b, "ko", { numeric: true })).join(", ")]),
      ],
    },
    ...students.map((list) => ({
      name: label(list[0]),
      widths: [8, 17, 70, 45],
      rows: [["문제", "제출 시각", "코드", "코드 설명"], ...[...list].sort(byProblem).map((r) => [r.problem, kst(r.submittedAt), r.code, r.description])],
    })),
  ];
}
