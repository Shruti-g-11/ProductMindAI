# ProductMind AI - Product Insights Platform

A production-quality full-stack application for analyzing customer interviews, support tickets, survey responses, and product feedback to generate actionable product insights.

## 🚀 Project Overview

ProductMind AI is a hackathon project that provides a clean, scalable, professional SaaS platform for product teams to collect and analyze customer data. The application features:

- **React + Vite** frontend with responsive design
- **FastAPI** backend with SQLAlchemy ORM
- **Professional SaaS Layout** with sidebar navigation and top navbar
- **Clean white and blue theme** for professional appearance
- **Responsive mobile/tablet/desktop** design
- **Modular component architecture** ready for feature expansion

## 📁 Project Structure

### Root Files
```
├── main.py                 # FastAPI application entry point
├── config.py              # Configuration management
├── database.py            # SQLAlchemy setup and session management
├── models.py              # Database models (placeholder)
├── schemas.py             # Pydantic schemas for validation
├── requirements.txt       # Python dependencies
├── .env.example           # Example environment variables
├── package.json           # Frontend dependencies
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind CSS configuration
├── postcss.config.js      # PostCSS configuration
├── index.html             # HTML entry point
├── main.jsx               # React entry point
├── App.jsx                # Main App component with routing
├── index.css              # Global styles
├── api.js                 # Axios API service
├── Sidebar.jsx            # Navigation sidebar component
├── Navbar.jsx             # Top navbar component
├── SidebarLayout.jsx      # Layout wrapper component
└── [Page Components]      # Dashboard, Upload, Insights, Roadmap, AIChat, Settings
```

### Expected Directory Structure (for reference)

After setup, your project should be organized as:

```
ProductMindAI/
├── backend/
│   ├── api/               # API route handlers
│   ├── routers/           # Route definitions
│   ├── services/          # Business logic
│   ├── models/            # SQLAlchemy models
│   ├── schemas/           # Pydantic schemas
│   ├── database/          # Database configuration
│   ├── utils/             # Utility functions
│   ├── main.py
│   ├── config.py
│   ├── database.py
│   ├── models.py
│   ├── schemas.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/    # Reusable React components
│   │   ├── pages/         # Page components
│   │   ├── layouts/       # Layout components
│   │   ├── services/      # API service layer
│   │   ├── hooks/         # Custom React hooks
│   │   ├── utils/         # Utility functions
│   │   ├── assets/        # Images, fonts, etc.
│   │   ├── main.jsx
│   │   ├── App.jsx
│   │   └── index.css
│   ├── public/            # Static files
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── index.html
│
├── README.md
├── .env.example
└── .gitignore
```

**Note:** Files are created in the root directory due to workspace constraints. Move them to the proper directory structure as shown above for production.

## 🔧 Technology Stack

### Backend
- **FastAPI** - Modern Python web framework
- **Uvicorn** - ASGI server
- **SQLAlchemy** - SQL toolkit and ORM
- **Pydantic** - Data validation
- **Python 3.8+**

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **Recharts** - Charting library
- **Lucide React** - Icon library

## 📋 Features

### Dashboard
- Overview of key metrics
- Quick access to main features
- Getting started guide

### Upload
- Drag-and-drop file upload interface
- Support for multiple file types (PDF, DOCX, TXT, CSV, MP3, WAV)
- File type documentation

### Insights
- AI-generated insights display
- Feature requests
- Pain points analysis
- User sentiment
- Market trends

### Roadmap
- Development timeline
- Feature planning
- Status tracking

### AI Chat
- Interactive chat interface
- Ask questions about insights
- Real-time responses

### Settings
- Account management
- Notifications
- Privacy & security
- Data management

## 🚀 Getting Started

### Prerequisites
- Python 3.8 or higher
- Node.js 16 or higher
- npm or yarn

### Backend Setup

1. **Install Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Create `.env` file** (copy from `.env.example`):
   ```bash
   cp .env.example .env
   ```

3. **Update `.env` with your settings** (optional):
   ```
   BACKEND_PORT=8000
   DATABASE_URL=sqlite:///./productmind.db
   ENVIRONMENT=development
   ```

4. **Run the FastAPI server:**
   ```bash
   python main.py
   ```
   
   Or use uvicorn directly:
   ```bash
   uvicorn main:app --reload --port 8000
   ```

The backend will be available at: `http://localhost:8000`
- API docs: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

### Frontend Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create `.env` file** with API URL (optional - defaults to localhost:8000):
   ```
   VITE_API_URL=http://localhost:8000
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

The frontend will be available at: `http://localhost:5173`

### Running Both Servers (Development)

**Terminal 1 - Backend:**
```bash
python main.py
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

Both servers will now communicate with each other. The frontend automatically connects to the backend API.

## 🔄 API Endpoints

### Currently Implemented
- `GET /` - Health check endpoint
- `GET /api` - API root with endpoint documentation

**Response:**
```json
{
  "message": "ProductMind API Running",
  "status": "ok",
  "version": "1.0.0"
}
```

### Future Endpoints (To Be Implemented)
- `POST /api/upload` - Upload files for analysis
- `GET /api/insights` - Get generated insights
- `GET /api/feedback` - Get feedback items
- `POST /api/chat` - Chat with AI assistant
- `GET /api/user/settings` - Get user settings

## 🎨 Design System

### Colors
- **Primary Blue:** `#2563eb`
- **Secondary Blue:** `#1e40af`
- **White:** `#ffffff`
- **Light Gray:** `#f8f9fa`
- **Dark Gray:** `#333333`

### Components
- **Sidebar:** Fixed left navigation (collapsible on mobile)
- **Navbar:** Top header with user profile
- **Cards:** White background with subtle shadow
- **Buttons:** Blue primary action buttons with hover states

## 🔐 Security Notes

- CORS is enabled for local development
- Database connection strings should be environment variables
- Add authentication before production deployment
- API keys and secrets should never be committed

## 📦 Building for Production

### Backend
```bash
# The FastAPI app is ready for production
# Deploy using:
gunicorn main:app --workers 4 --worker-class uvicorn.workers.UvicornWorker
```

### Frontend
```bash
npm run build
```
Output will be in the `dist` directory. Deploy to any static hosting service.

## 🧪 Development Workflow

1. **Backend development:**
   - Add routes in FastAPI
   - Define models in `models.py`
   - Create schemas in `schemas.py`

2. **Frontend development:**
   - Create components in appropriate folders
   - Use Axios API service for backend calls
   - Add routes to React Router in `App.jsx`

3. **Styling:**
   - Use Tailwind utility classes
   - Follow the color system
   - Maintain responsive design

## 📝 Environment Variables

### Backend (.env)
```
BACKEND_PORT=8000                           # Server port
DATABASE_URL=sqlite:///./productmind.db    # Database connection string
ENVIRONMENT=development                     # Environment type
ALLOWED_ORIGINS=http://localhost:3000,...  # CORS allowed origins
DATABASE_ECHO=True                          # SQL query logging
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:8000         # Backend API URL
```

## 🤝 Contributing

This is a hackathon project. For contributions:
1. Follow the existing code structure
2. Maintain component modularity
3. Use consistent naming conventions
4. Test API endpoints before committing

## 📄 License

This project is for educational and hackathon purposes.

## 🎯 Next Steps

1. **Set up the directory structure** as shown above
2. **Install dependencies** for both backend and frontend
3. **Run both servers** in separate terminals
4. **Navigate to dashboard** at `http://localhost:5173`
5. **Test the API connection** - you should see the status indicator update
6. **Start implementing** features for your hackathon!

## ✅ Checklist for Local Setup

- [ ] Copied files to proper directories (backend/, frontend/)
- [ ] Installed Python dependencies: `pip install -r requirements.txt`
- [ ] Installed Node dependencies: `npm install`
- [ ] Created `.env` file from `.env.example` (optional)
- [ ] Backend running on `http://localhost:8000`
- [ ] Frontend running on `http://localhost:5173`
- [ ] Can see all 6 pages in navigation (Dashboard, Upload, Insights, Roadmap, AI Chat, Settings)
- [ ] Backend health check shows status indicator
- [ ] Ready to add features!

## 📞 Support

For issues or questions:
1. Check the [FastAPI documentation](https://fastapi.tiangolo.com/)
2. Check the [React documentation](https://react.dev/)
3. Review the existing component structure
4. Test API endpoints using FastAPI docs at `/docs`

---

**Happy Hacking! 🚀**
