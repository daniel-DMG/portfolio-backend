# Portfolio Backend Server

A Node.js/Express backend for Daniel Mwangi's personal portfolio website.

## Features

- **Contact Form API** - Receive messages directly to your email
- **Message Storage** - All messages saved locally in JSON format
- **Projects API** - Manage portfolio projects dynamically
- **Email Notifications** - Get notified when someone contacts you

## Quick Start

### 1. Install Dependencies

```bash
cd server
npm install
```

### 2. Configure Email (Optional)

Edit the `.env` file and add your Gmail App Password:

```
EMAIL_USER=danielmwangi4658@gmail.com
EMAIL_PASS=your-app-password
```

**To get a Gmail App Password:**
1. Go to your Google Account → Security
2. Enable 2-Step Verification
3. Search for "App Passwords" in settings
4. Create a new app password for "Mail"
5. Use that 16-character password in EMAIL_PASS

### 3. Start the Server

```bash
npm start
```

The server will start on `http://localhost:3000`

## API Endpoints

### Contact Form
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/contact` | Submit contact form |
| GET | `/api/messages` | Get all messages |
| PUT | `/api/messages/:id/read` | Mark message as read |
| DELETE | `/api/messages/:id` | Delete a message |

### Projects
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/projects` | Get all projects |
| POST | `/api/projects` | Add new project |
| PUT | `/api/projects/:id` | Update project |
| DELETE | `/api/projects/:id` | Delete project |

## Example Usage

### Submit Contact Form
```javascript
fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        name: 'John Doe',
        email: 'john@example.com',
        message: 'Hello, I would like to work with you!'
    })
});
```

## Folder Structure

```
personal portfolio/
├── server/
│   ├── server.js          # Main server file
│   ├── package.json       # Dependencies
│   ├── .env              # Environment variables
│   └── data/
│       ├── messages.json  # Stored messages
│       └── projects.json  # Stored projects
├── index.html            # Frontend
├── css/
│   └── styles.css
├── js/
│   ├── script.js
│   └── projects.js
└── images/
```

## Running in Production

For production, consider:
1. Using PM2 for process management
2. Setting up proper environment variables
3. Using a proper database instead of JSON files
4. Adding SSL/HTTPS

```bash
# Install PM2 for production
npm install -g pm2
pm2 start server.js
```

## Support

For issues or questions, contact: danielmwangi4658@gmail.com

