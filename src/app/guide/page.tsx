import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import Logo from "@/components/Logo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `선생님용 사용 안내 · ${SITE.name}`,
  description: "Line by Line을 수업에 쓰는 방법: 학생 등록, 문제 올리기, 수업 흐름, 채점, AI 기능 설정",
};

/**
 * 선생님용 사용 안내. 로그인하지 않아도 볼 수 있는 정적 페이지 (다른 선생님에게 소개할 때도 씀).
 * 화면 이름·버튼 이름을 바꾸면 여기도 함께 고친다.
 */
const SECTIONS = [
  ["idea", "이 사이트는 무엇인가요"],
  ["start", "1. 처음 준비"],
  ["problems", "2. 문제 올리기"],
  ["class", "3. 수업 흐름"],
  ["grading", "4. 채점"],
  ["process", "5. 과정 살펴보기"],
  ["ai", "6. AI 기능과 안전"],
  ["practice", "7. 연습 모드와 학생이 만든 문제"],
  ["faq", "자주 묻는 질문"],
] as const;

export default function GuidePage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-4 py-10">
      <div className="flex flex-col gap-2">
        <Link href="/" className="flex items-center gap-2 self-start font-black">
          <Logo className="h-7 w-7" />
          {SITE.name}
        </Link>
        <h1 className="text-3xl font-black">선생님용 사용 안내</h1>
        <p className="text-muted">처음 쓰시는 선생님이 수업 한 차시를 운영할 수 있도록 순서대로 정리했어요.</p>
        <nav aria-label="차례" className="mt-2 flex flex-wrap gap-1.5">
          {SECTIONS.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="rounded-full border border-line bg-white px-3 py-1 text-sm hover:border-brand hover:text-brand">
              {label}
            </a>
          ))}
        </nav>
      </div>

      <Section id="idea" title="이 사이트는 무엇인가요">
        <p>
          학생이 코드를 <b>어떻게 써 왔는지</b>(입력, 지우기, 붙여넣기, 실행 결과, 멈춘 시간, AI에게 물어본 순간)를 기록하고, 학생과 선생님이 그 과정을
          다시 보며 돌아보는 수업 도구예요. 결과보다 과정을, 감시보다 성찰을 중심에 둬요. 붙여넣기나 다른 창 이동으로 점수를 깎는 기능은 없어요.
        </p>
        <Flow />
      </Section>

      <Section id="start" title="1. 처음 준비">
        <Steps
          items={[
            <>
              <b>선생님 계정</b>은 관리자가 만들어요(관리자 페이지 → 교사 계정 추가). 처음 받은 임시 비밀번호로 로그인한 뒤, 오른쪽 위 <b>🔑 비밀번호</b>에서 나만 아는 것으로 바꿔 주세요.
            </>,
            <>
              <b>🏫 학생 등록 및 관리</b> → &ldquo;CSV로 학생 일괄 등록&rdquo;에서 <b>양식 파일을 내려받아</b> 학번, 이름, 학년, 반, 과목, 초기 비밀번호를 채워
              올려요. 미리보기에서 확인한 뒤 등록돼요. 이미 있는 학번은 건너뛰고 알려 줘요.
            </>,
            <>
              학생이 비밀번호를 잊으면 같은 화면에서 <b>비밀번호 초기화</b>를 눌러 새 비밀번호를 알려 주세요. 학생도 오른쪽 위 <b>🔑 비밀번호</b>에서 직접 바꿀 수 있어요.
            </>,
            <>
              <b>⚙️ 설정</b>에서 과목별 <b>AI 기능</b>, <b>채점 기준</b>, <b>연습 모드 범위</b>를 한 번 정해 두세요(정하지 않으면 기본값으로 동작해요).
            </>,
          ]}
        />
      </Section>

      <Section id="problems" title="2. 문제 올리기">
        <Steps
          items={[
            <>
              <b>📚 문제 등록 및 관리</b>에서 문제를 하나씩 쓰거나, CSV로 여러 개를 올리거나, <b>학습지 업로드(AI)</b>로 PDF·워드·사진 학습지에서 문제를 옮겨 (새로 만들 때는 그 칸의 <b>워드 학습지 양식</b>을 쓰면 가장 정확해요)
              적을 수 있어요. 학습지 파일은 저장하지 않아요.
            </>,
            <>
              문제 양식: 번호(예: 2-3), 제목, 난이도(별), 문제, 조건, 예시 입력·출력, 문제 목표, 도전 과제, 시작 코드.
            </>,
            <>
              ✔ 예시로 확인: 학생이 누르거나 제출할 때 자동으로, 학생 코드를 문제의 예시 입력으로 돌려 예시 출력과 같은지 알려 줘요(점수와 상관없음).
              결과는 작성 기록에 남아 재생 타임라인에 ✔로 보이고, 📊 반별 현황의 <b>연구용 지표 CSV</b>(익명 ID)에서 &lsquo;통과&rsquo;로 쓰여요.
            </>,
            <>
              수업 계획(선택): 차시와 차시 안 순서를 넣으면 성취기준([12정03-04] 자료형 등), 기본/심화, 앵커(차시의 마지막·가장 어려운 기준
              문제)가 미리 채워져요. 문제마다 고칠 수 있고, 목록에서 <b>차시순</b>으로 보거나 <b>성취기준별 보기</b>로 성취기준마다 문제 수·낸 학생
              수를 볼 수 있어요.
            </>,
            <>
              <b>공개 시각</b>을 정하면 그 시각부터 학생에게 보여요. 수업 시작 시각으로 미리 예약해 두면 편해요. 공개 전 문제는 학생에게 제목도 보이지
              않아요.
            </>,
          ]}
        />
      </Section>

      <Section id="class" title="3. 수업 흐름 (작성 → 재생 → 되돌아보기 → 성찰)">
        <Steps
          items={[
            <>
              <b>작성</b>: 학생은 📝 코드 제출에서 문제를 고르고 코드를 써서 실행해요. 막히면 <b>🤖 AI 도우미</b>에게 물어요. AI는 학생이 써 온
              과정(마지막으로 성공한 코드, 반복된 오류, 오래 멈춘 곳)을 보고 힌트를 주고, 정답 코드는 주지 않아요. 코드 설명을 쓰고 제출해요.
            </>,
            <>
              <b>재생</b>: 제출 뒤 ▶ 내 기록 다시 보기에서 자기 작성 과정을 타임라인으로 다시 봐요. 막힌 순간에 📌 메모를 남길 수 있어요.
            </>,
            <>
              <b>되돌아보기</b>: 재생기 아래 &ldquo;🤖 AI와 되돌아보기&rdquo;를 누르면 AI가 과정의 특정 순간을 짚어 질문 2~3개를 하고, 학생이 답을
              적어요. 답을 저장한 뒤 &ldquo;🤖 AI에게 내 답 보여 주기&rdquo;를 누르면 AI가 학생 답과 과정을 함께 보고 짧게 반응한 뒤 한 번 더
              물어요(질문마다 한 번, 하루 AI 사용 횟수에 함께 세요).
            </>,
            <>
              <b>성찰</b>: 수업 끝에 💭 오늘의 성찰(가장 어려웠던 문제, AI에게 질문한 내용, 오늘 배운 핵심 개념)을 써요. 학생은 🧭 나의 학습
              여정에서 날짜별 기록과 성장을 보고, 🏅 업적으로 칭찬을 받아요.
            </>,
          ]}
        />
        <Tip>
          처음 화면(🏠)에서 오늘 제출한 학생 수, 성찰 쓴 학생 수, 많이 푼 문제, 채점 대기를 한눈에 볼 수 있어요. 맨 위 <b>🟢 지금 수업 중</b>에는 문제를 연 지 5분 넘게 아무것도 쓰지 않은 학생(⏳ 시작 지연)과 막힘 알림이 2번 넘게 뜬 학생(🔁 막힘 반복)이 30초마다 새로 보여요(코드 내용은 보이지 않아요, 처음 한 번 Supabase에서 024 SQL 실행). 바로 가기 버튼으로 각 화면에 들어가요.
        </Tip>
      </Section>

      <Section id="grading" title="4. 채점">
        <Steps
          items={[
            <>
              <b>⚙️ 설정 → 채점 기준</b>(또는 채점 화면 위의 <b>✏️ 채점 기준 바로 고치기</b>)에서 과목마다 영역 이름·배점·설명을 정해요(기본: 기능 40 · 코드 설명 40 · 도전 20). 설명에 감점 규칙(예:
              &ldquo;조건 하나 빠질 때마다 -5&rdquo;)을 적어 두면 AI 채점 초안도 그대로 따라요.
            </>,
            <>
              <b>📝 채점</b>에서 과목·반·문제·이름으로 고르고, &ldquo;미채점만&rdquo;을 켜서 영역별 점수와 감점 이유를 써요. 바꾼 채점은 &ldquo;💾 바뀐 채점 모두
              저장&rdquo;으로 한꺼번에 저장해요. 점수가 0이면 오답 처리도 할 수 있어요.
            </>,
            <>
              <b>🤖 AI 채점 초안</b>은 채점 기준·코드·코드 설명·작성 과정을 보고 점수와 이유의 초안을 칸에 채워 줘요. 저장은 선생님이 확인한 뒤에만
              돼요. 작성 과정(붙여넣기 등)으로는 감점하지 않아요.
            </>,
            <>
              <b>📊 반별 현황</b>에서 반별 점수표와 작성 통계를 보고 CSV로 내려받을 수 있어요(익명 ID 옵션).
            </>,
            <>
              <b>📈 수업 분석</b>: 이름 없이 숫자만 모아 월별 변화(직접 작성 비율, 오류를 스스로 고쳐 다시 성공, 성찰 작성률, 제출당 작업 시간)와 새
              사이트 도입 전후를 보여 줘요. 보고서·연구 자료로 캡처하거나 CSV로 받으세요. 학년도 말 정리로 기록을 지운 해도 남겨 둔 통계로 계속 보여요.
            </>,
          ]}
        />
      </Section>

      <Section id="process" title="5. 과정 살펴보기">
        <Steps
          items={[
            <>
              <b>🧭 학생별 학습 여정</b>: 학생 한 명이 본 화면과 같은 학습 여정을 보고, 제출마다 &ldquo;과정 보기&rdquo;로 재생해요. 재생의 그 순간에
              💬 피드백을 남기면 학생도 자기 재생에서 봐요.
            </>,
            <>
              <b>💭 성찰 모아보기</b>: 날짜·과목·반별로 학생들의 오늘의 성찰을 모아 봐요.
            </>,
            <>
              재생 타임라인 표시: ▼ 붙여넣기, ◇ 다른 창으로 이동, ● 실행 성공, ✕ 실행 오류, ⏸ 1분 넘게 멈춤, ✂ 크게 지움, ? AI 도움 요청. 흑백 인쇄에서도 모양으로
              구분돼요. 이 표시는 <b>살펴볼 곳</b>이지 감점 근거가 아니에요.
            </>,
          ]}
        />
      </Section>

      <Section id="ai" title="6. AI 기능과 안전">
        <Steps
          items={[
            <>
              <b>⚙️ 설정 → 🤖 AI 기능</b>: 과목마다 AI 도우미·AI 되돌아보기를 켜고 끌 수 있어요. <b>수행평가 단원</b>은 단원 버튼을 눌러 그 단원만 AI
              도우미를 끄세요. 선생님 지침(예: &ldquo;f-string은 아직 안 배웠어요&rdquo;)도 AI에 함께 전해져요.
            </>,
            <>
              <b>🤖 학생 AI 대화 기록</b>: 학생의 AI 도우미 대화, 되돌아보기, 연습 문제를 모두 볼 수 있어요. 기간은 최근 7일·30일·6개월·<b>이번 학년도 전체</b>(3월 1일부터) 중에서 골라요. 기본은 <b>학생·문제별</b>로 묶어 한 줄씩 보여 주고(같은
              문제의 질문 → 되돌아보기가 흐름처럼), 줄을 누르면 펼쳐져요. 위의 종류 버튼(도우미·되돌아보기·연습 문제·🚩)으로 거르거나 🕒 시간순으로 볼 수도 있어요. 학생이 &ldquo;🚩 이상한 답 알리기&rdquo;를 누른 대화도
              여기 보여요. 부적절한 대화는 🚩로 표시해 두세요. AI 답 속의 파란 순간 버튼(⏪)을 누르면 그 대화가 나온 제출(연습 문제는 풀이
              기록)의 재생이 그 순간부터 열려서, AI가 무엇을 근거로 답했는지 바로 확인할 수 있어요.
            </>,
            <>
              AI에는 학생 이름·학번을 보내지 않아요. Anthropic API 이용 정책의 &lsquo;미성년자 대상 서비스 가이드라인&rsquo;에 따라 접근 제한, 콘텐츠 관리, 교사
              모니터링, AI 사용 고지를 적용해요. 학생은 AI를 처음 쓸 때 사용 안내를 읽고 확인해요.
              자세한 내용은{" "}
              <Link href="/privacy" className="font-bold text-brand underline">
                개인정보·AI 이용 안내
              </Link>
              에 있어요.
            </>,
            <>
              비용 관리: 학생마다 하루 AI 질문 50번, 연습 문제 만들기 7개. 처음 화면 <b>🤖 AI 사용량</b> 카드에서 오늘·이번 달 사용량과 예상 비용을 봐요.
            </>,
          ]}
        />
      </Section>

      <Section id="practice" title="7. 연습 모드와 학생이 만든 문제">
        <Steps
          items={[
            <>
              학생은 <b>🧪 연습 모드</b>에서 자기 작성 기록의 <b>막혔던 곳</b>(여러 번 난 오류, 오래 멈춘 문제)이나 개념을 골라 AI에게 연습 문제를 받아요.
              AI가 만든 참고 답안을 서버에서 실제로 돌려 맞는 문제만 줘요. 선생님은 ⚙️ 설정 → 연습 모드에서 쓸 수 있는 개념(문법 범위)을 정해요.
            </>,
            <>
              <b>직접 만든 문제</b>: 학생이 문제·예시·자기 답을 만들고, &ldquo;나만 풀기&rdquo; 또는 &ldquo;선생님 승인 후 반 친구와 풀기&rdquo;를 골라요.
              <b> ✏️ 학생이 만든 문제</b>에서 학생 답으로 예시를 확인하고, 답을 쓴 과정을 재생해 본 뒤 승인하거나 고쳐 달라고 해 주세요.
            </>,
            <>수업 활동 예: &ldquo;오늘 배운 개념으로 친구가 풀 문제 하나 만들기&rdquo; → 선생님 승인 → 다음 시간에 서로 풀기.</>,
            <>
              <b>📘 자습: 문법 노트</b>(학생 메뉴 맨 아래): 학생이 필요할 때 스스로 들어와 보는 기초 문법 카드 12장(출력, 변수, 자료형, 입력, 연산자,
              리스트, 조건문, for, while, 문자열, 함수, 오류 메시지 읽기)이에요. 예제를 바로 고쳐 실행해 볼 수 있고(기록·점수와 상관없음), 위쪽에 그
              학생의 작성 기록에서 자주 난 오류로 고른 카드를 추천해요. 카드 끝의 &ldquo;이 개념으로 연습 문제 풀기&rdquo;는 연습 모드로 이어져요.
            </>,
          ]}
        />
      </Section>

      <Section id="faq" title="자주 묻는 질문">
        <Faq q="학생이 쓰던 코드가 사라졌어요.">
          작성 중인 코드는 학생 브라우저에 저장돼요. 같은 컴퓨터·같은 브라우저로 들어오면 그대로 있어요. 다른 컴퓨터로 옮기면 보이지 않으니, 수업 끝에는
          제출하도록 안내해 주세요(연습 모드는 &ldquo;확인하기&rdquo;를 누를 때 서버에도 저장돼요).
        </Faq>
        <Faq q="붙여넣기를 많이 한 학생은 어떻게 하나요?">
          점수를 깎지 않아요. 재생으로 어떤 내용을 붙여넣었는지(AI 답에서 왔는지) 보고, 학생과 함께 이야기하는 데 쓰세요. 📊 반별 현황의 붙여넣기 비율은
          &ldquo;살펴볼 값&rdquo;이에요.
        </Faq>
        <Faq q="수업 밖 사람(심사위원·다른 선생님)에게 보여 주려면요?">
          관리자가 🛠 관리자 페이지의 <b>🧪 체험 페이지</b> 스위치로 보이게 하면(기본은 숨김), 첫 화면에 &ldquo;🧪 로그인 없이 체험해 보기&rdquo;(
          <code>/try</code>)가 생겨요. 그 주소를 안내하세요. 로그인 없이 코드 쓰기 → 재생하며 AI와 되돌아보기 → 성찰을
          체험하고, 예시 학생의 기록도 볼 수 있어요. 체험 내용은 저장하지 않아요. 진짜 AI는 <b>체험 코드</b>(Vercel 환경변수{" "}
          <code>TRY_ACCESS_CODE</code>)를 넣어야 쓸 수 있고, 사이트 전체 하루 횟수(<code>TRY_AI_DAILY_LIMIT</code>, 기본 30번) 안에서만 돼요. 체험 코드는
          학생에게 알려 주지 마세요. 한 번 넣으면 그 브라우저에서 8시간(또는 브라우저를 닫을 때까지) 쓸 수 있고, 코드를 바꿔 다시 배포하면 예전 코드로 연
          브라우저도 바로 막혀요. 급하게 막아야 하면 관리자 페이지 🧪 체험 페이지의 <b>🤖 체험 AI</b> 스위치를 끄세요(다시 배포할 필요 없음).
        </Faq>
        <Faq q="예전 수업 사이트의 기록도 볼 수 있나요?">
          네. 예전 사이트는 운영을 마쳤지만(2026년 11월) 같은 데이터베이스를 쓰므로, 예전 사이트에서 낸 제출도 여기서 그대로 보이고 재생할 수 있어요.
        </Faq>
        <Faq q="사이트가 잠들지는 않나요?">
          접속이 없어도 바로 열리도록 만들었고, 하루 한 번 데이터베이스 연결을 확인해요. 처음 화면의 &ldquo;DB 연결&rdquo; 카드에서 마지막 확인 시각을 볼
          수 있어요. 파이썬은 처음 실행할 때만 몇 초 걸려요.
        </Faq>
        <Faq q="학생 한 명을 지우고 싶어요 (전학, 잘못 만든 계정)">
          🏫 학생 등록 및 관리에서 그 학생의 &ldquo;삭제 요청&rdquo;을 누르고 이유를 적어 관리자에게 보내세요. 관리자가 그 학생의 백업을 받은 뒤 계정과 모든 기록을
          지워요. 필요하면 백업으로 되돌릴 수 있어요. 지우는 것은 관리자만 할 수 있어요.
        </Faq>
        <Faq q="정보는 언제까지 보관하나요?">
          학생 기록(계정, 제출·점수·피드백, AI 대화, 성찰, 메모, 연습 문제, 학생이 만든 문제)은 그 학년도가 끝나는 다음 해 2월 말까지 보관하고 모두
          지워요. 3월에 관리자 페이지의 &ldquo;학년도 말 정리&rdquo;에서 전체 백업(ZIP, 표마다 CSV)을 받고 이름 없는 통계를 남긴 뒤 지워요. 백업 ZIP으로
          되돌릴 수 있어요. 학생은 그 전에 💭 오늘의 성찰에서 &ldquo;내 성찰 모두 내려받기&rdquo;로 자기 성찰을 받아 둘 수 있어요.
        </Faq>
      </Section>

      <p className="text-center text-sm">
        <Link href="/" className="font-bold text-brand hover:underline">
          ← 처음 화면으로
        </Link>
      </p>
    </main>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="flex scroll-mt-6 flex-col gap-3 rounded-xl border border-line bg-white p-5 leading-7">
      <h2 className="text-lg font-bold">{title}</h2>
      {children}
    </section>
  );
}

function Steps({ items }: { items: ReactNode[] }) {
  return (
    <ol className="flex flex-col gap-2">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-soft text-sm font-bold text-brand">{i + 1}</span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

function Tip({ children }: { children: ReactNode }) {
  return <p className="rounded-lg bg-amber-50 px-4 py-2 text-sm text-amber-900">💡 {children}</p>;
}

function Faq({ q, children }: { q: string; children: ReactNode }) {
  return (
    <details className="rounded-lg border border-line px-4 py-2">
      <summary className="cursor-pointer font-bold">{q}</summary>
      <p className="mt-1 text-sm leading-6 text-muted">{children}</p>
    </details>
  );
}

/** 수업 모형: 작성 → 재생 → 되돌아보기 → 성찰 */
function Flow() {
  const steps = [
    ["✍️", "작성", "기록 편집기에서 코드 쓰기, 과정 기반 AI 도우미"],
    ["▶", "재생", "내 작성 과정을 타임라인으로 다시 보기"],
    ["🤖", "되돌아보기", "AI가 과정의 순간을 짚어 질문"],
    ["💭", "성찰", "오늘의 성찰, 학습 여정, 연습 모드"],
  ];
  return (
    <ol className="grid gap-2 sm:grid-cols-4">
      {steps.map(([icon, name, desc], i) => (
        <li key={name} className="rounded-lg bg-page px-3 py-2 text-sm">
          <p className="font-bold">
            {icon} {i + 1}. {name}
          </p>
          <p className="text-muted">{desc}</p>
        </li>
      ))}
    </ol>
  );
}
