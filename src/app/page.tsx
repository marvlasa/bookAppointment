
import Link from 'next/link'
import React from 'react'

export default function Home() {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-4xl font-bold text-center mb-6">Appointments</h1>
      <p className="text-lg mb-4">No appointments available.</p>
      <div className="text-center">
        <Link href="/book" className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'>
            Book an Appointment
        </Link>
      </div>
    </div>
  )
}
