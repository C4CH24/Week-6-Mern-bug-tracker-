MERN Bug Tracker
A comprehensive bug tracking application built with the MERN stack (MongoDB, Express.js, React, Node.js), featuring extensive testing and debugging implementations.

🚀 Features
Report Bugs: Create detailed bug reports with steps to reproduce

Track Status: Monitor bug status (Open, In Progress, Resolved)

Priority Management: Set priority levels (Low, Medium, High, Critical)

Environment Tracking: Record OS, browser, and version information

CRUD Operations: Full Create, Read, Update, Delete functionality

Responsive Design: Works on desktop and mobile devices

Error Handling: Comprehensive error boundaries and validation

Testing Suite: Unit, integration, and end-to-end tests

🛠️ Tech Stack
Frontend
React 18 - UI framework

CSS3 - Styling and responsive design

React Testing Library - Component testing

Cypress - End-to-end testing

Backend
Node.js - Runtime environment

Express.js - Web framework

MongoDB - Database

Mongoose - ODM for MongoDB

Jest - Testing framework

Supertest - HTTP assertion testing

📋 Prerequisites
Node.js (v18 or higher)

MongoDB (local installation or Atlas account)

npm or yarn

🏗️ Installation
1. Clone the Repository
bash
git clone <your-repository-url>
cd mern-bug-tracker
2. Backend Setup
bash
cd server
npm install
Create .env file in server directory:

env
MONGODB_URI=mongodb://localhost:27017/bug-tracker
PORT=5000
NODE_ENV=development
3. Frontend Setup
bash
cd ../client
npm install
Create .env file in client directory:

env
REACT_APP_API_URL=http://localhost:5000/api
🚀 Running the Application
Start Backend Server
bash
cd server
npm run dev
Server will run on http://localhost:5000

Start Frontend Development Server
bash
cd client
npm start
Application will open in browser at http://localhost:3000

🧪 Testing
Backend Tests
bash
cd server
npm test              # Run all tests
npm run test:watch    # Run tests in watch mode
npm run test:coverage # Run tests with coverage report
npm run test:unit     # Run unit tests only
npm run test:integration # Run integration tests only
Frontend Tests
bash
cd client
npm test              # Run React component tests
npm run test:coverage # Run tests with coverage
npm run e2e           # Run Cypress E2E tests
npm run e2e:headless  # Run Cypress in headless mode

🐛 Debugging Features
Intentional Bugs for Practice
The application includes intentional bugs for debugging practice:

Backend: Missing status validation in bug controller

Frontend: Missing reporter validation in form component

Model: Undefined variable in Mongoose schema method

Debugging Tools
React DevTools for component inspection

Redux DevTools for state management

Chrome DevTools for JavaScript debugging

Node.js Inspector for server-side debugging

Console logging with debug levels

📁 Project Structure
text
mern-bug-tracker/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── tests/          # Frontend tests
│   │   └── App.js         # Main application
│   ├── cypress/           # E2E tests
│   └── package.json
├── server/                 # Express backend
│   ├── src/
│   │   ├── controllers/    # Route handlers
│   │   ├── models/         # Mongoose models
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Custom middleware
│   │   └── app.js         # Express app
│   ├── tests/              # Backend tests
│   └── package.json
├── screenshots/            # Application screenshots
└── README.md
📸 Screenshots
Application Overview

![Home screen](./screenshots/Home%20screen.png)

Main dashboard showing the bug reporting form and bug list

Bug Creation Form

![Bug creation form](./screenshots/Blog%201%20creation.png)

Form for reporting new bugs with all required fields and validation

Creation Success

![Creation success](./screenshots/Blog%20Creation%20Success.png)

Confirmation message shown after a successful bug report submission

🔧 API Endpoints
Method	Endpoint	Description
GET	/api/health	Server health check
GET	/api/bugs	Get all bugs
POST	/api/bugs	Create new bug
GET	/api/bugs/:id	Get single bug
PUT	/api/bugs/:id	Update bug
DELETE	/api/bugs/:id	Delete bug

🎯 Usage Examples
Creating a Bug
json
{
  "title": "Login Button Not Working",
  "description": "The login button does nothing when clicked on mobile",
  "reporter": "John Doe",
  "priority": "high",
  "status": "open",
  "stepsToReproduce": [
    "Open app on mobile",
    "Enter credentials",
    "Click login button"
  ],
  "environment": {
    "os": "iOS",
    "browser": "Safari",
    "version": "16.0"
  }
}
🐛 Common Issues & Solutions
MongoDB Connection Issues
bash
# Start MongoDB service (Windows)
net start MongoDB

# Check if MongoDB is running
netstat -an | findstr :27017
CORS Errors
Ensure backend CORS is configured

Verify frontend API URL in environment variables

Test Failures
Run tests in watch mode for detailed output

Check test environment setup

📊 Testing Strategy
Test Coverage Goals
Unit Tests: 70%+ coverage for individual functions

Integration Tests: API endpoints and database interactions

E2E Tests: Complete user workflows

Testing Tools Used
Jest: JavaScript testing framework

React Testing Library: React component testing

Supertest: HTTP endpoint testing

Cypress: End-to-end testing

MongoDB Memory Server: In-memory database for testing

🔍 Debugging Techniques
Frontend Debugging
Use React DevTools browser extension

Check browser console for errors

Use React error boundaries

Inspect network requests

Backend Debugging
Use Node.js inspector: node --inspect src/server.js

Check server logs

Use Postman for API testing

MongoDB Compass for database inspection

🤝 Contributing
Fork the repository

Create a feature branch

Write tests for new functionality

Ensure all tests pass

Submit a pull request

📝 License
This project is licensed under the MIT License.

🙏 Acknowledgments
Built as part of PLP Academy MERN Stack curriculum

Testing and debugging best practices implementation

Comprehensive error handling patterns

Happy Bug Tracking!