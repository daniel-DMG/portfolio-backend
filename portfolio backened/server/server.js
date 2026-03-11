// ============================================
// Daniel Mwangi Portfolio - Backend Server
// ============================================

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files from the parent directory (frontend)
app.use(express.static(path.join(__dirname, '..')));

// Data file paths
const MESSAGES_FILE = path.join(__dirname, 'data', 'messages.json');
const PROJECTS_FILE = path.join(__dirname, 'data', 'projects.json');

// Ensure data directory exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize data files if they don't exist
if (!fs.existsSync(MESSAGES_FILE)) {
    fs.writeFileSync(MESSAGES_FILE, JSON.stringify([], null, 2));
}
if (!fs.existsSync(PROJECTS_FILE)) {
    const defaultProjects = [
        {
            id: 1,
            title: "Asset Management System",
            category: "Full Stack Development",
            description: "A system designed to monitor device health (Laptops, PCs) and hardware functionality.",
            image: "images/project-AMS.jpg",
            tech: ["HTML", "Node.js", "Python", "CSS"],
            liveLink: "https://daniel-aims.netlify.app/",
            githubLink: "#",
            results: {
                value1: "50+",
                label1: "Devices",
                value2: "60%",
                label2: "Efficiency"
            }
        }
    ];
    fs.writeFileSync(PROJECTS_FILE, JSON.stringify(defaultProjects, null, 2));
}

// ============================================
// Email Transporter Configuration
// ============================================
const createTransporter = () => {
    return nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER || 'danielmwangi4658@gmail.com',
            pass: process.env.EMAIL_PASS || 'your-app-password'
        }
    });
};

// ============================================
// Contact Form Routes
// ============================================

// POST - Submit contact form
app.post('/api/contact', async (req, res) => {
    try {
        const { name, email, message } = req.body;

        // Validate input
        if (!name || !email || !message) {
            return res.status(400).json({ 
                success: false, 
                message: 'Please fill in all fields' 
            });
        }

        // Save message to file
        const messages = JSON.parse(fs.readFileSync(MESSAGES_FILE, 'utf8'));
        const newMessage = {
            id: Date.now(),
            name,
            email,
            message,
            date: new Date().toISOString(),
            read: false
        };
        messages.unshift(newMessage);
        fs.writeFileSync(MESSAGES_FILE, JSON.stringify(messages, null, 2));

        // Send email notification
        try {
            const transporter = createTransporter();
            await transporter.sendMail({
                from: process.env.EMAIL_USER || 'danielmwangi4658@gmail.com',
                to: process.env.EMAIL_USER || 'danielmwangi4658@gmail.com',
                subject: `Portfolio Contact: ${name}`,
                html: `
                    <h2>New Contact Form Submission</h2>
                    <p><strong>Name:</strong> ${name}</p>
                    <p><strong>Email:</strong> ${email}</p>
                    <p><strong>Message:</strong></p>
                    <p>${message}</p>
                    <hr>
                    <p><small>Sent from your portfolio website</small></p>
                `
            });
        } catch (emailError) {
            console.log('Email sending failed (will still save message):', emailError.message);
        }

        res.json({ 
            success: true, 
            message: 'Message sent successfully!' 
        });
    } catch (error) {
        console.error('Contact form error:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to send message. Please try again.' 
        });
    }
});

// GET - Get all messages (admin)
app.get('/api/messages', (req, res) => {
    try {
        const messages = JSON.parse(fs.readFileSync(MESSAGES_FILE, 'utf8'));
        res.json({ success: true, messages });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Failed to load messages' });
    }
});

// PUT - Mark message as read
app.put('/api/messages/:id/read', (req, res) => {
    try {
        const messages = JSON.parse(fs.readFileSync(MESSAGES_FILE, 'utf8'));
        const index = messages.findIndex(m => m.id === parseInt(req.params.id));
        
        if (index !== -1) {
            messages[index].read = true;
            fs.writeFileSync(MESSAGES_FILE, JSON.stringify(messages, null, 2));
            res.json({ success: true });
        } else {
            res.status(404).json({ success: false, message: 'Message not found' });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: 'Failed to update message' });
    }
});

// DELETE - Delete a message
app.delete('/api/messages/:id', (req, res) => {
    try {
        let messages = JSON.parse(fs.readFileSync(MESSAGES_FILE, 'utf8'));
        messages = messages.filter(m => m.id !== parseInt(req.params.id));
        fs.writeFileSync(MESSAGES_FILE, JSON.stringify(messages, null, 2));
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Failed to delete message' });
    }
});

// ============================================
// Projects Routes
// ============================================

// GET - Get all projects
app.get('/api/projects', (req, res) => {
    try {
        const projects = JSON.parse(fs.readFileSync(PROJECTS_FILE, 'utf8'));
        res.json({ success: true, projects });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Failed to load projects' });
    }
});

// POST - Add new project
app.post('/api/projects', (req, res) => {
    try {
        const projects = JSON.parse(fs.readFileSync(PROJECTS_FILE, 'utf8'));
        const newProject = {
            id: Date.now(),
            ...req.body
        };
        projects.push(newProject);
        fs.writeFileSync(PROJECTS_FILE, JSON.stringify(projects, null, 2));
        res.json({ success: true, project: newProject });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Failed to add project' });
    }
});

// PUT - Update project
app.put('/api/projects/:id', (req, res) => {
    try {
        const projects = JSON.parse(fs.readFileSync(PROJECTS_FILE, 'utf8'));
        const index = projects.findIndex(p => p.id === parseInt(req.params.id));
        
        if (index !== -1) {
            projects[index] = { ...projects[index], ...req.body };
            fs.writeFileSync(PROJECTS_FILE, JSON.stringify(projects, null, 2));
            res.json({ success: true, project: projects[index] });
        } else {
            res.status(404).json({ success: false, message: 'Project not found' });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: 'Failed to update project' });
    }
});

// DELETE - Delete project
app.delete('/api/projects/:id', (req, res) => {
    try {
        let projects = JSON.parse(fs.readFileSync(PROJECTS_FILE, 'utf8'));
        projects = projects.filter(p => p.id !== parseInt(req.params.id));
        fs.writeFileSync(PROJECTS_FILE, JSON.stringify(projects, null, 2));
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Failed to delete project' });
    }
});

// ============================================
// Serve Frontend
// ============================================

// Serve index.html for root
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'index.html'));
});

// ============================================
// Start Server
// ============================================

app.listen(PORT, () => {
    console.log(`\n🚀 Portfolio Server Running!`);
    console.log(`   Local: http://localhost:${PORT}`);
    console.log(`   Backend API: http://localhost:${PORT}/api\n`);
});

