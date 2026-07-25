# 🎬 Movie Discovery App

A React + TypeScript based Movie Discovery application that allows users to explore popular movies, search for movies, and view detailed information using the TMDB public API.

## ✨ Features

- Browse popular movies
- Search movies by title
- View movie posters
- View movie ratings
- View release dates
- View movie overview/details
- Light and dark theme toggle
- Responsive movie card layout
- Loading and error handling

## 🛠️ Technologies Used

- React
- TypeScript
- Vite
- React Router
- Context API
- Custom useFetch Hook
- TMDB API
- CSS

## 📂 Project Structure


src
│
├── components
│ ├── MovieCard.tsx
│ ├── MovieGrid.tsx
│ ├── SearchBar.tsx
│ ├── Loading.tsx
│ ├── ErrorMessage.tsx
│ └── MovieDetails.tsx
│
├── hooks
│ └── useFetch.ts
│
├── context
│ └── ThemeContext.tsx
│
├── services
│ └── api.ts
│
├── types
│ └── Movie.ts
│
├── App.tsx
└── main.tsx


## 🔌 API

This project uses the TMDB API to fetch movie information such as:

- Movie titles
- Posters
- Ratings
- Release dates
- Descriptions

## 🚀 Running the Project Locally

