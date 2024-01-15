import type { NextApiRequest, NextApiResponse } from 'next';

interface Appointment {
  name: string;
  date: string;
  time: string;
}

let appointments: Appointment[] = [];

export function GET(req: NextApiRequest, res: NextApiResponse) {
  console.log('[DEBUG][SERVER] get', req.body);
  res.status(200).json(appointments);
}

export function POST(req: NextApiRequest, res: NextApiResponse) {
  console.log('[DEBUG][SERVER] query', req.query);
  console.log('[DEBUG][SERVER] body', req.body);
  try {
    const newAppointment: Appointment = req.body;

    if (!newAppointment.name || !newAppointment.date || !newAppointment.time) {
      return res.status(404).json({ error: 'Invalid input data' });
    }

    appointments.push(newAppointment);

    return res
      .status(201)
      .json({ message: 'Appointment created', appointment: newAppointment });
  } catch (error) {
    console.error('[DEBUG][SERVER] POST API Error:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
