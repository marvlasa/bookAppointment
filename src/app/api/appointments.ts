import type { NextApiRequest, NextApiResponse } from 'next';

interface Appointment {
  name: string;
  date: string;
  time: string;
}

let appointments: Appointment[] = [];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    const newAppointment = req.body as Appointment; // esto esta raro, que llega a esta altura en req.body?
    appointments.push(newAppointment); // esto no hace nada
    res.status(201).json(newAppointment); // aca le devolver lo mismo que le estas enviando
  } else {
    res.setHeader('Allow', ['POST']); // para que esto?
    res.status(405).end('Method Not Allowed'); // que es el end?
  }
}
