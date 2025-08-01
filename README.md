# Task Management App (React Native)

A powerful Task Management App built with **React Native**, featuring:

- 🔐 Firebase Authentication
- 🌐 Online Sync with Firebase Firestore
- 📴 Offline-first data using Realm
- 🔔 Push Notifications for upcoming tasks
- 📱 Android Emulator compatible

---

## 🚀 Features

- User Signup/Login (Firebase Auth)
- Create, edit, and delete tasks
- Offline task storage using Realm
- Automatic sync to Firestore when online
- Push notifications for due tasks
- Form validation with Formik + Yup

---

## 🛠️ Tech Stack

- React Native
- Firebase (Auth, Firestore, FCM)
- Realm for local storage
- Formik + Yup (form validation)
- React Navigation
- react-native-vector-icons
- Push notifications (`@react-native-firebase/messaging`)

---

## 📦 Installation Guide

### ✅ Prerequisites

- Node.js ≥ 16.x
- React Native CLI
- Android Studio + Android Emulator
- JDK ≥ 11
- Firebase Project

---

## ⚙️ Local Setup

### 1. Clone the Repo

```bash
git clone https://github.com/Kondalu177/task_management.git
cd task_management
```

### 2. Install Dependencies

```bash
npm install

```

---

## 📱 Android Setup

### Clean & Build Android [Optional]

```bash
# If using PowerShell
Remove-Item -Recurse -Force node_modules, android\build, android\.gradle

npm install

cd android
./gradlew clean
cd ..
```

### Run the App

```bash
npx react-native start
# In a new terminal
npx react-native run-android
```

> Ensure your Android emulator or device is running.

---

## Push Notification Setup (Emulator)

### Step-by-Step

1. Make sure **Play Services** are available in your emulator. Use an image like:

   ```
   "Google APIs Intel x86 Atom System Image" (API 30+ recommended)
   ```
    Select the Google pixel 6 mobile
2. Allow notification permissions manually in emulator:

   **Settings → Apps → Your App → Notifications → Enable**

3. Notifications work only with real devices or emulators with Firebase Messaging support.

---
## 📱 Login Details
Email : Test@gmail.com
Password : Test@123
