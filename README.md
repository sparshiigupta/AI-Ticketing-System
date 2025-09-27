# 🎫 AI-Powered Ticket System

A modern, full-stack ticket management system with AI-powered ticket triage, automated assignment, and intelligent routing. Built with React, Node.js, MongoDB, and enhanced with Inngest for background processing and Gemini AI for intelligent ticket analysis.

## ✨ Features

### 🤖 AI-Powered Ticket Triage
- **Automated Analysis**: Uses Google Gemini AI to analyze ticket content
- **Priority Detection**: Automatically categorizes tickets as low, medium, or high priority
- **Skill Matching**: Identifies required technical skills for each ticket
- **Helpful Notes**: Generates detailed technical guidance for moderators

### 🎯 Smart Assignment System
- **Auto-Assignment**: Automatically assigns tickets to moderators based on their skills
- **Role-Based Routing**: Routes tickets to admins when no matching moderators are available
- **Email Notifications**: Sends instant email alerts to assigned moderators

### 👥 User Management
- **Multi-Role System**: Supports Admin, Moderator, and User roles
- **Skill Tracking**: Users can have associated technical skills
- **Admin Panel**: Comprehensive user management interface

### 🎨 Modern UI/UX
- **Responsive Design**: Built with Tailwind CSS and DaisyUI
- **Real-time Updates**: Dynamic ticket status updates
- **Intuitive Interface**: Clean, modern design for all user types

### 🔄 Background Processing with Inngest
- **Event-Driven Architecture**: Fully asynchronous ticket processing pipeline
- **Reliable Job Processing**: Built-in retry logic and error handling
- **Step Functions**: Complex workflows broken into manageable steps
- **Real-time Monitoring**: Inngest dashboard for job tracking and debugging
- **Automatic Scaling**: Handles high-volume ticket processing efficiently
- **Function Isolation**: Each background task runs independently for better reliability

## 🛠️ Tech Stack

### Frontend
- **React 19** - Modern React with latest features
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **DaisyUI** - Beautiful component library
- **React Router** - Client-side routing
- **React Markdown** - Markdown rendering support

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database with Mongoose ODM
- **JWT** - JSON Web Tokens for authentication
- **bcrypt** - Password hashing
- **CORS** - Cross-origin resource sharing

### AI & Automation
- **Google Gemini AI** - Advanced AI ticket analysis and content understanding
- **Inngest** - Powerful background job processing and workflow orchestration
- **Mailtrap** - Professional email testing and delivery service
- **Nodemailer** - Email transport layer integration

## 📁 Project Structure

```
ticket-system/
├── backend/
│   ├── controllers/         # Route controllers
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API routes
│   ├── middlewares/        # Authentication middleware
│   ├── utils/              # Utility functions (AI, email)
│   ├── inngest/            # Background job functions
│   └── index.js            # Server entry point
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   └── main.jsx        # App entry point
│   └── public/             # Static assets
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- Google Gemini API key
- Email service credentials (for notifications)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ticket-system
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Environment Setup**
   
   Create a `.env` file in the backend directory:
   ```env
   # Database
   MONGO_URI=your_mongodb_connection_string
   
   # Authentication
   JWT_SECRET=your_jwt_secret_key
   
   # AI Integration
   GEMINI_API_KEY=your_google_gemini_api_key
   
   # Email Service (Mailtrap for development)
   EMAIL_HOST=sandbox.smtp.mailtrap.io
   EMAIL_PORT=2525
   EMAIL_USER=your_mailtrap_username
   EMAIL_PASS=your_mailtrap_password
   
   # Server
   PORT=3000
   ```

   Create a `.env` file in the frontend directory:
   ```env
   VITE_SERVER_URL=http://localhost:3000/api
   ```

### Running the Application

1. **Start the backend server**
   ```bash
   cd backend
   npm run dev
   ```

2. **Start Inngest development server** (in a new terminal)
   ```bash
   cd backend
   npm run inngest-dev
   ```

3. **Start the frontend development server** (in a new terminal)
   ```bash
   cd frontend
   npm run dev
   ```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000/api
- Inngest Dashboard: http://localhost:8288

## 📖 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/users` - Get all users (Admin only)
- `POST /api/auth/update-user` - Update user role/skills (Admin only)

### Tickets
- `GET /api/tickets` - Get all tickets
- `POST /api/tickets` - Create new ticket
- `GET /api/tickets/:id` - Get specific ticket
- `PUT /api/tickets/:id` - Update ticket status

### Inngest Events
- `ticket/create` - Triggered when a new ticket is created
- `user/signup` - Triggered when a new user signs up

## 🔧 Configuration

### User Roles
- **Admin**: Full system access, user management, all tickets
- **Moderator**: Assigned tickets, skill-based matching
- **User**: Create tickets, view own tickets

### Ticket Status Flow
1. **TODO** - Initial status when created
2. **IN_PROGRESS** - After AI analysis and assignment
3. **DONE** - When ticket is resolved

### AI Analysis Features (Powered by Google Gemini)
The AI analyzes each ticket and provides:
- **Intelligent Summarization**: Brief, accurate description of the issue using Gemini's advanced language understanding
- **Smart Priority Classification**: AI-driven priority assessment (low/medium/high) based on content analysis
- **Technical Guidance**: Detailed helpful notes with resources and troubleshooting steps
- **Skill Extraction**: Automatically identifies required technical skills from ticket content
- **Context Understanding**: Leverages Gemini's ability to understand complex technical issues and domain-specific language

### Inngest Workflow Architecture
The ticket processing pipeline uses Inngest's powerful step functions:

1. **Event Trigger**: `ticket/create` event fires when a new ticket is submitted
2. **Ticket Fetching**: Retrieves complete ticket data from database
3. **AI Processing**: Calls Gemini AI for intelligent analysis
4. **Auto-Assignment**: Matches moderators based on skills and availability
5. **Email Notification**: Sends assignment notification via Mailtrap
6. **Error Handling**: Built-in retry logic and failure recovery

### Email Integration with Mailtrap
- **Development Testing**: Mailtrap captures all emails in development for testing
- **Professional Templates**: Clean, branded email notifications
- **Delivery Tracking**: Monitor email delivery status and engagement
- **Safe Testing**: No risk of sending emails to real users during development
