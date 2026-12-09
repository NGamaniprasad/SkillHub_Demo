# 🎓 SkillHub – Online Learning Platform

SkillHub is a modern, responsive, frontend-only learning platform built using React.js and Vite. It demonstrates interactive UI development, course filtering, form validation, third-party API integration, environment configuration and cloud deployment.

## ✨ Features

- Modern and colourful user interface
- Responsive desktop, tablet and mobile design
- Animated hero section
- Interactive course cards
- Real-time course search
- Category-based course filtering
- Course details popups
- About Us section
- Contact Us form
- Formspree email integration
- Form validation
- Loading, success and error handling
- Cookie preference management
- Browser Local Storage
- Terms of Use
- Privacy Policy
- Cookie Policy
- Dynamic copyright year
- Vercel deployment support

## 🛠️ Technology Stack

| Technology | Purpose |
|------------|---------|
| React.js | Frontend development |
| Vite | Development and build tool |
| JavaScript ES6+ | Application logic |
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| Fetch API | API communication |
| Formspree | Contact form processing |
| Local Storage | Cookie preference management |
| Git | Version control |
| GitHub | Source code management |
| Vercel | Cloud deployment |

## 📁 Project Structure

```text
SkillHub_Demo/
│
├── public/
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .env
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## 🚀 Getting Started

### 1. Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Git
- Visual Studio Code

### 2. Clone the Repository

```bash
git clone https://github.com/NGamaniprasad/SkillHub_Demo.git
```

### 3. Navigate to the Project

```bash
cd SkillHub_Demo
```

### 4. Install Dependencies

```bash
npm install
```

## 🔐 Environment Variables

Create a `.env` file in the project root directory.

```env
VITE_FORMSPREE_URL=https://formspree.io/f/YOUR_FORM_ID
```

Replace `YOUR_FORM_ID` with your actual Formspree form ID.

Access the environment variable in React:

```javascript
const FORM_URL = import.meta.env.VITE_FORMSPREE_URL;
```

Create a `.env.example` file containing the placeholder configuration.

Make sure `.gitignore` contains:

```gitignore
node_modules/
dist/
.env
.env.*
!.env.example
```

Note: VITE_ environment variables are exposed to the browser. Never store passwords, database credentials or private API keys in them.

## ▶️ Run the Application

```bash
npm run dev
```

Open the URL displayed in your terminal:

```text
http://localhost:5173
```

## 📧 Formspree Integration

SkillHub uses Formspree to process contact form submissions without requiring a custom backend server.

### Contact Form Fields

- Full Name
- Email Address
- Subject
- Message

### Contact Form Workflow

```mermaid
flowchart TD
    A[User fills contact form] --> B[React state]
    B --> C[Form validation]
    C --> D[Fetch API POST request]
    D --> E[Formspree API]
    E --> F[Email notification]
    E --> G[Formspree dashboard]
    E --> H[HTTP response]
    H --> I[Success or error message]
```

### Formspree Configuration

1. Visit https://formspree.io/
2. Create an account.
3. Verify your email address.
4. Create a new form.
5. Copy the generated endpoint.
6. Add the endpoint to the `.env` file.
7. Restart the Vite development server.
8. Submit a test message.
9. Verify the submission in your Formspree dashboard and email inbox.

## 🍪 Cookie Preference Management

The application uses browser Local Storage to remember user privacy preferences.

```javascript
localStorage.setItem("cookieConsent", "accepted");
```

Read the stored preference:

```javascript
localStorage.getItem("cookieConsent");
```

Users can manage their preferences through the website footer.

The application does not implement advertising or analytics cookies.

## 📦 Production Build

Generate an optimized production build:

```bash
npm run build
```

Vite generates production-ready files inside the `dist` directory.

Test the production build locally:

```bash
npm run preview
```

## ☁️ Vercel Deployment

### Deployment Steps

1. Push the project to GitHub.
2. Visit https://vercel.com/
3. Sign in using GitHub.
4. Click Add New Project.
5. Import the SkillHub_Demo repository.
6. Configure the build settings.
7. Add environment variables.
8. Click Deploy.
9. Test the deployed website and contact form.

### Build Configuration

| Configuration | Value |
|---------------|-------|
| Framework Preset | Vite |
| Root Directory | ./ |
| Build Command | npm run build |
| Output Directory | dist |
| Install Command | npm install |

### Vercel Environment Variable

Navigate to:

```text
Project → Settings → Environment Variables
```

Add:

```env
VITE_FORMSPREE_URL=https://formspree.io/f/YOUR_FORM_ID
```

Redeploy the application after changing environment variables.

## 🔄 CI/CD Deployment Workflow

```mermaid
flowchart TD
    A[Developer - VS Code] --> B[Git Add]
    B --> C[Git Commit]
    C --> D[Git Push]
    D --> E[GitHub Repository]
    E --> F[Vercel Build System]
    F --> G[Production Build]
    G --> H[Vercel CDN]
    H --> I[Live Website]
```

Once GitHub integration is configured, Vercel can automatically build and deploy the application whenever changes are pushed to the production branch.

## 💻 Available Commands

| Command | Description |
|---------|-------------|
| npm install | Install dependencies |
| npm run dev | Start development server |
| npm run build | Generate production build |
| npm run preview | Preview production build |
| git add . | Stage project changes |
| git commit | Commit changes |
| git push | Push changes to GitHub |

## 🎯 React Concepts Implemented

- Functional Components
- JSX
- React Hooks
- useState()
- State Management
- Event Handling
- Controlled Components
- Conditional Rendering
- List Rendering
- Array map()
- Array filter()
- Form Handling
- Form Validation
- Local Storage
- Fetch API
- Async/Await
- Error Handling
- Environment Variables

## 🔒 Privacy and Security

- Contact form submissions are processed through Formspree.
- Environment configuration is excluded from Git tracking.
- Input validation is implemented.
- Submit buttons are disabled during API requests.
- Error handling is implemented for failed requests.
- Cookie preferences are stored locally.
- No custom backend or database is required.
- Spam protection should be configured before public use.

## 🎓 Learning Objectives

This project was developed for hands-on practice in:

- React.js frontend development
- Responsive website design
- JavaScript ES6+
- Third-party REST API integration
- Environment variable configuration
- Browser storage
- Git and GitHub
- Production builds
- Vercel cloud deployment
- CI/CD workflows
- Website debugging

## 🔮 Future Enhancements

- User authentication
- Course enrollment
- Student dashboard
- Dark mode
- Favourite courses
- Dynamic course API integration
- Content Management System
- Firebase integration
- Backend and database integration

## 👨‍💻 Developer

**Prasad – Full Stack Developer**

### Technical Skills

- Java
- Spring Boot
- Python
- Django
- React.js
- JavaScript
- HTML5
- CSS3
- SQL
- MySQL
- REST APIs
- Git & GitHub

### Connect With Me

- GitHub: https://github.com/NGamaniprasad
- Portfolio: https://prasad-full-stack-dev.netlify.app/

## 📌 Disclaimer

SkillHub is a demonstration project created for educational and development practice. Course listings are illustrative and do not represent actual commercial courses, certifications or enrollment services.

## © Copyright

© 2026 SkillHub. All rights reserved.

Designed and Developed by Prasad.

---

⭐ If you like this project, consider giving the repository a star!

**Learn. Build. Grow. 🚀**
