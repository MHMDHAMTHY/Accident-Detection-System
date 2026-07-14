# SLTB SafeTrack AI

**AI Powered Smart Bus Safety & Fleet Management System**

By Sri Lanka Transport Board (SLTB)

---

## 📋 Project Overview

SLTB SafeTrack AI is an intelligent transportation management system designed for the Sri Lanka Transport Board. This repository contains the **frontend loading/splash screen** built with React.js.

The splash screen features:
- Animated loading progress bar with realistic, non-linear progression
- Hero section with background image overlay
- Feature cards highlighting system capabilities
- Glassmorphism authorized access card
- Automatic redirect to the login page after loading completes

---

## 🛠 Technology Stack

| Layer      | Technology           |
|------------|----------------------|
| Frontend   | React.js (Vite)      |
| Routing    | React Router DOM     |
| Styling    | CSS + Bootstrap 5.3  |
| Icons      | Bootstrap Icons      |
| Font       | Google Fonts (Poppins) |
| Backend    | Python *(future)*    |
| Database   | MySQL *(future)*     |

---

## 📁 Folder Structure

```
src/
├── assets/
│   └── images/
│       ├── logo.png
│       └── background.jpg
├── components/
│   ├── layout/
│   │   ├── Header.jsx
│   │   └── Footer.jsx
│   └── loading/
│       ├── LoadingScreen.jsx
│       ├── ProgressBar.jsx
│       ├── FeatureCards.jsx
│       └── AuthorizedAccessCard.jsx
├── pages/
│   └── Login.jsx
├── routes/
│   └── AppRoutes.jsx
├── styles/
│   └── LoadingScreen.css
├── App.jsx
└── main.jsx
```

---

## 🚀 Installation

```bash
# Clone the repository
git clone <repository-url>
cd "Final project"

# Install dependencies
npm install

# Start the development server
npm run dev
```

---

## 📝 Notes

- The **Login page** is a placeholder and will be implemented later.
- **Backend (Python)** and **Database (MySQL)** will be integrated in future phases.
- Place your logo and background images in `src/assets/images/`.

---

## 📄 License

© 2025 Sri Lanka Transport Board. All Rights Reserved.
