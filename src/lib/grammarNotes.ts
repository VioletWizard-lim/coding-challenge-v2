/**
 * 📘 자습: 문법 노트 — 학생이 필요할 때 스스로 들어가 보는 기초 파이썬 문법 카드.
 * 수업 제출·점수와 상관없다(예제 실행은 기록하지 않음). 카드 내용은 여기 한 곳에서 고친다.
 *
 * 과정 기록과 잇기: 학생의 작성 기록에서 자주 난 오류(process-summary.ts stuckPoints)를 ERROR_TO_CARDS로
 * 카드에 연결해 "내 기록에서 자주 막힌 개념"으로 추천한다. 카드 끝의 연습 단추는 연습 모드 개념(practice.ts DEFAULT_CONCEPTS)으로 잇는다.
 * 순수 데이터·함수 — 단위 테스트: grammarNotes.test.ts
 */

export type GrammarExample = { title: string; code: string; note?: string };
export type GrammarError = { message: string; meaning: string; fix: string };

export type GrammarCard = {
  id: string;
  no: number;
  title: string;
  /** 목록에 보이는 한 줄 */
  summary: string;
  /** 수업 계획의 차시·성취기준 (표시용) */
  lesson: string;
  /** 핵심 설명 (문단마다 한 줄) */
  points: string[];
  examples: GrammarExample[];
  errors: GrammarError[];
  /** 연습 모드 개념 이름 (없으면 연습 단추 없음) */
  practiceConcept?: string;
};

export const GRAMMAR_CARDS: GrammarCard[] = [
  {
    id: "print",
    no: 1,
    title: "출력과 문자열 (print)",
    summary: "화면에 글과 값을 보여 주기",
    lesson: "2차시 · [12정03-04]",
    points: [
      "print()는 괄호 안의 값을 화면에 보여 줘요. 글자(문자열)는 따옴표 \" \" 또는 ' '로 감싸요.",
      "쉼표로 여러 값을 이으면 사이에 띄어쓰기가 하나 들어가요. sep=으로 사이 글자를, end=로 끝 글자를 바꿀 수 있어요.",
      "f-문자열(f\"...{변수}...\")을 쓰면 글 속에 값을 바로 넣을 수 있어요.",
    ],
    examples: [
      { title: "기본 출력", code: 'print("안녕하세요")\nprint("나이:", 17)\nprint("사과", "배", "귤", sep=" / ")' },
      { title: "f-문자열", code: 'name = "길동"\nscore = 95\nprint(f"{name}의 점수는 {score}점입니다.")' },
      { title: "줄 바꾸지 않기", code: 'print("하나", end=" ")\nprint("둘")', note: "end=\" \"를 주면 줄을 바꾸지 않고 이어서 출력해요." },
    ],
    errors: [
      { message: "SyntaxError: unterminated string literal", meaning: "따옴표를 열고 닫지 않았어요.", fix: "글자 앞뒤의 따옴표 짝을 맞춰요. \"는 \"로, '는 '로 닫아요." },
      { message: "SyntaxError: '(' was never closed", meaning: "괄호를 열고 닫지 않았어요.", fix: "print( 의 괄호를 줄 끝에서 ) 로 닫았는지 봐요." },
    ],
    practiceConcept: "출력과 문자열(print)",
  },
  {
    id: "variable",
    no: 2,
    title: "변수",
    summary: "값에 이름을 붙여 저장하기",
    lesson: "2차시 · [12정03-04]",
    points: [
      "변수 = 값 으로 값을 저장해요. = 는 '같다'가 아니라 '오른쪽 값을 왼쪽 이름에 넣는다'는 뜻이에요.",
      "변수 이름은 글자나 _로 시작하고, 띄어쓰기와 대부분의 기호는 쓸 수 없어요. 대문자와 소문자는 다른 이름이에요(score ≠ Score).",
      "변수는 만든 뒤에 써야 해요. 같은 이름에 다시 넣으면 앞의 값은 사라져요.",
    ],
    examples: [
      { title: "넣고 바꾸기", code: "count = 3\nprint(count)\ncount = count + 1\nprint(count)", note: "count = count + 1 은 '지금 값에 1을 더해 다시 넣기'예요." },
      { title: "두 값 바꾸기", code: "a = 1\nb = 2\na, b = b, a\nprint(a, b)" },
    ],
    errors: [
      { message: "NameError: name 'socre' is not defined", meaning: "그런 이름의 변수(또는 함수)가 아직 없어요.", fix: "철자(socre ↔ score), 대소문자를 확인하고, 그 변수를 쓰기 전에 만들었는지 봐요." },
    ],
    practiceConcept: "변수와 입력(input)",
  },
  {
    id: "types",
    no: 3,
    title: "자료형과 바꾸기 (int · float · str)",
    summary: "정수·실수·문자열, 서로 바꾸기",
    lesson: "2차시 · [12정03-04]",
    points: [
      "자주 쓰는 자료형: 정수 int(3), 실수 float(3.5), 문자열 str(\"3\"), 참거짓 bool(True/False). type(값)으로 확인할 수 있어요.",
      "\"3\"과 3은 달라요. 문자열끼리 +는 이어 붙이기, 숫자끼리 +는 더하기예요. 문자열과 숫자는 바로 더할 수 없어요.",
      "int(), float(), str()로 바꿔요. int(\"12\")는 12, str(12)는 \"12\"가 돼요.",
    ],
    examples: [
      { title: "자료형 확인", code: 'print(type(3), type(3.5), type("3"), type(True))' },
      { title: "더하기의 차이", code: 'print("3" + "4")\nprint(3 + 4)\nprint(int("3") + int("4"))' },
      { title: "숫자를 글 속에", code: 'age = 17\nprint("나는 " + str(age) + "살")' },
    ],
    errors: [
      { message: "TypeError: can only concatenate str (not \"int\") to str", meaning: "문자열과 숫자를 + 로 이으려고 했어요.", fix: "숫자를 str()로 바꾸거나, print에서 쉼표나 f-문자열을 써요." },
      { message: "ValueError: invalid literal for int() with base 10: '3.5'", meaning: "int()에 정수가 아닌 글자를 넣었어요.", fix: "소수는 float()로 바꾸고, 입력값에 숫자가 아닌 글자가 섞였는지 봐요." },
    ],
    practiceConcept: "자료형 바꾸기(int, float, str)",
  },
  {
    id: "input",
    no: 4,
    title: "입력 (input)",
    summary: "사용자에게 값을 받기",
    lesson: "3차시 · [12정03-05]",
    points: [
      "input(\"안내 글\")은 사용자가 입력한 값을 돌려줘요. 돌려받는 값은 항상 문자열이에요.",
      "숫자로 계산하려면 int(input()) 처럼 바꿔요.",
      "한 줄에 여러 값을 받을 때는 input().split()으로 나눠요. map(int, ...)로 한꺼번에 정수로 바꿀 수 있어요.",
    ],
    examples: [
      { title: "이름과 나이 받기", code: 'name = input("이름: ")\nage = int(input("나이: "))\nprint(f"{name}, 내년에는 {age + 1}살")', note: "실행하면 입력 창이 떠요." },
      { title: "한 줄에 두 수", code: 'a, b = map(int, input("두 수를 띄어 쓰세요: ").split())\nprint(a + b)' },
    ],
    errors: [
      { message: "TypeError: unsupported operand type(s) for +: 'int' and 'str'", meaning: "input()으로 받은 문자열을 숫자처럼 계산했어요.", fix: "int(input()) 처럼 숫자로 바꿨는지 봐요." },
      { message: "EOFError: EOF when reading a line", meaning: "입력이 더 없는데 input()을 또 불렀어요(예시로 확인할 때).", fix: "문제의 예시 입력 개수와 input() 개수가 같은지 봐요." },
    ],
    practiceConcept: "변수와 입력(input)",
  },
  {
    id: "operators",
    no: 5,
    title: "연산자 (산술 · 비교 · 논리)",
    summary: "계산하고 비교하기",
    lesson: "2~3차시",
    points: [
      "산술: + - * / (나누기, 결과는 실수), // (몫), % (나머지), ** (거듭제곱).",
      "비교: == (같다), != (다르다), < > <= >= — 결과는 True 또는 False예요. = 하나는 넣기, == 두 개는 비교예요.",
      "논리: and (둘 다), or (하나라도), not (반대).",
    ],
    examples: [
      { title: "몫과 나머지", code: "print(17 / 5)\nprint(17 // 5)\nprint(17 % 5)\nprint(2 ** 10)" },
      { title: "짝수 확인", code: "n = 14\nprint(n % 2 == 0)" },
      { title: "범위 확인", code: "score = 85\nprint(80 <= score and score < 90)" },
    ],
    errors: [
      { message: "ZeroDivisionError: division by zero", meaning: "0으로 나눴어요.", fix: "나누는 값이 0이 될 수 있는지 보고, if로 먼저 확인해요." },
    ],
    practiceConcept: "연산자(산술·비교·논리)",
  },
  {
    id: "list",
    no: 6,
    title: "리스트",
    summary: "여러 값을 한 이름에 순서대로",
    lesson: "4차시 · [12정03-06]",
    points: [
      "[값, 값, ...]으로 만들어요. 순서(인덱스)는 0부터 시작하고, 맨 뒤는 -1이에요.",
      "append(값)으로 뒤에 더하고, len(리스트)로 개수를 알아요. 리스트[번호] = 값 으로 바꿀 수 있어요.",
      "리스트 안에 리스트를 넣으면 2차원(표)이 돼요. 표[행][열]로 꺼내요.",
    ],
    examples: [
      { title: "만들고 꺼내기", code: 'fruits = ["사과", "배", "귤"]\nprint(fruits[0], fruits[-1])\nfruits.append("감")\nprint(fruits, len(fruits))' },
      { title: "합과 평균", code: "scores = [80, 95, 70]\nprint(sum(scores), sum(scores) / len(scores))" },
      { title: "2차원 리스트", code: "table = [[1, 2, 3], [4, 5, 6]]\nprint(table[1][2])\nfor row in table:\n    print(row)" },
    ],
    errors: [
      { message: "IndexError: list index out of range", meaning: "리스트에 없는 번호를 꺼냈어요.", fix: "번호는 0부터 len-1까지예요. 반복문의 범위가 하나 넘치지 않는지 봐요." },
    ],
    practiceConcept: "리스트",
  },
  {
    id: "if",
    no: 7,
    title: "조건문 (if · elif · else)",
    summary: "조건에 따라 다르게 하기",
    lesson: "5차시 · [12정03-07]",
    points: [
      "if 조건: 뒤에 콜론(:)을 쓰고, 조건이 참일 때 할 일은 한 단계 들여써요(띄어쓰기 4칸).",
      "elif는 '아니면 이 조건', else는 '모두 아니면'이에요. 위에서부터 처음 참인 곳 하나만 실행돼요.",
      "조건에는 비교(==, < 등)와 and/or/not을 써요.",
    ],
    examples: [
      { title: "학점 나누기", code: 'score = 83\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelse:\n    print("C")' },
      { title: "짝수·홀수", code: 'n = int(input("수: "))\nif n % 2 == 0:\n    print("짝수")\nelse:\n    print("홀수")' },
    ],
    errors: [
      { message: "SyntaxError: expected ':'", meaning: "if·elif·else 줄 끝에 콜론이 없어요.", fix: "if 조건 끝에 : 를 붙여요." },
      { message: "IndentationError: expected an indented block after 'if' statement", meaning: "if 아래 줄을 들여쓰지 않았어요.", fix: "if 아래에서 할 일을 띄어쓰기 4칸 들여써요." },
    ],
    practiceConcept: "조건문(if·elif·else)",
  },
  {
    id: "for",
    no: 8,
    title: "반복문 for와 range",
    summary: "정해진 횟수만큼, 리스트 하나씩",
    lesson: "6차시 · [12정03-07]",
    points: [
      "for 변수 in range(n): 은 0부터 n-1까지 n번 반복해요. range(시작, 끝, 간격)도 쓸 수 있어요(끝은 들어가지 않아요).",
      "for 변수 in 리스트: 는 리스트의 값을 하나씩 꺼내 반복해요.",
      "반복할 줄은 들여써요. 반복이 끝난 뒤의 줄은 들여쓰기를 빼요.",
    ],
    examples: [
      { title: "1부터 5까지", code: "for i in range(1, 6):\n    print(i)" },
      { title: "합 구하기", code: "total = 0\nfor i in range(1, 11):\n    total = total + i\nprint(total)", note: "print가 들여쓰기 밖에 있어서 반복이 끝난 뒤 한 번만 출력돼요." },
      { title: "리스트 돌기", code: 'for name in ["길동", "영희"]:\n    print(name + " 안녕")' },
    ],
    errors: [
      { message: "IndentationError: unexpected indent", meaning: "들여쓸 필요가 없는 줄을 들여썼어요.", fix: "반복 밖의 줄은 들여쓰기를 빼요. 띄어쓰기와 탭을 섞지 않아요." },
    ],
    practiceConcept: "반복문 for(range)",
  },
  {
    id: "while",
    no: 9,
    title: "반복문 while과 break",
    summary: "조건이 참인 동안 반복하기",
    lesson: "6차시 · [12정03-07]",
    points: [
      "while 조건: 은 조건이 참인 동안 계속 반복해요. 반복 안에서 조건이 언젠가 거짓이 되게 값을 바꿔야 해요.",
      "break는 반복을 바로 끝내요. continue는 이번 차례만 건너뛰어요.",
      "조건이 계속 참이면 끝나지 않는 반복이 돼요. 이 사이트는 5초가 넘으면 실행을 멈춰요.",
    ],
    examples: [
      { title: "카운트다운", code: "n = 3\nwhile n > 0:\n    print(n)\n    n = n - 1\nprint(\"발사!\")" },
      { title: "0을 넣으면 끝", code: 'total = 0\nwhile True:\n    x = int(input("수 (0이면 끝): "))\n    if x == 0:\n        break\n    total = total + x\nprint("합:", total)' },
    ],
    errors: [
      { message: "⏱ 실행이 5초를 넘어서 멈췄어요", meaning: "반복이 끝나지 않았어요.", fix: "반복 안에서 조건에 쓰는 변수가 바뀌는지, break에 닿는지 봐요." },
    ],
    practiceConcept: "반복문 while",
  },
  {
    id: "string",
    no: 10,
    title: "문자열 다루기 (인덱싱 · 슬라이싱)",
    summary: "글자 꺼내기, 자르기, 바꾸기",
    lesson: "확장",
    points: [
      "문자열도 리스트처럼 번호로 글자를 꺼내요: s[0], s[-1]. len(s)는 글자 수예요.",
      "s[시작:끝]으로 잘라요(끝 글자는 들어가지 않아요). s[::-1]은 거꾸로예요.",
      "자주 쓰는 기능: upper(), lower(), replace(a, b), split(), strip(). 문자열은 고칠 수 없어서, 바꾼 결과를 다시 넣어야 해요.",
    ],
    examples: [
      { title: "꺼내기와 자르기", code: 's = "python"\nprint(s[0], s[-1], len(s))\nprint(s[0:3], s[::-1])' },
      { title: "바꾸고 나누기", code: 'text = "  사과,배,귤  "\nitems = text.strip().split(",")\nprint(items)\nprint("hello".upper().replace("L", "_"))' },
    ],
    errors: [
      { message: "IndexError: string index out of range", meaning: "글자 수보다 큰 번호를 꺼냈어요.", fix: "번호는 0부터 len(s)-1까지예요." },
      { message: "AttributeError: 'int' object has no attribute 'upper'", meaning: "숫자에 문자열 기능을 썼어요.", fix: "값이 문자열인지 type()으로 확인하고, 필요하면 str()로 바꿔요." },
    ],
    practiceConcept: "문자열 다루기(인덱싱·슬라이싱)",
  },
  {
    id: "function",
    no: 11,
    title: "함수 (def · return)",
    summary: "문제를 작은 덩어리로 나누기",
    lesson: "8차시 · [12정03-01]",
    points: [
      "def 이름(매개변수): 로 함수를 만들고, 아래 줄을 들여써요. 만든 뒤에 이름(값)으로 불러 써요.",
      "return 값 은 결과를 돌려주고 함수를 끝내요. return이 없으면 None을 돌려줘요.",
      "큰 문제를 '입력 받기 → 계산 → 출력'처럼 작은 함수로 나누면 고치고 다시 쓰기 쉬워요.",
    ],
    examples: [
      { title: "넓이 함수", code: "def area(w, h):\n    return w * h\n\nprint(area(3, 4))\nprint(area(5, 2))" },
      { title: "나눠서 풀기", code: 'def grade(score):\n    if score >= 90:\n        return "A"\n    return "B 이하"\n\nfor s in [95, 72]:\n    print(s, grade(s))' },
    ],
    errors: [
      { message: "NameError: name 'area' is not defined", meaning: "함수를 만들기 전에 불렀거나 이름이 달라요.", fix: "def가 부르는 줄보다 위에 있는지, 철자가 같은지 봐요." },
      { message: "TypeError: area() missing 1 required positional argument: 'h'", meaning: "함수에 넣을 값을 덜 넣었어요.", fix: "def에 적은 매개변수 수만큼 값을 넣어요." },
    ],
    practiceConcept: "함수(def·return)",
  },
  {
    id: "errors",
    no: 12,
    title: "오류 메시지 읽는 법",
    summary: "어디서, 왜 틀렸는지 찾기",
    lesson: "모든 차시",
    points: [
      "오류 메시지는 아래에서부터 읽어요. 마지막 줄의 '오류이름: 설명'이 무엇이 잘못됐는지 알려 줘요.",
      "그 위의 'line 숫자'가 오류가 난 줄이에요. 그 줄과 바로 윗줄을 먼저 봐요(괄호·따옴표를 윗줄에서 안 닫은 경우가 많아요).",
      "모르는 낱말이 있으면 그 부분만 옮겨 적어 AI 도우미나 선생님께 물어봐요. 무엇을 모르는지 짚는 것도 실력이에요.",
    ],
    examples: [
      { title: "일부러 오류 내 보기", code: 'score = 90\nprint("점수: " + score)', note: "실행하고 마지막 줄을 읽어 보세요. 어떻게 고치면 될까요?" },
      { title: "몇 번째 줄일까", code: "a = 3\nb = 0\nprint(a / b)" },
    ],
    errors: [
      { message: "SyntaxError", meaning: "문법(괄호·따옴표·콜론)이 맞지 않아요. 실행 전에 걸려요.", fix: "가리킨 줄과 그 윗줄의 짝을 확인해요." },
      { message: "NameError / TypeError / ValueError / IndexError", meaning: "이름이 없음 / 자료형이 안 맞음 / 값을 바꿀 수 없음 / 번호가 범위를 넘음.", fix: "해당 카드(변수, 자료형, 입력, 리스트)를 다시 봐요." },
    ],
  },
];

/** 오류 종류 → 추천할 카드 (학생 기록에서 자주 난 오류로 "내 기록에서 자주 막힌 개념"을 고른다) */
export const ERROR_TO_CARDS: Record<string, string[]> = {
  NameError: ["variable", "function"],
  TypeError: ["types", "input"],
  ValueError: ["types", "input"],
  SyntaxError: ["print", "if", "errors"],
  IndentationError: ["if", "for"],
  TabError: ["for"],
  IndexError: ["list", "string"],
  ZeroDivisionError: ["operators"],
  AttributeError: ["string"],
  EOFError: ["input"],
  TimeLimitError: ["while"],
};

export const cardById = (id: string) => GRAMMAR_CARDS.find((c) => c.id === id);

/** 내 기록의 오류들 → 추천 카드 (같은 카드는 한 번, 오류가 많은 것부터) */
export function recommendCards(errors: { kind: string; count: number; label: string }[]): { card: GrammarCard; because: string[] }[] {
  const out = new Map<string, { card: GrammarCard; because: string[]; weight: number }>();
  for (const e of [...errors].sort((a, b) => b.count - a.count)) {
    for (const id of ERROR_TO_CARDS[e.kind] ?? []) {
      const card = cardById(id);
      if (!card) continue;
      const cur = out.get(id) ?? { card, because: [], weight: 0 };
      cur.because.push(e.label);
      cur.weight += e.count;
      out.set(id, cur);
    }
  }
  return [...out.values()].sort((a, b) => b.weight - a.weight).slice(0, 4).map(({ card, because }) => ({ card, because }));
}
