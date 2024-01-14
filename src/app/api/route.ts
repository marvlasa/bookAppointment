
import type { NextApiRequest, NextApiResponse } from 'next';

interface Appointment {
  name: string;
  date: string;
  time: string;
}

let appointments: Appointment[] = [];

export function GET(req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json(appointments);
}

export function POST(req: NextApiRequest, res: NextApiResponse) {
  try {
    const newAppointment: Appointment = req.body;
    appointments.push(newAppointment);
    //res.status(201).json(newAppointment);
    res.status(201).json({ message: 'Appointment created' });
  } catch (error) {
    console.error("POST API Error:", error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}

