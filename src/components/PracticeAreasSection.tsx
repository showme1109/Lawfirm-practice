import { useState } from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import {
  LIBRARY_IMAGE_PATH,
  PRACTICE_AREAS,
  type PracticeCategory,
} from '../data/lawFirmData';
import { ResilientImage } from './ResilientImage';

interface PracticeAreasSectionProps {
  onSelectForBooking: (category: PracticeCategory) => void;
}

export function PracticeAreasSection({ onSelectForBooking }: PracticeAreasSectionProps) {
  const [activeId, setActiveId] = useState<PracticeCategory>('민사');
  const activePractice =
    PRACTICE_AREAS.find((area) => area.id === activeId) ?? PRACTICE_AREAS[0];

  return (
    <section id="practice-areas" className="py-20 lg:py-28 bg-white border-b border-[#D8DFE8]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Heading Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E2E6EB]">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#8C6D3F] tracking-wide">
              핵심 업무분야 · Practice Areas
            </p>
            <h2 className="mt-3 font-serif text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#0E1B2A] tracking-tight leading-snug">
              민사·형사·기업법무, 분야별 전문 역량을 하나로 집중합니다.
            </h2>
          </div>

          {/* Interactive Practice Selector Tabs */}
          <div
            role="tablist"
            aria-label="업무분야 선택"
            className="inline-flex items-center p-1 bg-[#ECEFF4] border border-[#D8DFE8] self-start lg:self-auto"
          >
            {PRACTICE_AREAS.map((area) => {
              const isSelected = area.id === activeId;
              return (
                <button
                  key={area.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(area.id)}
                  className={`px-4 sm:px-5 py-2.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#0E1B2A] text-white'
                      : 'text-[#4A5568] hover:text-[#0E1B2A]'
                  }`}
                >
                  <span className="font-mono text-xs mr-1.5 opacity-75">{area.index}.</span>
                  {area.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Master-Detail Bento Layout */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 7 Columns: Active Practice Deep Breakdown */}
          <div className="lg:col-span-7 bg-[#F4F6F9] border border-[#D8DFE8] p-6 sm:p-10">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#526071]">
              <span className="font-mono text-[#8C6D3F] font-semibold">{activePractice.index}</span>
              <span aria-hidden="true">·</span>
              <span>{activePractice.englishLabel}</span>
              <span aria-hidden="true">·</span>
              <span>담당: {activePractice.leadAttorney}</span>
            </div>

            <h3 className="mt-4 font-serif text-xl sm:text-2xl font-semibold text-[#0E1B2A] leading-snug">
              {activePractice.headline}
            </h3>

            <p className="mt-4 text-[15px] text-[#374151] leading-[1.75]">
              {activePractice.summary}
            </p>

            {/* Sub-specialties 2x2 grid */}
            <div className="mt-8 pt-8 border-t border-[#D8DFE8]">
              <h4 className="text-xs font-semibold text-[#526071] tracking-wide mb-5">
                주요 세부 수행 영역
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                {activePractice.subSpecialties.map((item) => (
                  <div key={item.name}>
                    <p className="text-[15px] font-semibold text-[#0E1B2A]">{item.name}</p>
                    <p className="mt-1.5 text-[13px] text-[#4A5568] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* High-Contrast Navy Proof & Action Strip */}
            <div className="mt-9 p-6 bg-[#0E1B2A] text-white flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-serif text-lg sm:text-xl font-semibold text-[#D4B788]">
                  {activePractice.representativeMetric.value}
                </p>
                <p className="text-xs text-slate-300 mt-1">
                  {activePractice.representativeMetric.label}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectForBooking(activePractice.id)}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B1522] bg-[#C5A572] hover:bg-[#D4B788] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>{activePractice.title} 상담 예약</span>
              </button>
            </div>
          </div>

          {/* Right 5 Columns: Architectural Consultation Lounge + 3-Step Legal Protocol */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="relative aspect-[4/3] overflow-hidden bg-[#0E1B2A] border border-[#D8DFE8]">
              <ResilientImage
                src={LIBRARY_IMAGE_PATH}
                alt="법무법인 남일 프라이빗 법률 상담실 및 자료실"
                fallbackTitle="프라이빗 상담실"
                fallbackSubtitle="철저한 비밀보장 하에 1:1 대면 상담 진행"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="bg-[#F4F6F9] border border-[#D8DFE8] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#D8DFE8]">
                <h4 className="font-serif text-base font-semibold text-[#0E1B2A]">
                  {activePractice.title} 사건 수행 절차
                </h4>
                <span className="font-mono text-xs text-[#64748B]">3 Steps</span>
              </div>

              <ol className="mt-5 divide-y divide-[#E2E7EE]">
                {activePractice.processSteps.map((step) => (
                  <li key={step.step} className="py-4 first:pt-0 last:pb-0 flex gap-4">
                    <span className="font-mono tabular-nums text-xs font-semibold text-[#8C6D3F] pt-0.5 shrink-0">
                      {step.step}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#0E1B2A]">{step.title}</p>
                      <p className="mt-1 text-[13px] text-[#4A5568] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <a
                href="#case-studies"
                className="mt-6 pt-5 border-t border-[#D8DFE8] flex items-center justify-between text-sm font-medium text-[#0E1B2A] hover:text-[#8C6D3F] transition-colors"
              >
                <span>관련 분야 성공사례 다시 보기</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
