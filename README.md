# Gyan Kunj Public School - MERN Stack Website

A modern, professional, and visually appealing 3D website for **Gyan Kunj Public School** built with the MERN stack.

## 🌟 Features

### Frontend
- ✅ Responsive and interactive 3D UI (React Three Fiber)
- ✅ Smooth animations and scroll effects
- ✅ Dark/Light mode toggle
- ✅ SEO-friendly structure
- ✅ Mobile-first design
- ✅ Professional color scheme

### Pages/Sections
1. 🏠 Home (3D Hero + CTA)
2. 📖 About the School
3. 💰 Fee Structure
4. 📅 Annual Calendar
5. 📚 Book List
6. 🖼️ Gallery (Images/Videos)
7. 📘 Syllabus
8. 📞 Contact Us (Google Maps)
9. 📋 Downloadable Forms
10. 👔 Principal's Message
11. 🏆 Student Achievements

### Special Features
- 🎯 Admissions Open Banner
- 💬 WhatsApp Quick Contact
- 🔐 Admin Panel with JWT Auth
- 📊 Content Management System
- 📱 Fully Responsive

### Backend
- 🔒 JWT-based Authentication
- 📦 MongoDB for data persistence
- 🛡️ CORS & Security middleware
- 📨 Contact form submissions
- 🎓 Admission inquiries

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/pushpanjal028/school-management.git
   cd school-management
   ```

2. **Setup Backend**
   ```bash
   cd server
   npm install
   cp .env.example .env
   # Edit .env with your MongoDB URI and JWT secret
   npm run dev
   ```

3. **Setup Frontend** (in a new terminal)
   ```bash
   cd client
   npm install
   npm run dev
   ```

4. **Access the application**
   - Frontend: `http://localhost:5173`
   - Backend: `http://localhost:5000`
   - Admin Panel: `http://localhost:5173/admin`

## 📁 Project Structure

```
school-management/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── scenes/         # 3D scenes (Three.js)
│   │   ├── hooks/          # Custom hooks
│   │   ├── store/          # Zustand state management
│   │   ├── services/       # API calls
│   │   ├── styles/         # Tailwind & CSS
│   │   └── App.jsx
│   └── package.json
│
├── server/                 # Node.js Backend
│   ├── src/
│   │   ├── models/         # MongoDB schemas
│   │   ├── routes/         # API routes
│   │   ├── controllers/    # Route handlers
│   │   ├── middleware/     # Auth, validation
│   │   ├── config/         # Database config
│   │   └── index.js
│   └── package.json
│
└── README.md
```

## 🔧 Configuration

### Environment Variables
Create `.env` file in server folder:
```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
NODE_ENV=development
```

## 📚 API Endpoints

### Public Routes
```
GET  /api/school/info          # School information
GET  /api/pages/home           # Home page data
GET  /api/pages/about          # About page
GET  /api/gallery              # Gallery items
GET  /api/documents            # Available documents
POST /api/contact              # Submit contact form
POST /api/admissions           # Submit admission inquiry
```

### Admin Routes (Protected)
```
POST   /api/admin/login        # Admin login
PUT    /api/admin/content      # Update content
POST   /api/admin/gallery      # Upload gallery images
PUT    /api/admin/documents    # Upload documents
GET    /api/admin/inquiries    # View submissions
DELETE /api/admin/inquiries/:id # Delete submission
```

## 🎨 Tech Stack

### Frontend
- React 18
- React Router v6
- Vite
- Three.js / React Three Fiber
- Tailwind CSS
- Zustand (State Management)
- Framer Motion (Animations)
- Axios (HTTP Client)

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (jsonwebtoken)
- Bcrypt (Password hashing)
- Multer (File uploads)
- Helmet (Security)

## 📱 Responsive Design

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🔐 Security Features

- ✅ JWT Authentication
- ✅ Password Hashing (Bcrypt)
- ✅ CORS Protection
- ✅ Helmet.js
- ✅ Input Validation
- ✅ Environment Variables
- ✅ Protected Routes

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
cd client
npm run build
# Deploy dist folder
```

### Backend (Render/Railway)
```bash
cd server
npm install
# Connect to MongoDB Atlas
# Deploy
```

## 📞 Support

For issues and questions, create an issue in the repository.

## 📄 License

MIT License - Feel free to use this project for personal or commercial purposes.

---

**Built with ❤️ for Gyan Kunj Public School**