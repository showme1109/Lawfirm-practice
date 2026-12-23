import { useEffect, useState } from 'react';
import { ArrowUpRight, Calendar, X } from 'lucide-react';
import { PRESS_ARTICLES, type PressArticle } from '../data/lawFirmData';
import { ResilientImage } from './ResilientImage';

interface PressSectionProps {
  onOpenBooking: () => void;
}

export function PressSection({ onOpenBooking }: PressSectionProps) {
  const [selectedArticle, setSelectedArticle] = useState<PressArticle | null>(null);

  const featuredArticle = PRESS_ARTICLES[0];
  const otherArticles = PRESS_ARTICLES.slice(1);

  useEffect(() => {
    if (!selectedArticle) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedArticle(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedArticle]);

  return (
    <section id="press" className="py-20 lg:py-28 bg-[#0E1B2A] text-white border-b border-white/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Section Heading Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#C5A572] tracking-wide">
              언론 속 남일 · Media &amp; Press Coverage
            </p>
            <h2 className="mt-3 font-serif text-2xl sm:text-3xl lg:text-[36px] font-semibold text-white tracking-tight leading-snug">
              주요 방송과 언론이 주목하는 법무법인 남일의 전문성.
            </h2>
          </div>

          <p className="text-sm text-slate-300 max-w-md leading-relaxed">
            KBS1 라디오 시사 인터뷰부터 경제·지역 주요 매체 보도 및 법률 기고까지,
            검증된 전문성으로 의뢰인의 목소리를 대변합니다.
          </p>
        </div>

        {/* Asymmetric Editorial Press Layout: 5-col Featured Broadcast + 7-col Press Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 5 Columns: Featured Press Spotlight */}
          {featuredArticle && (
            <button
              type="button"
              onClick={() => setSelectedArticle(featuredArticle)}
              className="lg:col-span-5 group text-left bg-[#14253A] hover:bg-[#192D45] border border-white/12 flex flex-col justify-between overflow-hidden transition-colors duration-150 cursor-pointer"
            >
              <div>
                <div className="relative aspect-[4/3] overflow-hidden bg-[#0B1522]">
                  <ResilientImage
                    src={featuredArticle.imageUrl}
                    alt={featuredArticle.title}
                    fallbackTitle={featuredArticle.outlet}
                    fallbackSubtitle={featuredArticle.attorneyName}
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#14253A] to-transparent"
                    aria-hidden="true"
                  />
                </div>

                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-300">
                    <span className="font-semibold text-[#C5A572]">{featuredArticle.outlet}</span>
                    <span aria-hidden="true" className="text-white/25">·</span>
                    <span>{featuredArticle.mediaType}</span>
                    <span aria-hidden="true" className="text-white/25">·</span>
                    <span className="font-mono tabular-nums">{featuredArticle.date}</span>
                  </div>

                  <h3 className="mt-3.5 font-serif text-xl sm:text-[22px] font-semibold text-white leading-snug">
                    {featuredArticle.title}
                  </h3>

                  <p className="mt-3.5 text-sm text-slate-300 leading-[1.75]">
                    {featuredArticle.summary}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-8 py-5 border-t border-white/10 flex items-center justify-between gap-3">
                <span className="text-xs text-slate-300">{featuredArticle.attorneyName}</span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#D4B788]">
                  <span>보도 내용 보기</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          )}

          {/* Right 7 Columns: 2x2 Press Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {otherArticles.map((article) => (
              <button
                key={article.id}
                type="button"
                onClick={() => setSelectedArticle(article)}
                className="group text-left bg-[#14253A] hover:bg-[#192D45] border border-white/12 flex flex-col justify-between overflow-hidden transition-colors duration-150 cursor-pointer"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#0B1522] border-b border-white/10">
                    <ResilientImage
                      src={article.imageUrl}
                      alt={article.title}
                      fallbackTitle={article.outlet}
                      fallbackSubtitle={article.attorneyName}
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-300">
                      <span className="font-semibold text-[#C5A572]">{article.outlet}</span>
                      <span aria-hidden="true" className="text-white/25">·</span>
                      <span>{article.mediaType}</span>
                      <span aria-hidden="true" className="text-white/25">·</span>
                      <span className="font-mono tabular-nums">{article.date}</span>
                    </div>

                    <h3 className="mt-3 font-serif text-base font-semibold text-white leading-snug line-clamp-2">
                      {article.title}
                    </h3>

                    <p className="mt-2.5 text-[13px] text-slate-300 leading-relaxed line-clamp-2">
                      {article.summary}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 py-4 border-t border-white/10 flex items-center justify-between gap-2">
                  <span className="text-xs text-slate-400">{article.attorneyName}</span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#C5A572] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Accessible Press Article Detail Modal */}
      {selectedArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="press-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#060C14]/80 backdrop-blur-[2px]"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="bg-white text-[#111827] border border-[#D2DAE4] w-full max-w-2xl max-h-[88vh] overflow-y-auto p-6 sm:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E2E6EB]">
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#64748B]">
                  <span className="font-semibold text-[#8C6D3F]">{selectedArticle.outlet}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedArticle.mediaType}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedArticle.attorneyName}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{selectedArticle.date}</span>
                </div>
                <h3
                  id="press-modal-title"
                  className="mt-2.5 font-serif text-xl sm:text-2xl font-semibold text-[#0E1B2A] leading-snug"
                >
                  {selectedArticle.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="보도 상세 닫기"
                className="w-10 h-10 inline-flex items-center justify-center text-[#526071] hover:text-[#0E1B2A] hover:bg-[#F1F3F5] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-6 aspect-[16/10] overflow-hidden bg-[#ECEFF4] border border-[#E2E6EB]">
              <ResilientImage
                src={selectedArticle.imageUrl}
                alt={selectedArticle.title}
                fallbackTitle={selectedArticle.outlet}
                className="w-full h-full object-contain bg-[#0E1B2A]"
              />
            </div>

            <p className="mt-6 text-[15px] text-[#374151] leading-[1.8]">
              {selectedArticle.detailBody}
            </p>

            <div className="mt-8 pt-6 border-t border-[#E2E6EB] flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="px-5 py-2.5 text-sm font-medium text-[#4A5568] border border-[#E2E6EB] hover:bg-[#F8F9FA] transition-colors cursor-pointer"
              >
                닫기
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedArticle(null);
                  onOpenBooking();
                }}
                className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-white bg-[#0E1B2A] hover:bg-[#162C46] transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>전문 변호사 상담 예약</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
