"use client";

import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Link from "next/link";
import React from "react";

export default function Book() {
  const [appointment, setAppointment] = useState({ name: "", date: "", time: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch("/api", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(appointment),
      });

      if (response.ok) {
        toast.success("Appointment confirmed.", {
          style: {
            background: '#171717',
            color: '#f9fafb',
            border: '1px solid rgba(201, 168, 76, 0.25)',
            borderRadius: '12px',
            fontSize: '14px',
          },
          progressStyle: { background: '#c9a84c' },
        });
        setAppointment({ name: "", date: "", time: "" });
      } else {
        toast.error("Could not confirm appointment.", {
          style: {
            background: '#171717',
            color: '#f9fafb',
            borderRadius: '12px',
            fontSize: '14px',
          },
        });
      }
    } catch {
      toast.error("An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[500px] bg-gold-500/[0.04] rounded-full blur-[140px]" />
      </div>

      <div className="relative max-w-md mx-auto w-full px-6 py-16 flex-1 flex flex-col">
        {/* Back */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs text-neutral-600 hover:text-white transition-colors duration-200 tracking-wide mb-20"
        >
          ← Back
        </Link>

        {/* Heading */}
        <div className="mb-10">
          <p className="text-xs tracking-[0.2em] uppercase text-gold-500 mb-4">New Booking</p>
          <h1 className="font-serif text-4xl font-bold text-white leading-tight mb-3">
            Schedule your<br />appointment.
          </h1>
          <p className="text-neutral-500 text-sm leading-relaxed">
            Fill in the details below to reserve your slot.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5 flex-1">
          <div>
            <label className="block text-[10px] tracking-[0.2em] uppercase text-neutral-500 mb-2.5">
              Full Name
            </label>
            <input
              type="text"
              value={appointment.name}
              placeholder="Jane Doe"
              required
              className="w-full bg-white/[0.03] border border-white/[0.08] focus:border-gold-500/40 text-white placeholder-neutral-700 rounded-xl px-4 py-3.5 text-sm outline-none transition-colors duration-200"
              onChange={(e) => setAppointment({ ...appointment, name: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-neutral-500 mb-2.5">
                Date
              </label>
              <input
                type="date"
                value={appointment.date}
                required
                className="w-full bg-white/[0.03] border border-white/[0.08] focus:border-gold-500/40 text-white rounded-xl px-4 py-3.5 text-sm outline-none transition-colors duration-200"
                onChange={(e) => setAppointment({ ...appointment, date: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-[10px] tracking-[0.2em] uppercase text-neutral-500 mb-2.5">
                Time
              </label>
              <input
                type="time"
                value={appointment.time}
                required
                className="w-full bg-white/[0.03] border border-white/[0.08] focus:border-gold-500/40 text-white rounded-xl px-4 py-3.5 text-sm outline-none transition-colors duration-200"
                onChange={(e) => setAppointment({ ...appointment, time: e.target.value })}
              />
            </div>
          </div>

          <div className="pt-2 mt-auto">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gold-500 hover:bg-gold-400 disabled:opacity-40 disabled:cursor-not-allowed text-neutral-950 font-semibold py-4 rounded-xl transition-all duration-200 text-sm tracking-wide"
            >
              {loading ? 'Confirming…' : 'Confirm Reservation'}
            </button>
          </div>
        </form>
      </div>

      <ToastContainer position="bottom-center" hideProgressBar={false} />
    </div>
  );
}
