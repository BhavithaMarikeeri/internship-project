# Internship Finder Application

This is a full-stack application for finding and managing internships, with a React frontend and Node.js/Express backend.

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)
- MongoDB (Atlas or local instance)

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd internship-project
   ```

2. **Set up the backend**
   ```bash
   cd internship-backend
   npm install
   cp .env.example .env  # Update with your MongoDB URI and other settings
   ```

3. **Set up the frontend**
   ```bash
   cd ../internship-frontend
   npm install
   cp .env.example .env  # Update with your API URL
   ```

## Development

1. **Start the backend**
   ```bash
   cd internship-backend
   npm run dev
   ```
   The backend will be available at `http://localhost:5000`

2. **Start the frontend**
   ```bash
   cd internship-frontend
   npm start
   ```
   The frontend will be available at `http://localhost:3000`

## Production Deployment

1. **Build and deploy**
   ```bash
   # Install Node.js dependencies
   npm install -g npm
   
   # Run the deployment script
   node deploy.js
   ```
   This will:
   - Install frontend dependencies
   - Build the React app for production
   - Install backend dependencies
   - Start the production server

   The application will be available at `http://localhost:5000`

## Environment Variables

### Backend (`.env` in `internship-backend`)
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NODE_ENV=production
```

### Frontend (`.env` in `internship-frontend`)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Project Structure

```
internship-project/
├── internship-backend/     # Backend API (Node.js/Express)
│   ├── models/            # Database models
│   ├── routes/            # API routes
│   ├── middleware/        # Custom middleware
│   ├── utils/             # Utility functions
│   ├── server.js          # Main server file
│   └── package.json       # Backend dependencies
│
└── internship-frontend/   # Frontend (React)
    ├── public/            # Static files
    ├── src/               # React source code
    └── package.json       # Frontend dependencies
```

## Available Scripts

- `node deploy.js` - Build and start the production server
- `cd internship-backend && npm run dev` - Start backend in development mode
- `cd internship-frontend && npm start` - Start frontend development server
