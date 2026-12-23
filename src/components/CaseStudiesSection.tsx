import { useEffect, useState } from 'react';
import { ArrowUpRight, Calendar, X } from 'lucide-react';
import {
  CASE_STUDIES,
  type CaseStudy,
  type PracticeCategory,
} from '../data/lawFirmData';

interface CaseStudiesSectionProps {
  onSelectForBooking: (category: PracticeCategory, presetNote?: string) => void;
}

type FilterOption = '전체' | PracticeCategory;
const FILTER_OPTIONS: FilterOption[] = ['전체', '민사', '형사', '기업법무'];

export function CaseStudiesSection({ onSelectForBooking }: CaseStudiesSectionProps) {
  const [filter, setFilter] = useState<FilterOption>('전체');
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  const filteredCases =
    filter === '전체'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === filter);

  const spotlightCase = filteredCases[0] ?? null;
  const remainingCases = filteredCases.slice(1);

  useEffect(() => {
    if (!selectedCase) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCase(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCase]);

  return (
    <section id="case-studies" className="py-20 lg:py-28 bg-[#ECEFF4] border-b border-[#D8DFE8]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Header + Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#D2DAE4]">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#8C6D3F] tracking-wide">
              남일의 성공사례 · Proven Case Results
            </p>
            <h2 className="mt-3 font-serif text-2xl sm:text-3xl lg:text-[36px] font-semibold text-[#0E1B2A] tracking-tight leading-snug">
              법리의 정확성은 실제 판결과 결정으로 증명됩니다.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="성공사례 분야 필터"
            className="inline-flex items-center p-1 bg-white border border-[#D2DAE4] self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = filter === option;
              return (
                <button
                  key={option}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setFilter(option)}
                  className={`px-4 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#0E1B2A] text-white'
                      : 'text-[#4A5568] hover:text-[#0E1B2A]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Landmark Case Spotlight (High-Contrast Deep Navy Anchor) */}
        {spotlightCase && (
          <div className="mt-10">
            <button
              type="button"
              onClick={() => setSelectedCase(spotlightCase)}
              className="group w-full text-left bg-[#0E1B2A] hover:bg-[#132438] text-white border border-[#1E334D] p-7 sm:p-10 transition-colors duration-150 cursor-pointer"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-300">
                    <span className="font-semibold text-[#C5A572]">대표 성공사례</span>
                    <span aria-hidden="true" className="text-white/25">·</span>
                    <span>{spotlightCase.category}</span>
                    <span aria-hidden="true" className="text-white/25">·</span>
                    <span>{spotlightCase.subCategory}</span>
                    <span aria-hidden="true" className="text-white/25">·</span>
                    <span className="font-mono tabular-nums">{spotlightCase.date}</span>
                  </div>

                  <h3 className="mt-4 font-serif text-xl sm:text-2xl lg:text-[26px] font-semibold text-white leading-snug">
                    {spotlightCase.title}
                  </h3>

                  <p className="mt-4 text-sm sm:text-[15px] text-slate-300 leading-[1.75] max-w-3xl">
                    {spotlightCase.summary}
                  </p>
                </div>

                <div className="lg:col-span-4 lg:border-l lg:border-white/12 lg:pl-8 flex flex-col justify-between gap-5">
                  <div>
                    <p className="text-xs text-slate-400">{spotlightCase.courtOrAgency}</p>
                    <p className="mt-1.5 font-serif text-lg sm:text-xl font-semibold text-[#D4B788]">
                      {spotlightCase.resultHeadline}
                    </p>
                    <p className="mt-2 text-xs text-slate-300">
                      수행: {spotlightCase.leadAttorney}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-white group-hover:text-[#D4B788] transition-colors">
                    <span>사건 상세 분석 보기</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>
            </button>
          </div>
        )}

        {/* Secondary Editorial Case Grid on Crisp White Cards */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {remainingCases.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedCase(item)}
              className="group text-left bg-white hover:bg-[#FAFBFD] border border-[#D8DFE8] hover:border-[#0E1B2A]/60 p-6 sm:p-7 transition-colors duration-150 flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#64748B]">
                  <span className="font-semibold text-[#0E1B2A]">{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.subCategory}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{item.date}</span>
                </div>

                <h3 className="mt-3.5 font-serif text-[17px] sm:text-lg font-semibold text-[#111827] group-hover:text-[#0E1B2A] leading-snug">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm text-[#4A5568] leading-relaxed line-clamp-3">
                  {item.summary}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E6EBF1] flex items-end justify-between gap-3">
                <div>
                  <p className="text-[11px] text-[#64748B]">{item.courtOrAgency}</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#8C6D3F]">
                    {item.resultHeadline}
                  </p>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[#0E1B2A] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </button>
          ))}
        </div>

        <p className="mt-8 text-xs text-[#526071]">
          * 의뢰인의 비밀 보호를 위하여 당사자 식별 정보는 비식별화하여 게시합니다. 개별 사건의 결과는 구체적 사실관계와 증거에 따라 달라질 수 있습니다.
        </p>
      </div>

      {/* Accessible Case Study Detail Modal */}
      {selectedCase && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B1522]/70 backdrop-blur-[2px]"
          onClick={() => setSelectedCase(null)}
        >
          <div
            className="bg-white border border-[#D2DAE4] w-full max-w-2xl max-h-[88vh] overflow-y-auto p-6 sm:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E2E6EB]">
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#64748B]">
                  <span className="font-semibold text-[#0E1B2A]">{selectedCase.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedCase.subCategory}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedCase.courtOrAgency}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{selectedCase.date}</span>
                </div>
                <h3
                  id="case-modal-title"
                  className="mt-2.5 font-serif text-xl sm:text-2xl font-semibold text-[#0E1B2A] leading-snug"
                >
                  {selectedCase.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                aria-label="상세 창 닫기"
                className="w-10 h-10 inline-flex items-center justify-center text-[#526071] hover:text-[#0E1B2A] hover:bg-[#F1F3F5] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 p-5 bg-[#0E1B2A] text-white flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs text-slate-400">최종 결과</p>
                <p className="mt-1 text-base font-semibold text-[#D4B788]">
                  {selectedCase.resultHeadline}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-xs text-slate-400">수행 변호사</p>
                <p className="mt-1 text-sm font-medium text-white">
                  {selectedCase.leadAttorney}
                </p>
              </div>
            </div>

            <div className="mt-7 space-y-6">
              <div>
                <h4 className="text-xs font-semibold text-[#64748B] tracking-wide">사건 개요</h4>
                <p className="mt-2 text-sm sm:text-[15px] text-[#374151] leading-[1.75]">
                  {selectedCase.overview}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-[#64748B] tracking-wide">
                  법무법인 남일의 핵심 대응 전략
                </h4>
                <ul className="mt-2.5 space-y-2.5">
                  {selectedCase.strategy.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex gap-3 text-sm sm:text-[15px] text-[#374151] leading-relaxed"
                    >
                      <span className="font-mono text-xs font-medium text-[#8C6D3F] pt-1 shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-[#64748B] tracking-wide">
                  판결 및 결정 의의
                </h4>
                <p className="mt-2 text-sm sm:text-[15px] text-[#111827] leading-[1.75]">
                  {selectedCase.outcomeDetail}
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E2E6EB] flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                className="px-5 py-2.5 text-sm font-medium text-[#4A5568] border border-[#E2E6EB] hover:bg-[#F8F9FA] transition-colors cursor-pointer"
              >
                닫기
              </button>
              <button
                type="button"
                onClick={() => {
                  const category = selectedCase.category;
                  const note = `[유사 사례 문의] ${selectedCase.title}`;
                  setSelectedCase(null);
                  onSelectForBooking(category, note);
                }}
                className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-white bg-[#0E1B2A] hover:bg-[#162C46] transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>유사 사건 상담 예약</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
