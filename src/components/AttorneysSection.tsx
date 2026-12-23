import { useEffect, useState } from 'react';
import { ArrowUpRight, Calendar, X } from 'lucide-react';
import { ATTORNEYS, type Attorney, type PracticeCategory } from '../data/lawFirmData';
import { ResilientImage } from './ResilientImage';

interface AttorneysSectionProps {
  onBookWithAttorney: (category: PracticeCategory, attorneyId: string) => void;
}

type OfficeFilter = '전체' | '대구 본사무소' | '창원 분사무소';
const OFFICE_FILTERS: OfficeFilter[] = ['전체', '대구 본사무소', '창원 분사무소'];

export function AttorneysSection({ onBookWithAttorney }: AttorneysSectionProps) {
  const [officeFilter, setOfficeFilter] = useState<OfficeFilter>('전체');
  const [selectedAttorney, setSelectedAttorney] = useState<Attorney | null>(null);

  const visibleAttorneys =
    officeFilter === '전체'
      ? ATTORNEYS
      : ATTORNEYS.filter((a) => a.office === officeFilter);

  useEffect(() => {
    if (!selectedAttorney) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedAttorney(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedAttorney]);

  return (
    <section id="attorneys" className="py-20 lg:py-28 bg-[#ECEFF4] border-b border-[#D8DFE8]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Header + Office Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#D2DAE4]">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#8C6D3F] tracking-wide">
              구성원 소개 · Professionals
            </p>
            <h2 className="mt-3 font-serif text-2xl sm:text-3xl lg:text-[34px] font-semibold text-[#0E1B2A] tracking-tight leading-snug">
              각 분야 전문변호사가 사건의 시작부터 종결까지 직접 책임집니다.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="사무소별 변호사 필터"
            className="inline-flex items-center p-1 bg-white border border-[#D2DAE4] self-start lg:self-auto"
          >
            {OFFICE_FILTERS.map((office) => {
              const isSelected = officeFilter === office;
              return (
                <button
                  key={office}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setOfficeFilter(office)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#0E1B2A] text-white'
                      : 'text-[#4A5568] hover:text-[#0E1B2A]'
                  }`}
                >
                  {office}
                </button>
              );
            })}
          </div>
        </div>

        {/* 7-Attorney Responsive Editorial Portrait Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleAttorneys.map((attorney) => (
            <article
              key={attorney.id}
              className="bg-white border border-[#D8DFE8] flex flex-col justify-between group"
            >
              <div>
                {/* Official Portrait Photo from lawfirmnamil.co.kr */}
                <button
                  type="button"
                  onClick={() => setSelectedAttorney(attorney)}
                  className="block w-full aspect-[3/4] overflow-hidden bg-[#DFE5EE] text-left cursor-pointer"
                  aria-label={`${attorney.name} ${attorney.role} 상세 약력 보기`}
                >
                  <ResilientImage
                    src={attorney.imageUrl}
                    alt={`${attorney.name} ${attorney.role} 공식 프로필 사진`}
                    fallbackTitle={`${attorney.name} ${attorney.role}`}
                    fallbackSubtitle={attorney.practiceFocus}
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>

                {/* Content */}
                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#64748B]">
                    <span>{attorney.office}</span>
                  </div>

                  <div className="mt-1.5 flex items-baseline gap-2">
                    <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#0E1B2A]">
                      {attorney.name}
                    </h3>
                    <span className="text-xs font-medium text-[#526071]">{attorney.role}</span>
                  </div>

                  <p className="mt-1.5 text-xs font-semibold text-[#8C6D3F] leading-relaxed">
                    {attorney.practiceFocus}
                  </p>

                  {/* Top 3 Career Highlights */}
                  <ul className="mt-4 pt-4 border-t border-[#EDF1F6] space-y-1.5 text-xs text-[#4A5568]">
                    {attorney.career.slice(0, 3).map((item) => (
                      <li key={item} className="truncate">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Action Footer */}
              <div className="px-5 sm:px-6 py-3.5 border-t border-[#E6EBF1] bg-[#F6F8FB] flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedAttorney(attorney)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E1B2A] hover:text-[#8C6D3F] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>약력 상세</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onBookWithAttorney(attorney.primaryCategory, attorney.id)}
                  className="text-xs font-medium text-[#526071] hover:text-[#0E1B2A] transition-colors whitespace-nowrap cursor-pointer"
                >
                  상담 예약
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Attorney Detailed Profile Modal */}
      {selectedAttorney && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="attorney-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B1522]/70 backdrop-blur-[2px]"
          onClick={() => setSelectedAttorney(null)}
        >
          <div
            className="bg-white border border-[#D2DAE4] w-full max-w-2xl max-h-[88vh] overflow-y-auto p-6 sm:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#E2E6EB]">
              <div className="flex items-center gap-4">
                <div className="w-20 h-24 overflow-hidden bg-[#DFE5EE] shrink-0 border border-[#D2DAE4]">
                  <ResilientImage
                    src={selectedAttorney.imageUrl}
                    alt={`${selectedAttorney.name} ${selectedAttorney.role}`}
                    fallbackTitle={selectedAttorney.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#8C6D3F]">
                    {selectedAttorney.office} · {selectedAttorney.practiceFocus}
                  </p>
                  <h3
                    id="attorney-modal-title"
                    className="mt-1 font-serif text-2xl font-semibold text-[#0E1B2A]"
                  >
                    {selectedAttorney.name}{' '}
                    <span className="text-base font-normal text-[#64748B]">
                      {selectedAttorney.role}
                    </span>
                  </h3>
                  <p className="mt-1.5 text-xs text-[#526071]">
                    {selectedAttorney.certifications.join(' · ')}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedAttorney(null)}
                aria-label="프로필 닫기"
                className="w-10 h-10 inline-flex items-center justify-center text-[#526071] hover:text-[#0E1B2A] hover:bg-[#F1F3F5] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <blockquote className="mt-6 p-5 bg-[#0E1B2A] text-white font-serif text-[15px] leading-relaxed">
              “{selectedAttorney.quote}”
            </blockquote>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-7">
              <div>
                <h4 className="text-xs font-semibold text-[#64748B] tracking-wide pb-2 border-b border-[#E2E6EB]">
                  학력 및 자격
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-[#374151]">
                  {selectedAttorney.education.map((item) => (
                    <li key={item} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-[#64748B] tracking-wide pb-2 border-b border-[#E2E6EB]">
                  주요 경력 및 활동
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-[#374151]">
                  {selectedAttorney.career.map((item) => (
                    <li key={item} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E2E6EB] flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setSelectedAttorney(null)}
                className="px-5 py-2.5 text-sm font-medium text-[#4A5568] border border-[#E2E6EB] hover:bg-[#F8F9FA] transition-colors cursor-pointer"
              >
                닫기
              </button>
              <button
                type="button"
                onClick={() => {
                  const category = selectedAttorney.primaryCategory;
                  const attorneyId = selectedAttorney.id;
                  setSelectedAttorney(null);
                  onBookWithAttorney(category, attorneyId);
                }}
                className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-white bg-[#0E1B2A] hover:bg-[#162C46] transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>{selectedAttorney.name} 변호사 상담 예약</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
