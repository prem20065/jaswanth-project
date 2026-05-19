# Support Ticket Classifier

An AI-powered Support Ticket Classification SaaS web application. Built with React.js, Tailwind CSS, Python/Node Express, and OpenAI API.

## Features

- **Authentication**: JWT-based login/register system.
- **Dashboard**: Modern analytics dashboard with charts.
- **Ticket Classification**: AI classification (Billing, Technical Issue, Account, General Inquiry) with Priorities.
- **Bulk Upload**: Classify multiple tickets at once.
- **OpenAI Integration**: Automatically uses OpenAI for smart classification.

## Folder Structure

```
├── backend/
│   ├── controllers/      # Route logic
│   ├── middleware/       # JWT Auth and other middleware
│   ├── models/           # Mongoose schemas
│   ├── routes/           # API routes
│   ├── services/         # OpenAI integration
│   ├── .env.example      # Environment variables template
│   ├── server.js         # Entry point
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/   # Reusable UI components
    │   ├── pages/        # Page views (Dashboard, Auth, etc)
    │   ├── App.tsx       # Main router
    │   └── main.tsx      # Entry point
    ├── tailwind.config.js
    └── package.json
```

## Setup Instructions

### Backend Setup

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and fill in your keys:
   ```bash
   cp .env.example .env
   ```
4. Start the server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```

## API Endpoints

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Authenticate user
- `POST /api/tickets/classify` - Classify a new ticket
- `POST /api/tickets/bulk-classify` - Bulk classify tickets
- `GET /api/tickets` - Retrieve tickets
- `DELETE /api/tickets/:id` - Delete a ticket

## Deployment Steps

1. **Frontend**: Deploy `frontend/` to Vercel. Connect your GitHub repository and set the framework to "Vite".
2. **Backend**: Deploy `backend/` to Render. Provide the `MONGODB_URI` and `OPENAI_API_KEY` in Render environment variables.
3. **Database**: Use MongoDB Atlas to host your database. Make sure to whitelist IP addresses for production.

---
![Screenshot Placeholder](/assets/screenshot1.png)
![Screenshot Placeholder](/assets/screenshot2.png)
