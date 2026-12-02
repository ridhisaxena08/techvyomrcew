"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const cors_1 = __importDefault(require("cors"));
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use(express_1.default.static(path_1.default.join(__dirname, '../public')));
const registrations = [];
app.get('/api/health', (_req, res) => {
    res.status(200).json({ status: 'active', timestamp: new Date() });
});
app.post('/api/register', (req, res) => {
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
        const newRegistration = {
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
    }
    catch (error) {
        res.status(500).json({ success: false, message: 'Server error processing registration.' });
    }
});
app.get('*', (_req, res) => {
    res.sendFile(path_1.default.join(__dirname, '../public/index.html'));
});
app.listen(PORT, () => {
    console.log(`===============================================`);
    console.log(`🚀 Hackathon 3D Server running locally on:`);
    console.log(`👉 http://localhost:${PORT}`);
    console.log(`===============================================`);
});
