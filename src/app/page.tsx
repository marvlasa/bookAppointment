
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
    <div className="container mx-auto p-4">
      <h1 className="text-4xl font-bold text-center mb-6">Appointments</h1>
      {appointments.length === 0 ? (
        <p className="text-lg mb-4">No appointments available.</p>
      ) : (
        <ul className="mb-4">
          {appointments.map((appt, i) => (
            <li key={i} className="border border-gray-300 p-2 m-2 rounded">
              <strong>{appt.name}</strong> — {appt.date} at {appt.time}
            </li>
          ))}
        </ul>
      )}
      <div className="text-center">
        <Link
          href="/book"
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Book an Appointment
        </Link>
      </div>
    </div>
  );
}
