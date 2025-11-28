# Resume Builder - CRUD Application

A full-stack Resume Builder application built with React, Vite, Tailwind CSS, React Router, Axios, and JSON-Server.

## Features

- ✅ **Create** new resumes with personal information, skills, education, and experience
- ✅ **Read** and view all resumes in a beautiful card layout
- ✅ **Update** existing resumes
- ✅ **Delete** resumes with confirmation
- ✅ **Preview** resumes in a professional format
- ✅ **Download** resumes as PDF
- ✅ Modern UI with Tailwind CSS
- ✅ Toast notifications for user feedback
- ✅ Responsive design

## Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM v6
- **HTTP Client**: Axios
- **Backend**: JSON-Server
- **Icons**: React Icons
- **Notifications**: React Toastify
- **PDF Export**: jsPDF + html2canvas

## Project Structure

```
resume-builder/
├── backend/
│   └── db.json              # JSON-Server database
├── src/
│   ├── pages/
│   │   ├── Home.jsx         # Home page with navigation
│   │   ├── AddResume.jsx    # Create new resume
│   │   ├── ResumeList.jsx   # List all resumes
│   │   ├── EditResume.jsx   # Edit existing resume
│   │   └── PreviewResume.jsx # Preview resume
│   ├── services/
│   │   └── api.js           # Axios API functions
│   ├── App.jsx              # Main app with routing
│   ├── main.jsx             # Entry point
│   └── index.css            # Tailwind imports
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Start JSON-Server (Backend)

Open a new terminal and run:

```bash
npm run server
```

This will start JSON-Server on `http://localhost:5000`

### 3. Start Development Server (Frontend)

In another terminal, run:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## API Endpoints

JSON-Server automatically creates these endpoints:

- `GET /resumes` - Get all resumes
- `GET /resumes/:id` - Get a single resume
- `POST /resumes` - Create a new resume
- `PUT /resumes/:id` - Update a resume
- `DELETE /resumes/:id` - Delete a resume

## Usage

1. **Home Page** (`/`): Navigate to add or view resumes
2. **Add Resume** (`/add`): Fill out the form to create a new resume
3. **Resume List** (`/list`): View all resumes, edit, delete, or preview
4. **Edit Resume** (`/edit/:id`): Update an existing resume
5. **Preview Resume** (`/preview/:id`): View formatted resume and download as PDF

## Available Scripts

- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run server` - Start JSON-Server backend

## Notes

- Make sure JSON-Server is running before using the app
- The backend data is stored in `backend/db.json`
- All form fields are required
- PDF download feature uses html2canvas to convert HTML to PDF

## License

This project is created for educational purposes.


