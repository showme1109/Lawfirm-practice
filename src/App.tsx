/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AttorneysSection } from './components/AttorneysSection';
import {
  BookingAndLocationSection,
  type ConsultationCategory,
} from './components/BookingAndLocationSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PracticeAreasSection } from './components/PracticeAreasSection';
import { PressSection } from './components/PressSection';
import type { PracticeCategory } from './data/lawFirmData';

export default function App() {
  const [presetCategory, setPresetCategory] = useState<ConsultationCategory>('민사');
  const [presetAttorneyId, setPresetAttorneyId] = useState<string>('auto');
  const [presetNote, setPresetNote] = useState<string>('');
  const [bookingTriggerCount, setBookingTriggerCount] = useState<number>(0);

  const scrollToBooking = (
    category?: ConsultationCategory,
    attorneyId?: string,
    note?: string
  ) => {
    if (category) setPresetCategory(category);
    if (attorneyId) setPresetAttorneyId(attorneyId);
    if (note !== undefined) setPresetNote(note);
    setBookingTriggerCount((prev) => prev + 1);

    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePracticeBooking = (category: PracticeCategory) => {
    scrollToBooking(category, 'auto', '');
  };

  const handleCaseBooking = (category: PracticeCategory, note?: string) => {
    scrollToBooking(category, 'auto', note ?? '');
  };

  const handleAttorneyBooking = (category: PracticeCategory, attorneyId: string) => {
    scrollToBooking(category, attorneyId, '');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B1522] text-[#111827]">
      <Header onOpenBooking={() => scrollToBooking()} />

      <main className="flex-1">
        {/* 1. Deep Judicial Navy Hero */}
        <HeroSection onOpenBooking={() => scrollToBooking()} />
        {/* 2. Prominent Success Cases (Cool Stone + Deep Navy Spotlight) */}
        <CaseStudiesSection onSelectForBooking={handleCaseBooking} />
        {/* 3. Prominent Press & Broadcast Coverage (Deep Slate Navy) */}
        <PressSection onOpenBooking={() => scrollToBooking()} />
        {/* 4. Practice Areas (Crisp White + Stone & Navy Panels) */}
        <PracticeAreasSection onSelectForBooking={handlePracticeBooking} />
        {/* 5. All 7 Official Attorneys with Verified Portraits (Cool Stone) */}
        <AttorneysSection onBookWithAttorney={handleAttorneyBooking} />
        {/* 6. Interactive Date/Time Booking & Location (White + Navy Console) */}
        <BookingAndLocationSection
          presetCategory={presetCategory}
          presetAttorneyId={presetAttorneyId}
          presetNote={presetNote}
          bookingTriggerCount={bookingTriggerCount}
        />
      </main>

      <Footer />
    </div>
  );
}
