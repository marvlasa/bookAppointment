
import { NextRequest, NextResponse } from 'next/server';

interface Appointment {
  name: string;
  date: string;
  time: string;
}

let appointments: Appointment[] = [];

export function GET() {
  return NextResponse.json(appointments);
}

export async function POST(req: NextRequest) {
  try {
    const newAppointment: Appointment = await req.json();
    if (!newAppointment.name || !newAppointment.date || !newAppointment.time) {
      return NextResponse.json({ error: 'Invalid input data' }, { status: 400 });
    }
    appointments.push(newAppointment);
    return NextResponse.json(
      { message: 'Appointment created', appointment: newAppointment },
      { status: 201 }
    );
  } catch (error) {
    console.error('POST API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
