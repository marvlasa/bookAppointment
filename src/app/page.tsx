"use client";

import Link from 'next/link';
import React, { useState, useEffect } from 'react';

interface Appointment {
  name: string;
  date: string;
  time: string;
}

export default function Home() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    fetch('/api')
      .then((res) => res.json())
      .then((data) => setAppointments(data))
      .catch((err) => console.error('Failed to fetch appointments:', err));
  }, []);

  return (
    <div className="min-h-screen bg-neutral-950">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gold-500/[0.04] rounded-full blur-[140px]" />
      </div>

      <div className="relative max-w-3xl mx-auto px-6 py-16">
        {/* Header */}
        <header className="flex items-center justify-between mb-24">
          <div className="flex items-center gap-2.5">
            <div className="w-1.5 h-1.5 rounded-full bg-gold-500" />
            <span className="text-xs font-medium tracking-[0.2em] uppercase text-gold-500">
              Reserve
            </span>
          </div>
          <Link
            href="/book"
            className="text-xs text-neutral-500 hover:text-white tracking-wide transition-colors duration-200"
          >
            + New appointment
          </Link>
        </header>

        {/* Hero */}
        <section className="mb-24">
          <p className="text-xs tracking-[0.2em] uppercase text-gold-500 mb-5">
            Your Schedule
          </p>
          <h1 className="font-serif text-6xl md:text-7xl font-bold text-white leading-[1.05] mb-6">
            Reserve<br />
            <span className="text-neutral-600">your time.</span>
          </h1>
          <p className="text-neutral-500 text-base max-w-sm mb-10 leading-relaxed">
            Every moment is precious. Schedule your appointments with intention and clarity.
          </p>
          <Link
            href="/book"
            className="inline-flex items-center gap-2.5 bg-gold-500 hover:bg-gold-400 text-neutral-950 font-semibold px-7 py-3.5 rounded-full transition-all duration-200 text-sm tracking-wide"
          >
            Book an appointment
            <span className="text-base leading-none">→</span>
          </Link>
        </section>

        {/* Appointment list */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <span className="text-[10px] tracking-[0.2em] uppercase text-neutral-600 whitespace-nowrap">
              {appointments.length > 0
                ? `${appointments.length} appointment${appointments.length > 1 ? 's' : ''}`
                : 'No appointments'}
            </span>
            <div className="h-px flex-1 bg-white/[0.05]" />
          </div>

          {appointments.length === 0 ? (
            <div className="border border-white/[0.04] rounded-2xl p-14 text-center">
              <p className="text-neutral-700 text-sm">Your schedule is clear.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-2.5">
              {appointments.map((appt, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between bg-white/[0.025] border border-white/[0.06] hover:border-gold-500/20 hover:bg-white/[0.04] rounded-2xl px-6 py-5 transition-all duration-200"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-500 font-serif font-bold text-sm">
                      {(appt.name[0] || '?').toUpperCase()}
                    </div>
                    <div>
                      <p className="text-white font-medium text-sm">{appt.name}</p>
                      <p className="text-neutral-600 text-xs mt-0.5">{appt.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-gold-500 font-medium text-sm">{appt.time}</p>
                    <p className="text-neutral-700 text-[10px] mt-0.5 tracking-wide uppercase">confirmed</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
