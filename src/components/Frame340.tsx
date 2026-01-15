import { useState } from 'react';
import Button from './Button';
import InputCheckbox from './InputCheckbox';

const publishList = [
  '1차 퍼블리싱: 레이아웃/그리드',
  '2차 퍼블리싱: 반응형 대응',
  '3차 퍼블리싱: 인터랙션 확인',
];

const styleModeList = [
  '클린 모드: 밝은 톤 + 넓은 여백',
  '포커스 모드: 강조 컬러 + 큰 타이포',
  '쇼케이스 모드: 이미지 중심 배치',
];

const styleModuleExamples = [
  {
    title: 'Hero 카드',
    description: '타이틀 + CTA가 있는 메인 배너',
    tag: 'ui',
  },
  {
    title: '리스트 카드',
    description: '이미지 + 설명 + 뱃지',
    tag: 'list',
  },
  {
    title: '미니 배지',
    description: '상태/카테고리 표시용',
    tag: 'badge',
  },
];

const StyleModuleExample = ({
  title,
  description,
  tag,
}: {
  title: string;
  description: string;
  tag: string;
}) => {
  return (
    <div className="flex flex-col gap-1 rounded-[10px] border border-[#ececec] bg-white px-3 py-2">
      <div className="text-[12px] font-semibold text-[#111111]">{title}</div>
      <div className="text-[11px] text-[#666666]">{description}</div>
      <span className="mt-1 inline-flex w-fit rounded-full bg-[#f3f3f3] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.6px] text-[#555555]">
        {tag}
      </span>
    </div>
  );
};


const Frame340 = () => {
  const [isStyleOpen, setIsStyleOpen] = useState(false);
  const [isPublishOpen, setIsPublishOpen] = useState(false);

  return (
    <div className="w-[320px] rounded-[20px] bg-white p-6 shadow-[0_10px_30px_rgba(17,17,17,0.12)] font-['Pretendard','Noto_Sans_KR',system-ui,sans-serif]">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 flex-none items-center justify-center rounded-[14px] bg-[#ffe9a8]"
            aria-hidden="true"
          >
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              role="img"
              aria-label="cute face"
            >
              <circle cx="12" cy="12" r="9" fill="#ff8a7a" />
              <circle cx="9" cy="10" r="1.2" fill="#ffffff" />
              <circle cx="15" cy="10" r="1.2" fill="#ffffff" />
              <path
                d="M8.5 14.2c1.1 1.2 2.3 1.8 3.5 1.8s2.4-.6 3.5-1.8"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="flex-1">
            <div className="text-[18px] font-bold tracking-[-0.4px] text-[#111111]">
              프로젝트 소개
            </div>
            <div className="text-[12px] text-[#8a8a8a]">
              퍼블리싱과 스타일 모드 안내
            </div>
          </div>
        </div>

        <div className="rounded-[14px] bg-[#f7f7f7] px-4 py-3 text-[13px] leading-5 text-[#333333]">
          이 페이지는 프로젝트의 첫 화면입니다. 아래 항목을 눌러 필요한
          퍼블리싱 리스트와 스타일 모드 리스트를 확인하세요.
        </div>

        <div className="flex flex-col gap-3">
          <button
            type="button"
            className="flex w-full items-center justify-between rounded-[12px] border border-[#e3e3e3] bg-white px-4 py-3 text-[14px] font-semibold text-[#111111] transition hover:border-[#111111]"
            aria-expanded={isStyleOpen}
            aria-controls="style-list"
            onClick={() => setIsStyleOpen((prev) => !prev)}
          >
            스타일 모드리스트
            <span className="text-[12px] text-[#666666]">
              {isStyleOpen ? '닫기' : '열기'}
            </span>
          </button>
          {isStyleOpen && (
            <div
              id="style-list"
              className="rounded-[12px] border border-[#eeeeee] bg-white px-4 py-3 text-[12px] text-[#444444]"
            >
              <button
                type="button"
                className="flex w-full items-center justify-between rounded-[10px] border border-[#e5e5e5] bg-[#fafafa] px-3 py-2 text-[12px] font-semibold text-[#111111]"
                aria-expanded={isPublishOpen}
                aria-controls="publish-list"
                onClick={() => setIsPublishOpen((prev) => !prev)}
              >
                퍼블리스트
                <span className="text-[11px] text-[#666666]">
                  {isPublishOpen ? '닫기' : '열기'}
                </span>
              </button>
              {isPublishOpen && (
                <div
                  id="publish-list"
                  className="mt-2 rounded-[10px] border border-[#ededed] bg-white px-3 py-2"
                >
                  <ul className="space-y-2">
                    {publishList.map((item) => (
                      <li key={item} className="leading-5">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <ul className="mt-3 space-y-2">
                {styleModeList.map((item) => (
                  <li key={item} className="leading-5">
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-4 rounded-[10px] bg-[#fafafa] p-3">
                <div className="text-[12px] font-semibold text-[#111111]">
                  스타일 모듈 예시
                </div>
                <div className="mt-2 grid gap-2">
                  {styleModuleExamples.map((item) => (
                    <StyleModuleExample
                      key={item.title}
                      title={item.title}
                      description={item.description}
                      tag={item.tag}
                    />
                  ))}
                  <div className="flex flex-wrap items-center gap-3 rounded-[10px] border border-[#ececec] bg-white px-3 py-2">
                    <Button type="primary">CTA 버튼</Button>
                    <InputCheckbox label="체크박스" defaultChecked />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Frame340;
