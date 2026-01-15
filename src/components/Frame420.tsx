import { useState } from 'react';

type Frame420Props = {
  title?: string;
  subtitle?: string;
  description?: string;
  styleModulesUrl?: string;
};

type ExampleItem = {
  title: string;
  description: string;
  example?: string;
};

const jsCoreList: ExampleItem[] = [
  {
    title: '변수 (let, const)',
    description:
      '값을 담아두는 그릇. let은 재할당 가능, const는 재할당 불가.',
    example: "const count = 0; let title = 'A'",
  },
  {
    title: '함수 (function, =>)',
    description:
      '반복되는 로직을 묶어두는 도구. 화살표 함수는 React에서 많이 씀.',
    example: 'const sum = (a, b) => a + b',
  },
  {
    title: '배열 (map, filter, find)',
    description:
      '리스트를 다룰 때 필수. map은 변환, filter는 조건, find는 첫 항목.',
    example: 'items.map((item) => item.name)',
  },
  {
    title: '객체 ({} 구조분해)',
    description:
      '데이터를 묶어두는 구조. 구조분해로 필요한 값만 바로 꺼내 씀.',
    example: 'const { id, name } = user',
  },
  {
    title: '조건문 (if, &&, ? :)',
    description: '분기 처리의 기본. JSX에서 짧은 조건은 &&, ?:를 선호.',
    example: 'isOpen && <Panel />',
  },
  {
    title: '문자열 템플릿',
    description: '레이블/클래스 네이밍 조합에 자주 사용.',
    example: 'const cls = `tab ${isOn ? "on" : ""}`',
  },
  {
    title: '이벤트/DOM',
    description: '클릭/스크롤/리사이즈 이벤트는 기본.',
    example: 'button.addEventListener("click", handler)',
  },
  {
    title: '비동기 (Promise, fetch)',
    description: '목업 데이터/이미지 로딩에서 기본.',
    example: 'fetch("/api/list").then((res) => res.json())',
  },
];

const reactExplainList: ExampleItem[] = [
  {
    title: '컴포넌트',
    description: 'UI를 쪼개서 재사용하는 단위. 퍼블리셔는 구조 설계가 핵심.',
    example: 'function Card() { return <div /> }',
  },
  {
    title: 'props',
    description: '데이터를 내려받는 통로. 디자인 옵션을 props로 정리.',
    example: '<Badge tone="success" />',
  },
  {
    title: 'state',
    description: '화면 상태를 갱신. 아코디언, 탭, 모달에 필수.',
    example: 'const [open, setOpen] = useState(false)',
  },
  {
    title: 'useEffect',
    description: '외부 데이터/타이머 같은 사이드 이펙트 처리.',
    example: 'useEffect(() => { ... }, [])',
  },
  {
    title: '리스트 렌더링',
    description: 'map + key로 안정적인 DOM 유지.',
    example: 'items.map((item) => <li key={item.id} />)',
  },
  {
    title: 'className 패턴',
    description: '디자인 토큰/모드별 클래스를 조합.',
    example: 'className={`${base} ${variant}`}',
  },
  {
    title: '조건부 렌더링',
    description: '&&, 삼항 연산자로 토글 처리.',
    example: 'isLoading ? <Skeleton /> : <Content />',
  },
  {
    title: '접근성 속성',
    description: 'aria-expanded, aria-controls로 UI 상태 전달.',
    example: 'aria-expanded={open}',
  },
];

const tsSummaryList: ExampleItem[] = [
  {
    title: '기본 타입',
    description: 'number, string, boolean이 핵심.',
    example: 'let count: number = 1',
  },
  {
    title: '배열 타입',
    description: '리스트 데이터 타입을 고정.',
    example: 'let names: string[] = ["A", "B"]',
  },
  {
    title: '함수 타입',
    description: '매개변수/리턴을 명확히.',
    example: 'const add = (a: number, b: number): number => a + b',
  },
  {
    title: '객체 타입',
    description: 'type으로 분리해 재사용.',
    example: 'type User = { id: number; name: string }',
  },
  {
    title: 'Union 타입',
    description: '상태값을 안전하게 제한.',
    example: "type Status = 'idle' | 'loading'",
  },
  {
    title: 'Optional (?)',
    description: '없을 수도 있는 값은 ?로 처리.',
    example: 'type User = { name?: string }',
  },
  {
    title: 'null/undefined 대응',
    description: '옵셔널 체이닝으로 방어.',
    example: 'el?.classList.add("active")',
  },
  {
    title: 'useState 타입',
    description: '기본/객체 상태를 정확히.',
    example: 'const [user, setUser] = useState<User | null>(null)',
  },
  {
    title: 'Props 타입',
    description: '컴포넌트 계약을 명확히.',
    example: 'type TabProps = { title: string }',
  },
  {
    title: '이벤트 타입',
    description: '핸들러 타입을 명확히.',
    example: 'const onClick = (e: React.MouseEvent<HTMLButtonElement>) => {}',
  },
];

const tsPracticeOrder = [
  'type / number / string',
  'useState 타입',
  'props 타입',
  'union / enum',
  'null 대응',
];

const publisherChecklist: ExampleItem[] = [
  {
    title: '시맨틱 태그',
    description: 'header/main/section/nav/footer로 구조를 명확히.',
    example: '<main><section>...</section></main>',
  },
  {
    title: 'Flex/Grid 레이아웃',
    description: '정렬/간격/반응형을 빠르게 잡는 기본기.',
    example: 'display: grid; gap: 16px;',
  },
  {
    title: '반응형 기준점',
    description: '모바일/태블릿/데스크톱 구간을 미리 정의.',
    example: '@media (min-width: 768px) { ... }',
  },
  {
    title: '접근성',
    description: 'label, aria, focus 상태까지 챙기기.',
    example: '<label htmlFor="name">이름</label>',
  },
  {
    title: '이미지 최적화',
    description: '크기 맞춤, 포맷(webp), lazy 로딩.',
    example: '<img loading="lazy" />',
  },
  {
    title: '클래스 네이밍',
    description: '컴포넌트 기준으로 일관되게.',
    example: 'card / card__title / card--active',
  },
  {
    title: '상태 스타일',
    description: 'hover/focus/disabled의 모든 상태 대응.',
    example: ':hover, :focus-visible',
  },
  {
    title: '디자인 토큰',
    description: '색상/간격/폰트를 변수로 관리.',
    example: 'color: var(--color-primary)',
  },
];

const workflowSteps = [
  '구조 설계: 시맨틱 태그로 뼈대 잡기',
  '레이아웃: Flex/Grid로 구조 정렬',
  '디테일: 폰트/컬러/간격 맞추기',
  '상태: hover/focus/disabled 대응',
  '반응형: 브레이크포인트별 검수',
  'QA: 크로스 브라우저/접근성 체크',
];

const Frame420 = ({
  title = '추천 루트 (진짜 실무형)',
  subtitle = 'JS 핵심만 먼저',
  description = '퍼블리셔 기준으로 빠르게 실무에 쓰는 루트입니다.',
  styleModulesUrl = '/style-modules',
}: Frame420Props) => {
  const [openSection, setOpenSection] = useState<
    'js' | 'react' | 'ts' | 'publisher' | 'practice' | 'workflow' | null
  >(null);

  const toggleSection = (
    section: 'js' | 'react' | 'ts' | 'publisher' | 'practice' | 'workflow',
  ) => {
    setOpenSection((prev) => (prev === section ? null : section));
  };

  return (
    <div className="w-full max-w-[720px] rounded-[24px] bg-gradient-to-br from-[#ffffff] via-[#fff6e9] to-[#e9f6ff] p-6 shadow-[0_18px_40px_rgba(17,17,17,0.12)] font-['Pretendard','Noto_Sans_KR',system-ui,sans-serif]">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-[20px] font-bold leading-[26px] tracking-[-0.3px] text-[#111111]">
              {title}
            </div>
            <div className="text-[13px] font-semibold leading-[18px] text-[#ff7a59]">
              ① {subtitle}
            </div>
          </div>
          <div
            className="flex h-12 w-12 items-center justify-center rounded-[16px] bg-[#111111]"
            aria-hidden="true"
          >
            <span className="text-[20px]">🔥</span>
          </div>
        </div>
        <div className="rounded-[16px] bg-white/70 px-4 py-3 text-[13px] leading-5 text-[#333333] shadow-[0_4px_16px_rgba(0,0,0,0.08)]">
          {description}
        </div>

        <div className="flex flex-col gap-3">
          <button
            type="button"
            className="flex w-full items-center justify-between rounded-[14px] border border-[#f3d6c6] bg-white px-4 py-3 text-[14px] font-semibold text-[#111111] transition hover:border-[#ff7a59]"
            aria-expanded={openSection === 'js'}
            aria-controls="js-core"
            onClick={() => toggleSection('js')}
          >
            이것만 알면 됨 👇 (JS 핵심)
            <span className="text-[12px] text-[#666666]">
              {openSection === 'js' ? '닫기' : '열기'}
            </span>
          </button>
          {openSection === 'js' && (
            <div
              id="js-core"
              className="rounded-[14px] border border-[#f3d6c6] bg-white px-4 py-4 text-[12px] text-[#333333]"
            >
              <ul className="space-y-3">
                {jsCoreList.map((item) => (
                  <li key={item.title}>
                    <div className="text-[13px] font-semibold text-[#111111]">
                      {item.title}
                    </div>
                    <div className="text-[12px] leading-5 text-[#666666]">
                      {item.description}
                    </div>
                    {item.example && (
                      <div className="mt-1 text-[11px] text-[#999999]">
                        예시: {item.example}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <button
            type="button"
            className="flex w-full items-center justify-between rounded-[14px] border border-[#d7e8ff] bg-white px-4 py-3 text-[14px] font-semibold text-[#111111] transition hover:border-[#4b9cff]"
            aria-expanded={openSection === 'react'}
            aria-controls="react-list"
            onClick={() => toggleSection('react')}
          >
            리액트 설명 리스트
            <span className="text-[12px] text-[#666666]">
              {openSection === 'react' ? '닫기' : '열기'}
            </span>
          </button>
          {openSection === 'react' && (
            <div
              id="react-list"
              className="rounded-[14px] border border-[#d7e8ff] bg-white px-4 py-4 text-[12px] text-[#333333]"
            >
              <ul className="list-disc space-y-2 pl-4">
                {reactExplainList.map((item) => (
                  <li key={item.title} className="leading-5">
                    <span className="font-semibold text-[#111111]">
                      {item.title}
                    </span>
                    <span className="text-[#666666]"> — {item.description}</span>
                    {item.example && (
                      <div className="text-[11px] text-[#999999]">
                        예시: {item.example}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <button
            type="button"
            className="flex w-full items-center justify-between rounded-[14px] border border-[#ffe2d0] bg-white px-4 py-3 text-[14px] font-semibold text-[#111111] transition hover:border-[#ffb37a]"
            aria-expanded={openSection === 'ts'}
            aria-controls="ts-summary"
            onClick={() => toggleSection('ts')}
          >
            TypeScript 기초 한 장 요약 (React 기준)
            <span className="text-[12px] text-[#666666]">
              {openSection === 'ts' ? '닫기' : '열기'}
            </span>
          </button>
          {openSection === 'ts' && (
            <div
              id="ts-summary"
              className="rounded-[14px] border border-[#ffe2d0] bg-white px-4 py-4 text-[12px] text-[#333333]"
            >
              <div className="space-y-3">
                <div className="rounded-[12px] bg-[#fff6ef] px-3 py-2 text-[12px] text-[#7a3b19]">
                  📌 실무 팩트: type 사용이 더 많고, interface는 라이브러리/확장용.
                </div>
                <ul className="space-y-2">
                  {tsSummaryList.map((item) => (
                    <li key={item.title} className="leading-5">
                      <span className="font-semibold text-[#111111]">
                        {item.title}
                      </span>
                      <span className="text-[#666666]"> — {item.description}</span>
                      {item.example && (
                        <div className="text-[11px] text-[#999999]">
                          예시: {item.example}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
                <div className="rounded-[12px] border border-[#eee] bg-[#fafafa] px-3 py-2">
                  <div className="text-[12px] font-semibold text-[#111111]">
                    핵심 예시
                  </div>
                  <pre className="mt-2 overflow-x-auto text-[11px] leading-5 text-[#333333]">
                    <code>{`let count: number = 1
let title: string = '탭 제목'
let isOpen: boolean = true

type User = {
  id: number
  name: string
}

const [user, setUser] = useState<User | null>(null)

type Status = 'idle' | 'loading' | 'success' | 'error'
let status: Status = 'loading'`}</code>
                  </pre>
                </div>
              </div>
            </div>
          )}

          <button
            type="button"
            className="flex w-full items-center justify-between rounded-[14px] border border-[#e6e6e6] bg-white px-4 py-3 text-[14px] font-semibold text-[#111111] transition hover:border-[#111111]"
            aria-expanded={openSection === 'publisher'}
            aria-controls="publisher-checklist"
            onClick={() => toggleSection('publisher')}
          >
            퍼블리셔 실무 체크리스트
            <span className="text-[12px] text-[#666666]">
              {openSection === 'publisher' ? '닫기' : '열기'}
            </span>
          </button>
          {openSection === 'publisher' && (
            <div
              id="publisher-checklist"
              className="rounded-[14px] border border-[#e6e6e6] bg-white px-4 py-4 text-[12px] text-[#333333]"
            >
              <ul className="space-y-3">
                {publisherChecklist.map((item) => (
                  <li key={item.title}>
                    <div className="text-[13px] font-semibold text-[#111111]">
                      {item.title}
                    </div>
                    <div className="text-[12px] leading-5 text-[#666666]">
                      {item.description}
                    </div>
                    {item.example && (
                      <div className="mt-1 text-[11px] text-[#999999]">
                        예시: {item.example}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <button
            type="button"
            className="flex w-full items-center justify-between rounded-[14px] border border-[#e6e6e6] bg-white px-4 py-3 text-[14px] font-semibold text-[#111111] transition hover:border-[#111111]"
            aria-expanded={openSection === 'practice'}
            aria-controls="practice-order"
            onClick={() => toggleSection('practice')}
          >
            🧠 이 순서로 반복하면 된다
            <span className="text-[12px] text-[#666666]">
              {openSection === 'practice' ? '닫기' : '열기'}
            </span>
          </button>
          {openSection === 'practice' && (
            <div
              id="practice-order"
              className="rounded-[14px] border border-[#e6e6e6] bg-white px-4 py-4 text-[12px] text-[#333333]"
            >
              <ol className="list-decimal space-y-2 pl-4">
                {tsPracticeOrder.map((item) => (
                  <li key={item} className="leading-5">
                    {item}
                  </li>
                ))}
              </ol>
            </div>
          )}

          <button
            type="button"
            className="flex w-full items-center justify-between rounded-[14px] border border-[#e6e6e6] bg-white px-4 py-3 text-[14px] font-semibold text-[#111111] transition hover:border-[#111111]"
            aria-expanded={openSection === 'workflow'}
            aria-controls="workflow-order"
            onClick={() => toggleSection('workflow')}
          >
            실무 작업 흐름
            <span className="text-[12px] text-[#666666]">
              {openSection === 'workflow' ? '닫기' : '열기'}
            </span>
          </button>
          {openSection === 'workflow' && (
            <div
              id="workflow-order"
              className="rounded-[14px] border border-[#e6e6e6] bg-white px-4 py-4 text-[12px] text-[#333333]"
            >
              <ol className="list-decimal space-y-2 pl-4">
                {workflowSteps.map((item) => (
                  <li key={item} className="leading-5">
                    {item}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        <a
          href={styleModulesUrl}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between rounded-[14px] border border-[#111111] bg-[#111111] px-4 py-3 text-[13px] font-semibold text-white transition hover:translate-y-[-1px]"
        >
          스타일 모듈 리스트 페이지 열기
          <span className="text-[12px] text-white/80">새 창</span>
        </a>
      </div>
    </div>
  );
};

export default Frame420;
