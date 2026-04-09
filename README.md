# Movie Explorer App 🎬

![Movie Explorer Banner](assets/banner.png)

## 🌟 Overview
Movie Explorer is a modern, high-performance web application designed for cinematic discovery. Powered by the **TMDb API** and built with **React**, it offers a seamless experience for browsing trending titles, searching for favorites, and managing a personalized watchlist.

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![MUI](https://img.shields.io/badge/Material--UI-0081CB?style=for-the-badge&logo=material-ui&logoColor=white)](https://mui.com/)
[![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white)](https://axios-http.com/)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://movie-explorer-new.vercel.app)

---

## 🚀 Key Features

![Feature Preview](assets/preview.png)

- **🔍 Smart Discovery**: Explore trending, popular, and top-rated movies with ease.
- **🎯 Advanced Filtering**: Sort and filter movies by genre, release year, and rating.
- **🎥 Multimedia Rich**: View detailed movie information, including high-quality trailers via YouTube integration.
- **🔐 Secure Authentication**: Integrated Login and Registration system for personalized experiences.
- **⭐ Personalized Favorites**: Save your must-watch movies to a favorites list (persisted via LocalStorage).
- **🌓 Dynamic Themes**: Seamlessly toggle between Light and Dark modes for comfortable viewing.
- **📱 Ultra Responsive**: A fluid UI built with Material-UI that looks stunning on every device.

---

## 🛠️ Technology Stack

| Category | Technology |
| :--- | :--- |
| **Frontend** | React, Material-UI (MUI), React Router |
| **State Management** | React Context API |
| **API Integration** | TMDb API, Axios |
| **Persistence** | LocalStorage |
| **Environment** | Node.js, npm |

---

## ⚙️ Getting Started

### 1. Prerequisites
- Node.js (v16.x or higher)
- npm or yarn

### 2. Installation

Clone the repository and install dependencies:

```bash
# Clone the repo
git clone https://github.com/Yasmiwijethunga/Movie-explorer-new.git

# Navigate to project directory
cd Movie-explorer-new

# Install dependencies
npm install
```

### 3. Environment Setup

Create a `.env` file in the root directory and add your TMDb API key:

```env
REACT_APP_TMDB_API_KEY=your_api_key_here
```

### 4. Running the App

```bash
# Start development server
npm start
```

The app will be available at `http://localhost:3000`.

---

## 📂 Project Structure

```text
src/
├── api/          # TMDb & YouTube API services
├── components/   # Reusable UI components (Navbar, MovieCard, etc.)
├── context/      # Auth and Theme status management
├── Pages/        # Main application views (Home, Details, Profile)
├── App.jsx       # Routing and core logic
└── index.js      # Entry point
```

---

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## ✍️ Author
**Yasmi Wijethunga**
- [GitHub](https://github.com/Yasmiwijethunga)
- [GitLab](https://gitlab.com/yasmiwijethunga)

---
<p align="center">Made with ❤️ for Movie Lovers</p>