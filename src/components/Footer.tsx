import { OFFICE_INFO } from '../data/lawFirmData';

export function Footer() {
  return (
    <footer className="bg-[#08101A] text-slate-300 border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand & Mission */}
          <div className="lg:col-span-5">
            <p className="font-serif text-xl font-semibold text-white tracking-tight">
              {OFFICE_INFO.firmName}
            </p>
            <p className="mt-1 font-mono text-xs tracking-wider text-[#C5A572]">
              {OFFICE_INFO.englishName}
            </p>
            <p className="mt-4 text-sm text-slate-300 leading-relaxed max-w-md">
              억울한 일이 없도록, 법이 부여하는 최선의 보호를 받으실 수 있도록.
              대구 본사무소와 창원 분사무소에서 민사·형사·기업법무 전문 법률서비스를 제공합니다.
            </p>
          </div>

          {/* Site Navigation Mirror */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold text-slate-400 tracking-wide">바로가기</h2>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              <li>
                <a href="#case-studies" className="hover:text-white transition-colors">
                  성공사례
                </a>
              </li>
              <li>
                <a href="#press" className="hover:text-white transition-colors">
                  언론보도
                </a>
              </li>
              <li>
                <a href="#practice-areas" className="hover:text-white transition-colors">
                  업무분야
                </a>
              </li>
              <li>
                <a href="#attorneys" className="hover:text-white transition-colors">
                  구성원 소개
                </a>
              </li>
              <li>
                <a href="#booking" className="hover:text-white transition-colors">
                  온라인 상담 예약
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-white transition-colors">
                  오시는 길
                </a>
              </li>
            </ul>
          </div>

          {/* Office Contact Info */}
          <div className="lg:col-span-4">
            <h2 className="text-xs font-semibold text-slate-400 tracking-wide">사무실 안내</h2>
            <dl className="mt-4 space-y-2 text-sm text-slate-300">
              <div>
                <dt className="sr-only">주소</dt>
                <dd>{OFFICE_INFO.address}</dd>
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono tabular-nums text-xs text-slate-200 pt-1">
                <span>TEL {OFFICE_INFO.phone}</span>
                <span>FAX {OFFICE_INFO.fax}</span>
              </div>
              <div className="text-xs text-slate-400 pt-1">{OFFICE_INFO.hours}</div>
            </dl>
          </div>
        </div>

        {/* Bottom Quiet Compliance Bar */}
        <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>대표변호사 · 광고책임변호사: {OFFICE_INFO.representativeAttorney}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              사업자등록번호: {OFFICE_INFO.businessNumber}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">{OFFICE_INFO.website}</span>
          </div>
          <p className="font-mono text-[11px] text-slate-500">
            © 2026 {OFFICE_INFO.firmName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
