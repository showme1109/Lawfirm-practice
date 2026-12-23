import { ArrowRight, Calendar } from 'lucide-react';
import { FIRM_METRICS, HERO_IMAGE_PATH, OFFICE_INFO } from '../data/lawFirmData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  return (
    <section id="top" className="bg-[#0B1522] text-white border-b border-white/10">
      {/* Main 2-column architectural split on Deep Judicial Navy */}
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-12 pb-14 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Focal Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-1 lg:py-3">
            <div>
              {/* Quiet unboxed metadata kicker */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] font-medium text-[#C5A572] tracking-wide">
                <span>대구 수성구 법조타운 · 창원 분사무소</span>
                <span aria-hidden="true" className="text-white/25">·</span>
                <span className="text-slate-300">민사 · 형사 · 기업법무 전담</span>
              </div>

              <h1
                className="mt-5 font-serif font-semibold text-white tracking-tight leading-[1.22]"
                style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.35rem)' }}
              >
                원칙의 깊이로,
                <br />
                가장 어려운 사건의
                <br />
                해답을 찾습니다.
              </h1>

              <p className="mt-6 text-[15px] sm:text-base text-slate-300 leading-[1.78] max-w-[52ch] tracking-[0.01em]">
                억울한 일이 없도록, 법이 부여하는 최선의 보호를 받으실 수 있도록.
                법무법인 남일은 대한변호사협회 등록 각 분야 전문변호사진이 초기 진단부터
                증거 확보, 법정 변론까지 전 과정을 직접 수행합니다.
              </p>

              {/* Single Primary CTA + Quiet Secondary Link */}
              <div className="mt-9 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[15px] font-semibold text-[#0B1522] bg-[#C5A572] hover:bg-[#D4B788] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>온라인 상담 예약</span>
                </button>

                <a
                  href="#case-studies"
                  className="inline-flex items-center gap-1.5 py-2 text-[15px] font-medium text-slate-200 hover:text-[#C5A572] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>실제 성공사례 보기</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Quiet direct consultation phone strip */}
            <div className="mt-12 pt-6 border-t border-white/12 flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <p className="text-xs text-slate-400">대표 전화 상담 · 평일 09:00 – 18:00</p>
                <a
                  href={`tel:${OFFICE_INFO.phone.replace(/-/g, '')}`}
                  className="mt-1 inline-block font-mono tabular-nums text-xl font-medium text-white hover:text-[#C5A572] transition-colors"
                >
                  {OFFICE_INFO.phone}
                </a>
              </div>
              <p className="text-xs text-slate-400">
                대구지방법원 · 대구지방검찰청 인접 (동대구로 346)
              </p>
            </div>
          </div>

          {/* Right Architectural Visual Column */}
          <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[390px] lg:min-h-0 overflow-hidden bg-[#101E30] border border-white/12">
            <ResilientImage
              src={HERO_IMAGE_PATH}
              alt="법무법인 남일 대회의실 및 법률 자문 공간"
              fallbackTitle="법무법인 남일"
              fallbackSubtitle="민사 · 형사 · 기업법무 전담 로펌"
              className="w-full h-full object-cover lg:absolute lg:inset-0"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0B1522]/90 via-[#0B1522]/25 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-mono tracking-widest text-[#C5A572]">
                  NAMIL LAW FIRM LLC · DAEGU &amp; CHANGWON
                </p>
                <p className="mt-1.5 font-serif text-sm sm:text-base text-white">
                  대한변호사협회 등록 전문변호사 직접 상담·수행 체계
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column Quantified Trust Strip on Deep Slate Navy */}
      <div className="border-t border-white/10 bg-[#101E30]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {FIRM_METRICS.map((metric) => (
              <div key={metric.label} className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0">
                <div className="flex items-baseline gap-1">
                  <span className="font-mono tabular-nums text-2xl sm:text-[28px] font-medium text-white tracking-tight">
                    {metric.value}
                  </span>
                  <span className="text-sm font-medium text-[#C5A572]">{metric.unit}</span>
                </div>
                <p className="mt-1.5 text-sm font-semibold text-slate-100">{metric.label}</p>
                <p className="mt-0.5 text-xs text-slate-400 leading-relaxed">{metric.context}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
