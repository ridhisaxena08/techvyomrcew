import express, { Request, Response } from 'express';
import path from 'path';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));

interface Registration {
  id: string;
  fullName: string;
  email: string;
  teamName: string;
  track: string;
  github: string;
  registeredAt: Date;
}

const registrations: Registration[] = [];

app.get('/api/health', (_req: Request, res: Response) => {
  res.status(200).json({ status: 'active', timestamp: new Date() });
});

app.post('/api/register', (req: Request, res: Response): void => {
  try {
    const { fullName, email, teamName, track, github } = req.body;

    if (!fullName || !email) {
      res.status(400).json({ success: false, message: 'Name and Email are mandatory.' });
      return;
    }

    const existing = registrations.find((r) => r.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      res.status(409).json({ success: false, message: 'This email is already registered!' });
      return;
    }

    const newRegistration: Registration = {
      id: `HACK-${Date.now().toString(36).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
      fullName,
      email,
      teamName: teamName || 'Solo Hacker',
      track: track || 'Open Track',
      github: github || 'N/A',
      registeredAt: new Date()
    };

    registrations.push(newRegistration);
    res.status(201).json({
      success: true,
      message: 'Registration successful!',
      data: { registrationId: newRegistration.id }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error processing registration.' });
  }
});

app.get('*', (_req: Request, res: Response) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

app.listen(PORT, () => {
  console.log(`===============================================`);
  console.log(`🚀 Hackathon 3D Server running locally on:`);
  console.log(`👉 http://localhost:${PORT}`);
  console.log(`===============================================`);
});