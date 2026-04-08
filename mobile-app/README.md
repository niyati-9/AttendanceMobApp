# CV Super App (Expo)

This folder contains a complete Expo-based mobile application built as a Super App shell. It includes multiple module entries and one converted module based on the existing attendance web repository.

## Features
- Home screen with multiple project/module cards
- Separate navigation for each module
- Attendance module integrated with the existing backend API concepts
- User authentication screens (login/signup)
- Attendance dashboard, attendance list, manual mark screens
- Automatic backend connection from app configuration
- Clean modular architecture with reusable components

## Project Structure
- `App.js` – main entry point
- `navigation/` – app navigation stacks
- `screens/` – global app screens
- `modules/Attendance/` – attendance module screens and services
- `components/` – reusable UI components
- `services/` – API and auth integration
- `.env.example` – env var template

## Setup
1. Copy `.env.example` to `.env` and set `API_URL` to your deployed backend base URL:
   ```bash
   cd mobile-app
   copy .env.example .env
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Expo development server:
   ```bash
   npm start
   ```
4. Open the app on a simulator or device using Expo Go.

## Backend assumptions
- The backend exposes mobile-friendly auth endpoints at `/api/auth/login/`, `/api/auth/signup/`, and `/api/auth/logout/`.
- The attendance API endpoints are available at `/api/dashboard/`, `/api/attendance/`, and `/api/attendance/mark/`.
- The app restores the saved auth token from secure storage and uses it automatically for protected attendance requests.
- For local emulator testing, set `API_URL` to `http://10.0.2.2:8000` for Android emulator or your machine's local IP for physical devices.

## Notes
- No camera, face recognition, or QR scanning features are included.
- The app is designed for user-side functionality only.
- If the backend does not already support auth APIs, a minimal backend auth API will be required for full login/signup functionality.
