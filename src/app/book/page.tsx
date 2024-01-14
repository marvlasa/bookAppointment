"use client";

import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Link from "next/link";
import React from "react";

export default function Book() {
  const [appointment, setAppointment] = useState({
    name: "",
    date: "",
    time: "",
  });
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await fetch("/api", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(appointment),
      });

      if (
        response.ok &&
        response.headers.get("content-type")?.includes("application/json")
      ) {
        const data = await response.json();
        toast.success("Appointment booked successfully!");
      } else if (response.ok) {
        toast.success("Appointment booked successfully, but no data returned.");
      } else {
        console.error("Non-200 response", response);
        const text = await response.text();
        console.error("Response text:", text);
        toast.error("Failed to book appointment.");
      }
    } catch (error) {
      console.error("Fetch error:", error);
      toast.error("An error occurred.");
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-4xl font-bold text-center mb-6">Reserva una cita</h1>
      <form onSubmit={handleSubmit} className="max-w-lg mx-auto">
        <input
          type="text"
          placeholder="Your Name"
          className="border border-gray-300 p-2 m-2 w-full"
          onChange={(e) =>
            setAppointment({ ...appointment, name: e.target.value })
          }
        />
        <input
          type="date"
          className="border border-gray-300 p-2 m-2 w-full"
          onChange={(e) =>
            setAppointment({ ...appointment, date: e.target.value })
          }
        />
        <input
          type="time"
          className="border border-gray-300 p-2 m-2 w-full"
          onChange={(e) =>
            setAppointment({ ...appointment, time: e.target.value })
          }
        />
        <div className="text-center">
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            Reservar
          </button>
        </div>
      </form>
      <div className="text-center mt-4">
        <Link href="/" className="text-blue-500 hover:text-blue-700">
          Volver a reservas
        </Link>
      </div>
      <ToastContainer />
    </div>
  );
}
