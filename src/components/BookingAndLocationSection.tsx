import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  MapPin,
  Phone,
  Trash2,
} from 'lucide-react';
import {
  ATTORNEYS,
  OFFICE_INFO,
  type PracticeCategory,
} from '../data/lawFirmData';

export type ConsultationCategory = PracticeCategory | '기타';
export type ConsultationMethod = '방문 상담' | '전화 상담' | '화상 상담';

export interface BookingRecord {
  id: string;
  createdAt: string;
  category: ConsultationCategory;
  attorneyId: string;
  attorneyLabel: string;
  method: ConsultationMethod;
  dateIso: string;
  dateDisplay: string;
  timeSlot: string;
  clientName: string;
  phone: string;
  email: string;
  summary: string;
}

interface BookingAndLocationSectionProps {
  presetCategory: ConsultationCategory;
  presetAttorneyId: string;
  presetNote: string;
  bookingTriggerCount: number;
}

const STORAGE_KEY = 'namil_law_bookings_v1';
const CATEGORY_OPTIONS: ConsultationCategory[] = ['민사', '형사', '기업법무', '기타'];
const METHOD_OPTIONS: ConsultationMethod[] = ['방문 상담', '전화 상담', '화상 상담'];
const TIME_SLOTS = ['09:30', '10:30', '11:30', '14:00', '15:00', '16:00', '17:00'];
const WEEKDAYS_KO = ['일', '월', '화', '수', '목', '금', '토'];

interface DateOption {
  iso: string;
  monthDay: string;
  weekday: string;
  isSaturday: boolean;
  fullDisplay: string;
}

function generateUpcomingDates(count: number): DateOption[] {
  const result: DateOption[] = [];
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);
  // Start from tomorrow for realistic advance consultation scheduling
  cursor.setDate(cursor.getDate() + 1);

  while (result.length < count) {
    const dayOfWeek = cursor.getDay();
    // Skip Sundays (0)
    if (dayOfWeek !== 0) {
      const year = cursor.getFullYear();
      const month = String(cursor.getMonth() + 1).padStart(2, '0');
      const day = String(cursor.getDate()).padStart(2, '0');
      const iso = `${year}-${month}-${day}`;
      const weekday = WEEKDAYS_KO[dayOfWeek];
      result.push({
        iso,
        monthDay: `${cursor.getMonth() + 1}.${day}`,
        weekday,
        isSaturday: dayOfWeek === 6,
        fullDisplay: `${year}년 ${cursor.getMonth() + 1}월 ${cursor.getDate()}일 (${weekday})`,
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }

  return result;
}

function formatKoreanPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.startsWith('02')) {
    if (digits.length <= 2) return digits;
    if (digits.length <= 5) return `${digits.slice(0, 2)}-${digits.slice(2)}`;
    if (digits.length <= 9) {
      return `${digits.slice(0, 2)}-${digits.slice(2, 5)}-${digits.slice(5)}`;
    }
    return `${digits.slice(0, 2)}-${digits.slice(2, 6)}-${digits.slice(6, 10)}`;
  }
  if (digits.length <= 3) return digits;
  if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

function loadStoredBookings(): BookingRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function BookingAndLocationSection({
  presetCategory,
  presetAttorneyId,
  presetNote,
  bookingTriggerCount,
}: BookingAndLocationSectionProps) {
  const dateOptions = useMemo(() => generateUpcomingDates(10), []);

  const [activeTab, setActiveTab] = useState<'new' | 'list'>('new');
  const [bookings, setBookings] = useState<BookingRecord[]>(() => loadStoredBookings());

  const [category, setCategory] = useState<ConsultationCategory>(presetCategory);
  const [attorneyId, setAttorneyId] = useState<string>(presetAttorneyId);
  const [method, setMethod] = useState<ConsultationMethod>('방문 상담');
  const [selectedDateIso, setSelectedDateIso] = useState<string>(dateOptions[0]?.iso ?? '');
  const [selectedTime, setSelectedTime] = useState<string>('10:30');
  const [clientName, setClientName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [summary, setSummary] = useState(presetNote);
  const [agreedPrivacy, setAgreedPrivacy] = useState(false);
  const [showPrivacyDetail, setShowPrivacyDetail] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);
  const [copiedAddress, setCopiedAddress] = useState(false);

  // Sync presets when user clicks booking CTA from Practice Areas / Cases / Attorneys
  useEffect(() => {
    if (bookingTriggerCount === 0) return;
    setCategory(presetCategory);
    setAttorneyId(presetAttorneyId);
    if (presetNote) {
      setSummary(presetNote);
    }
    setConfirmedBooking(null);
    setActiveTab('new');
  }, [presetCategory, presetAttorneyId, presetNote, bookingTriggerCount]);

  // Persist bookings to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [bookings]);

  const bookedTimesForSelectedDate = useMemo(() => {
    return new Set(
      bookings
        .filter((b) => b.dateIso === selectedDateIso)
        .map((b) => b.timeSlot)
    );
  }, [bookings, selectedDateIso]);

  const selectedDateObj =
    dateOptions.find((d) => d.iso === selectedDateIso) ?? dateOptions[0];

  const availableTimeSlots = useMemo(() => {
    if (selectedDateObj?.isSaturday) {
      return ['10:00', '11:00', '13:00', '14:00'];
    }
    return TIME_SLOTS;
  }, [selectedDateObj]);

  // Keep selectedTime valid when switching between weekday and Saturday or booked slot
  useEffect(() => {
    if (
      !availableTimeSlots.includes(selectedTime) ||
      bookedTimesForSelectedDate.has(selectedTime)
    ) {
      const nextFree = availableTimeSlots.find(
        (slot) => !bookedTimesForSelectedDate.has(slot)
      );
      setSelectedTime(nextFree ?? '');
    }
  }, [availableTimeSlots, bookedTimesForSelectedDate, selectedTime]);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(OFFICE_INFO.address);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2000);
    } catch {
      setCopiedAddress(false);
    }
  };

  const validateForm = (): Record<string, string> => {
    const nextErrors: Record<string, string> = {};
    const trimmedName = clientName.trim();
    const digitsOnly = phone.replace(/\D/g, '');
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      nextErrors.clientName = '의뢰인 성함을 2자 이상 입력해 주세요.';
    }

    if (digitsOnly.length < 9 || digitsOnly.length > 11) {
      nextErrors.phone = '올바른 연락처 형식(예: 010-1234-5678)을 입력해 주세요.';
    }

    if (
      trimmedEmail.length > 0 &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)
    ) {
      nextErrors.email = '올바른 이메일 형식을 입력해 주세요.';
    }

    if (!selectedDateIso || !selectedTime) {
      nextErrors.slot = '상담 희망 날짜와 가능한 시간대를 선택해 주세요.';
    } else if (bookedTimesForSelectedDate.has(selectedTime)) {
      nextErrors.slot = '이미 예약된 시간입니다. 다른 시간대를 선택해 주세요.';
    }

    if (summary.trim().length < 10) {
      nextErrors.summary = '원활한 사전 검토를 위해 사건 개요를 10자 이상 입력해 주세요.';
    }

    if (!agreedPrivacy) {
      nextErrors.agreedPrivacy = '개인정보 수집 및 이용에 동의해 주세요.';
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validateForm();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const matchedAttorney = ATTORNEYS.find((a) => a.id === attorneyId);
    const attorneyLabel = matchedAttorney
      ? `${matchedAttorney.name} ${matchedAttorney.role}`
      : '분야 전담 변호사 배정';

    const randomCode = String(Math.floor(1000 + Math.random() * 9000));
    const compactDate = selectedDateIso.replace(/-/g, '');
    const record: BookingRecord = {
      id: `NM-${compactDate}-${randomCode}`,
      createdAt: new Date().toLocaleString('ko-KR'),
      category,
      attorneyId,
      attorneyLabel,
      method,
      dateIso: selectedDateIso,
      dateDisplay: selectedDateObj?.fullDisplay ?? selectedDateIso,
      timeSlot: selectedTime,
      clientName: clientName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      summary: summary.trim(),
    };

    setBookings((prev) => [record, ...prev]);
    setConfirmedBooking(record);
    setClientName('');
    setPhone('');
    setEmail('');
    setSummary('');
    setAgreedPrivacy(false);
    setErrors({});
  };

  const handleCancelBooking = (id: string) => {
    setBookings((prev) => prev.filter((item) => item.id !== id));
    if (confirmedBooking?.id === id) {
      setConfirmedBooking(null);
    }
  };

  return (
    <section id="booking" className="py-20 lg:py-28 bg-white">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 5 Columns: Office Info & Directions (#location) */}
          <div id="location" className="lg:col-span-5 scroll-mt-24">
            <p className="text-xs font-medium text-[#8C6D3F] tracking-wide">
              상담 안내 및 오시는 길 · Consultation & Location
            </p>
            <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-[#0E1B2A] tracking-tight leading-snug">
              법률 문제의 첫 단추,
              <br />
              정확한 진단에서 시작됩니다.
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] text-[#4A5568] leading-[1.75]">
              온라인으로 희망 일시와 사건 개요를 남겨주시면 담당 변호사가 사전 검토 후 예약 확정
              안내를 드립니다. 모든 상담 내용은 변호사법상 비밀유지 의무에 따라 철저히 보호됩니다.
            </p>

            {/* Structured Contact Details */}
            <dl className="mt-8 border-t border-[#E2E6EB] divide-y divide-[#E2E6EB]">
              <div className="py-5 flex gap-4">
                <MapPin
                  className="w-5 h-5 text-[#8C6D3F] shrink-0 mt-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <div className="flex-1">
                  <dt className="text-xs font-medium text-[#64748B]">사무실 위치</dt>
                  <dd className="mt-1 text-sm font-medium text-[#111827] leading-relaxed">
                    {OFFICE_INFO.address}
                  </dd>
                  <p className="mt-1 text-xs text-[#526071]">{OFFICE_INFO.subway}</p>
                  <p className="mt-0.5 text-xs text-[#526071]">{OFFICE_INFO.parking}</p>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#0E1B2A] hover:text-[#8C6D3F] transition-colors cursor-pointer"
                  >
                    {copiedAddress ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#166534]" aria-hidden="true" />
                        <span className="text-[#166534]">주소가 복사되었습니다</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>도로명 주소 복사</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="py-5 flex gap-4">
                <Phone
                  className="w-5 h-5 text-[#8C6D3F] shrink-0 mt-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs font-medium text-[#64748B]">대표 전화 · 팩스</dt>
                  <dd className="mt-1 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <a
                      href={`tel:${OFFICE_INFO.phone.replace(/-/g, '')}`}
                      className="font-mono tabular-nums text-base font-medium text-[#0E1B2A] hover:text-[#8C6D3F] transition-colors"
                    >
                      {OFFICE_INFO.phone}
                    </a>
                    <span className="font-mono tabular-nums text-xs text-[#64748B]">
                      FAX {OFFICE_INFO.fax}
                    </span>
                  </dd>
                </div>
              </div>

              <div className="py-5 flex gap-4">
                <Clock
                  className="w-5 h-5 text-[#8C6D3F] shrink-0 mt-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs font-medium text-[#64748B]">상담 운영 시간</dt>
                  <dd className="mt-1 text-sm font-medium text-[#111827]">{OFFICE_INFO.hours}</dd>
                  <p className="mt-0.5 text-xs text-[#526071]">{OFFICE_INFO.emergencyHours}</p>
                </div>
              </div>
            </dl>

            {/* Architectural Vicinity Diagram (Clean SVG Map for Daegu Beomeo Legal District) */}
            <div className="mt-6 border border-[#E2E6EB] bg-[#F8F9FA] p-5">
              <div className="flex items-center justify-between gap-2 mb-3">
                <p className="text-xs font-semibold text-[#0E1B2A]">대구 범어동 법조타운 약도</p>
                <span className="font-mono text-[11px] text-[#64748B]">동대구로 346</span>
              </div>
              <svg
                viewBox="0 0 420 190"
                className="w-full h-auto block"
                role="img"
                aria-label="대구 수성구 동대구로 346 범어서한포레스트 상가 3층 법무법인 남일 위치 약도"
              >
                <rect x="0" y="0" width="420" height="190" fill="#FFFFFF" />
                {/* Subtle street grid */}
                <line x1="0" y1="62" x2="420" y2="62" stroke="#E2E6EB" strokeWidth="14" />
                <line x1="150" y1="0" x2="150" y2="190" stroke="#E2E6EB" strokeWidth="18" />
                <line x1="0" y1="142" x2="420" y2="142" stroke="#EEF1F4" strokeWidth="8" />
                <line x1="310" y1="0" x2="310" y2="190" stroke="#EEF1F4" strokeWidth="8" />

                {/* Road Labels */}
                <text x="150" y="22" textAnchor="middle" fill="#64748B" fontSize="9.5" fontFamily="sans-serif">
                  동대구로
                </text>
                <text x="68" y="65" textAnchor="middle" fill="#64748B" fontSize="9.5" fontFamily="sans-serif">
                  달구벌대로
                </text>

                {/* Subway Station */}
                <rect x="26" y="47" width="84" height="24" fill="#F8F9FA" stroke="#94A3B8" strokeWidth="1" />
                <text x="68" y="62.5" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="600" fontFamily="sans-serif">
                  2호선 범어역
                </text>

                {/* Daegu District Court & Prosecutors Office */}
                <rect x="200" y="16" width="102" height="32" fill="#F8F9FA" stroke="#CBD5E1" strokeWidth="1" />
                <text x="251" y="35.5" textAnchor="middle" fill="#475569" fontSize="10" fontFamily="sans-serif">
                  대구지방법원·검찰청
                </text>

                {/* Firm Location Marker */}
                <rect x="178" y="92" width="166" height="40" fill="#0E1B2A" />
                <text x="261" y="109" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="serif">
                  법무법인 남일
                </text>
                <text x="261" y="123" textAnchor="middle" fill="#CBD5E1" fontSize="9" fontFamily="sans-serif">
                  범어서한포레스트 상가 3층
                </text>

                {/* Connector Pin */}
                <line x1="159" y1="112" x2="178" y2="112" stroke="#8C6D3F" strokeWidth="2" />
                <circle cx="155" cy="112" r="4.5" fill="#8C6D3F" />
              </svg>
            </div>
          </div>

          {/* Right 7 Columns: Interactive Date/Time Consultation Reservation System */}
          <div className="lg:col-span-7 bg-[#F4F6F9] border border-[#D2DAE4] overflow-hidden">
            {/* Deep Navy Panel Header */}
            <div className="bg-[#0E1B2A] text-white px-6 sm:px-9 py-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-serif text-xl font-semibold text-white">
                  온라인 상담 예약
                </h3>
                <p className="mt-1 text-xs text-slate-300">
                  원하시는 날짜와 시간대를 선택하시면 즉시 예약이 접수됩니다.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="예약 메뉴 전환"
                className="inline-flex items-center p-1 bg-[#16283E] border border-white/12"
              >
                <button
                  role="tab"
                  type="button"
                  aria-selected={activeTab === 'new'}
                  onClick={() => setActiveTab('new')}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === 'new'
                      ? 'bg-[#C5A572] text-[#0B1522] font-semibold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  새 예약 신청
                </button>
                <button
                  role="tab"
                  type="button"
                  aria-selected={activeTab === 'list'}
                  onClick={() => setActiveTab('list')}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === 'list'
                      ? 'bg-[#C5A572] text-[#0B1522] font-semibold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  내 예약 조회 ({bookings.length})
                </button>
              </div>
            </div>

            <div className="p-6 sm:p-9">
              {/* Tab 1: Reservation Confirmation or Booking Form */}
              {activeTab === 'new' && confirmedBooking && (
                <div className="bg-white border border-[#D2DAE4] p-6 sm:p-8">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[#166534] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-[#166534]">예약 접수 완료</p>
                    <h4 className="mt-1 font-serif text-xl font-semibold text-[#0E1B2A]">
                      상담 예약이 정상적으로 접수되었습니다.
                    </h4>
                    <p className="mt-2 text-sm text-[#4A5568] leading-relaxed">
                      입력하신 연락처로 담당 변호사 배정 및 확정 안내 연락을 드리겠습니다.
                      긴급한 형사·보전처분 사안은 대표전화({OFFICE_INFO.phone})로 바로 연락해 주세요.
                    </p>
                  </div>
                </div>

                <dl className="mt-6 pt-6 border-t border-[#E2E6EB] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt className="text-xs text-[#64748B]">예약 번호</dt>
                    <dd className="mt-1 font-mono tabular-nums font-medium text-[#0E1B2A]">
                      {confirmedBooking.id}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#64748B]">상담 일시</dt>
                    <dd className="mt-1 font-medium text-[#111827]">
                      {confirmedBooking.dateDisplay}{' '}
                      <span className="font-mono tabular-nums">{confirmedBooking.timeSlot}</span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#64748B]">상담 분야 · 방식</dt>
                    <dd className="mt-1 text-[#111827]">
                      {confirmedBooking.category} · {confirmedBooking.method}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#64748B]">희망 담당 변호사</dt>
                    <dd className="mt-1 text-[#111827]">{confirmedBooking.attorneyLabel}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#64748B]">의뢰인</dt>
                    <dd className="mt-1 text-[#111827]">
                      {confirmedBooking.clientName} ({confirmedBooking.phone})
                    </dd>
                  </div>
                </dl>

                <div className="mt-7 pt-6 border-t border-[#E2E6EB] flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab('list')}
                    className="px-5 py-2.5 text-sm font-medium text-white bg-[#0E1B2A] hover:bg-[#162C46] transition-colors cursor-pointer"
                  >
                    내 예약 내역 확인
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmedBooking(null)}
                    className="px-5 py-2.5 text-sm font-medium text-[#0E1B2A] border border-[#E2E6EB] hover:bg-[#F8F9FA] transition-colors cursor-pointer"
                  >
                    추가 예약하기
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'new' && !confirmedBooking && (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-6">
                {/* 1. Practice Category + Method */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#374151] mb-2">
                      상담 분야 <span className="text-[#991B1B]">*</span>
                    </label>
                    <div className="grid grid-cols-4 border border-[#E2E6EB] bg-white">
                      {CATEGORY_OPTIONS.map((opt) => {
                        const selected = category === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setCategory(opt)}
                            className={`py-2.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                              selected
                                ? 'bg-[#0E1B2A] text-white'
                                : 'text-[#4A5568] hover:text-[#0E1B2A]'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#374151] mb-2">
                      상담 방식 <span className="text-[#991B1B]">*</span>
                    </label>
                    <div className="grid grid-cols-3 border border-[#E2E6EB] bg-white">
                      {METHOD_OPTIONS.map((opt) => {
                        const selected = method === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setMethod(opt)}
                            className={`py-2.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                              selected
                                ? 'bg-[#0E1B2A] text-white'
                                : 'text-[#4A5568] hover:text-[#0E1B2A]'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* 2. Preferred Attorney */}
                <div>
                  <label
                    htmlFor="booking-attorney"
                    className="block text-xs font-semibold text-[#374151] mb-2"
                  >
                    희망 변호사
                  </label>
                  <select
                    id="booking-attorney"
                    value={attorneyId}
                    onChange={(e) => setAttorneyId(e.target.value)}
                    className="w-full h-11 px-3.5 bg-white border border-[#CBD5E1] text-sm text-[#111827] focus:border-[#0E1B2A] focus:outline-none"
                  >
                    <option value="auto">분야 전담 변호사 자동 배정 (권장)</option>
                    {ATTORNEYS.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.name} {a.role} — {a.practiceFocus}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 3. Date Selector */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <label className="text-xs font-semibold text-[#374151]">
                      희망 날짜 선택 <span className="text-[#991B1B]">*</span>
                    </label>
                    <span className="text-xs text-[#64748B]">
                      {selectedDateObj?.fullDisplay}
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                    {dateOptions.map((d) => {
                      const isSelected = d.iso === selectedDateIso;
                      return (
                        <button
                          key={d.iso}
                          type="button"
                          onClick={() => {
                            setSelectedDateIso(d.iso);
                            setErrors((prev) => ({ ...prev, slot: '' }));
                          }}
                          className={`py-2.5 px-2 border text-center transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#0E1B2A] border-[#0E1B2A] text-white'
                              : 'bg-white border-[#E2E6EB] text-[#111827] hover:border-[#0E1B2A]/50'
                          }`}
                        >
                          <div className="font-mono tabular-nums text-xs font-medium">
                            {d.monthDay}
                          </div>
                          <div
                            className={`text-[11px] mt-0.5 ${
                              isSelected
                                ? 'text-slate-300'
                                : d.isSaturday
                                  ? 'text-[#8C6D3F]'
                                  : 'text-[#64748B]'
                            }`}
                          >
                            {d.weekday}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 4. Time Slot Selector */}
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <label className="text-xs font-semibold text-[#374151]">
                      희망 시간 선택 <span className="text-[#991B1B]">*</span>
                    </label>
                    <span className="text-[11px] text-[#64748B]">
                      {selectedDateObj?.isSaturday
                        ? '토요일 사전예약 시간 (10:00–14:00)'
                        : '평일 1회 상담 기준 50분'}
                    </span>
                  </div>
                  <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                    {availableTimeSlots.map((slot) => {
                      const isBooked = bookedTimesForSelectedDate.has(slot);
                      const isSelected = selectedTime === slot && !isBooked;
                      return (
                        <button
                          key={slot}
                          type="button"
                          disabled={isBooked}
                          onClick={() => {
                            setSelectedTime(slot);
                            setErrors((prev) => ({ ...prev, slot: '' }));
                          }}
                          className={`py-2.5 px-2 border text-center font-mono tabular-nums text-xs font-medium transition-colors ${
                            isBooked
                              ? 'bg-[#F1F3F5] border-[#E2E6EB] text-[#94A3B8] line-through cursor-not-allowed'
                              : isSelected
                                ? 'bg-[#0E1B2A] border-[#0E1B2A] text-white cursor-pointer'
                                : 'bg-white border-[#E2E6EB] text-[#111827] hover:border-[#0E1B2A]/50 cursor-pointer'
                          }`}
                          aria-label={isBooked ? `${slot} 예약 마감` : `${slot} 선택`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                  {errors.slot && (
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-[#991B1B]" role="alert">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.slot}</span>
                    </p>
                  )}
                </div>

                {/* 5. Client Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="client-name"
                      className="block text-xs font-semibold text-[#374151] mb-2"
                    >
                      의뢰인 성함 <span className="text-[#991B1B]">*</span>
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      value={clientName}
                      onChange={(e) => {
                        setClientName(e.target.value);
                        if (errors.clientName) setErrors((p) => ({ ...p, clientName: '' }));
                      }}
                      placeholder="성함 또는 법인 담당자명"
                      className="w-full h-11 px-3.5 bg-white border border-[#CBD5E1] text-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-[#0E1B2A] focus:outline-none"
                    />
                    {errors.clientName && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#991B1B]" role="alert">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.clientName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="client-phone"
                      className="block text-xs font-semibold text-[#374151] mb-2"
                    >
                      연락처 <span className="text-[#991B1B]">*</span>
                    </label>
                    <input
                      id="client-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(formatKoreanPhone(e.target.value));
                        if (errors.phone) setErrors((p) => ({ ...p, phone: '' }));
                      }}
                      placeholder="010-0000-0000"
                      className="w-full h-11 px-3.5 bg-white border border-[#CBD5E1] font-mono tabular-nums text-sm text-[#111827] placeholder:font-sans placeholder:text-[#94A3B8] focus:border-[#0E1B2A] focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#991B1B]" role="alert">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="client-email"
                    className="block text-xs font-semibold text-[#374151] mb-2"
                  >
                    이메일 <span className="font-normal text-[#64748B]">(선택 · 서면 안내 수신용)</span>
                  </label>
                  <input
                    id="client-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                    }}
                    placeholder="example@domain.co.kr"
                    className="w-full h-11 px-3.5 bg-white border border-[#CBD5E1] text-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-[#0E1B2A] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#991B1B]" role="alert">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="case-summary"
                    className="block text-xs font-semibold text-[#374151] mb-2"
                  >
                    사건 개요 <span className="text-[#991B1B]">*</span>
                  </label>
                  <textarea
                    id="case-summary"
                    rows={4}
                    value={summary}
                    onChange={(e) => {
                      setSummary(e.target.value);
                      if (errors.summary) setErrors((p) => ({ ...p, summary: '' }));
                    }}
                    placeholder="분쟁 경위, 수사 진행 여부, 계약서 검토 범위 등 핵심 내용을 간략히 적어주시면 사전 검토 후 밀도 있는 상담이 가능합니다."
                    className="w-full p-3.5 bg-white border border-[#CBD5E1] text-sm text-[#111827] placeholder:text-[#94A3B8] leading-relaxed focus:border-[#0E1B2A] focus:outline-none resize-y"
                  />
                  {errors.summary && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#991B1B]" role="alert">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.summary}</span>
                    </p>
                  )}
                </div>

                {/* Privacy Consent */}
                <div className="pt-2">
                  <div className="flex items-start justify-between gap-4">
                    <label className="flex items-start gap-2.5 text-xs text-[#374151] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={agreedPrivacy}
                        onChange={(e) => {
                          setAgreedPrivacy(e.target.checked);
                          if (errors.agreedPrivacy) {
                            setErrors((p) => ({ ...p, agreedPrivacy: '' }));
                          }
                        }}
                        className="mt-0.5 w-4 h-4 accent-[#0E1B2A] cursor-pointer"
                      />
                      <span>
                        상담 예약 접수 및 사전 검토를 위한 개인정보 수집·이용에 동의합니다. (필수)
                      </span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowPrivacyDetail((prev) => !prev)}
                      className="text-xs text-[#64748B] underline underline-offset-2 hover:text-[#0E1B2A] shrink-0 cursor-pointer"
                    >
                      {showPrivacyDetail ? '접기' : '내용 보기'}
                    </button>
                  </div>

                  {showPrivacyDetail && (
                    <div className="mt-3 p-4 bg-white border border-[#E2E6EB] text-xs text-[#526071] leading-relaxed">
                      수집 항목: 성함, 연락처, 이메일(선택), 상담 분야 및 사건 개요 · 수집 목적:
                      법률 상담 일정 확정 및 담당 변호사 사전 검토 · 보유 기간: 상담 완료 후 1년
                      또는 의뢰인 삭제 요청 시 즉시 파기. 모든 내용은 변호사법 제26조에 따라
                      엄격히 비밀이 유지됩니다.
                    </div>
                  )}

                  {errors.agreedPrivacy && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#991B1B]" role="alert">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.agreedPrivacy}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 inline-flex items-center justify-center gap-2 text-[15px] font-medium text-white bg-[#0E1B2A] hover:bg-[#162C46] transition-colors duration-150 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>상담 예약 확정 신청</span>
                </button>
              </form>
            )}

            {/* Tab 2: My Saved Reservations Lookup */}
            {activeTab === 'list' && (
              <div className="mt-6">
                {bookings.length === 0 ? (
                  <div className="bg-white border border-[#E2E6EB] p-10 text-center">
                    <p className="font-serif text-base font-medium text-[#0E1B2A]">
                      접수된 상담 예약 내역이 없습니다.
                    </p>
                    <p className="mt-2 text-xs text-[#64748B]">
                      원하시는 날짜와 시간대를 선택해 온라인 상담 예약을 진행하실 수 있습니다.
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveTab('new')}
                      className="mt-5 px-5 py-2.5 text-sm font-medium text-white bg-[#0E1B2A] hover:bg-[#162C46] transition-colors cursor-pointer"
                    >
                      상담 예약 신청하기
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {bookings.map((item) => (
                      <div
                        key={item.id}
                        className="bg-white border border-[#E2E6EB] p-5 sm:p-6"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#F1F3F5]">
                          <div>
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#64748B]">
                              <span className="font-mono tabular-nums font-medium text-[#0E1B2A]">
                                {item.id}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="font-medium text-[#166534]">예약 접수</span>
                              <span aria-hidden="true">·</span>
                              <span>{item.category}</span>
                              <span aria-hidden="true">·</span>
                              <span>{item.method}</span>
                            </div>
                            <p className="mt-2 text-base font-semibold text-[#111827]">
                              {item.dateDisplay}{' '}
                              <span className="font-mono tabular-nums text-[#8C6D3F]">
                                {item.timeSlot}
                              </span>
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleCancelBooking(item.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#991B1B] border border-[#FECACA] hover:bg-[#FEF2F2] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>예약 취소</span>
                          </button>
                        </div>

                        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#4A5568]">
                          <p>
                            <span className="text-[#64748B]">담당 변호사:</span> {item.attorneyLabel}
                          </p>
                          <p>
                            <span className="text-[#64748B]">의뢰인:</span> {item.clientName} ({item.phone})
                          </p>
                        </div>
                        <p className="mt-3 text-xs text-[#526071] leading-relaxed bg-[#F8F9FA] p-3 border border-[#E2E6EB]">
                          {item.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
