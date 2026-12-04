import { toCsv } from "@/lib/classStats";
import { loadCodeRows } from "@/lib/classStatsStore";
import { codeCsvRows, codeFiles, codeSheets } from "@/lib/codeExport";
import { xlsxEntries } from "@/lib/xlsx";
import { LOAD_TEST_PREFIX } from "@/lib/loadTest";
import { SUBJECTS } from "@/lib/problems";
import { researchId } from "@/lib/researchStore";
import { getSession } from "@/lib/session";
import { zipStream } from "@/lib/zip";

export const maxDuration = 120;

/**
 * 학생 코드·설명 내려받기 (교사만). 코드와 설명은 학생이 쓴 그대로.
 * ?subject&year&cls(반, 빈칸이면 전체)&problem(빈칸이면 전체)&all=1(다시 낸 것까지 모두)&anon=1(학번·이름 대신 연구용 익명 ID)
 * &format=zip: 문제 폴더마다 학생별 .py(코드)와 _설명.txt / format=csv: 한 줄에 학생·문제 하나
 * / format=xlsx: 엑셀, 맨 앞 "목록" 시트 + 학생마다 시트 하나
 */
export async function GET(request: Request) {
  const session = await getSession();
  if (!session || session.role !== "teacher") return new Response("교사 계정으로 다시 로그인하세요.", { status: 401 });
  const q = new URL(request.url).searchParams;
  const subject = q.get("subject") ?? "";
  const year = Number(q.get("year"));
  const cls = q.get("cls") ?? "";
  const problem = q.get("problem") ?? "";
  const all = q.get("all") === "1";
  const anonOn = q.get("anon") === "1";
  const format = q.get("format") === "csv" ? "csv" : q.get("format") === "xlsx" ? "xlsx" : "zip";
  if (!(subject in SUBJECTS) || !Number.isInteger(year)) return new Response("과목·연도를 고르세요.", { status: 400 });

  try {
    const rows = (await loadCodeRows(subject, year)).filter(
      (r) => !r.key.startsWith(LOAD_TEST_PREFIX) && (!cls || r.cls === cls) && (!problem || r.problem === problem),
    );
    if (!rows.length) return new Response("고른 조건에 맞는 제출이 없어요.", { status: 404 });
    const ids = new Map<string, string>();
    const anon = anonOn
      ? (key: string) => {
          if (!ids.has(key)) ids.set(key, researchId(key));
          return ids.get(key)!;
        }
      : undefined;
    const label = `학생코드_${year}_${subject}_${cls ? `${cls}반` : "전체"}${problem ? `_${problem}` : ""}${all ? "_모든제출" : ""}${anonOn ? "_익명" : ""}`;
    const ascii = `line-by-line-code-${year}${anonOn ? "-anon" : ""}`;
    if (format === "csv") {
      const csv = toCsv(codeCsvRows(rows, { all, anon, classOf: (r) => (r as typeof rows[number]).cls }));
      return new Response(csv, {
        headers: {
          "content-type": "text/csv; charset=utf-8",
          "content-disposition": `attachment; filename="${ascii}.csv"; filename*=UTF-8''${encodeURIComponent(label)}.csv`,
          "cache-control": "no-store",
        },
      });
    }
    if (format === "xlsx") {
      const sheets = codeSheets(rows, { all, anon, classOf: (r) => (r as (typeof rows)[number]).cls });
      return new Response(zipStream(xlsxEntries(sheets)), {
        headers: {
          "content-type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          "content-disposition": `attachment; filename="${ascii}.xlsx"; filename*=UTF-8''${encodeURIComponent(label)}.xlsx`,
          "cache-control": "no-store",
        },
      });
    }
    const enc = new TextEncoder();
    const files = codeFiles(rows, { all, anon });
    const body = zipStream(files.map((f) => ({ name: f.name, data: [enc.encode(f.text)] })));
    return new Response(body, {
      headers: {
        "content-type": "application/zip",
        "content-disposition": `attachment; filename="${ascii}.zip"; filename*=UTF-8''${encodeURIComponent(label)}.zip`,
        "cache-control": "no-store",
      },
    });
  } catch (err) {
    console.error("코드 내려받기 오류:", err);
    return new Response("내려받지 못했어요. 잠시 후 다시 시도하세요.", { status: 500 });
  }
}
