
import type { NextApiRequest, NextApiResponse } from 'next';


interface Appointment {
  name: string;
  date: string;
  time: string;
}

let appointments: Appointment[] = [];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    const newAppointment = req.body as Appointment;
    appointments.push(newAppointment);
    res.status(201).json(newAppointment);
  } else {
    res.setHeader('Allow', ['POST']);
    res.status(405).end('Method Not Allowed');
  }
}



