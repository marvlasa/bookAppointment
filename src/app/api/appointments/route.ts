import type { NextApiRequest, NextApiResponse } from 'next';
import { NextResponse } from 'next/server';

interface Appointment {
  name: string;
  date: string;
  time: string;
}

let appointments: Appointment[] = [];

export function GET(req: NextApiRequest, res: NextApiResponse) {
  console.log('[DEBUG][SERVER] get', req.body);

  return NextResponse.json(
    { message: 'Appointment created', appointments },
    { status: 200 }
  );
}

export async function POST(req: Request, res: NextApiResponse) {
  console.log('[DEBUG][SERVER] body', req.body);
  try {
    const body = await req.json();

    const newAppointment: Appointment = body;

    if (!newAppointment.name || !newAppointment.date || !newAppointment.time) {
      return NextResponse.json(
        { error: 'Invalid input data' },
        { status: 404 }
      );
    }

    appointments.push(newAppointment);

    return NextResponse.json(
      { message: 'Appointment created', appointment: newAppointment },
      { status: 201 }
    );
  } catch (error) {
    console.error('[DEBUG][SERVER] POST API Error:', error);
    return NextResponse.json(
      { message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
