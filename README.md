# CampusLink Student Hub

React, TypeScript, Vite, Firebase Authentication and Cloud Firestore.

## Setup
1. Install Node.js 20 or later, then run `npm install`.
2. Create a Firebase project and add a Web app.
3. Enable Authentication > Email/Password, and create a Firestore database.
4. Copy `.env.example` to `.env` and fill in the values from the web app config.
5. Paste `firestore.rules` into Firestore > Rules and publish.
6. Run `npm run dev`.

## Make an admin
Register in the app, copy the user's UID from Authentication, then in Firestore create
collection `admins` with a document whose ID is that UID (any field). Sign in again.

## Deploy to Vercel
Import the GitHub repo, choose the Vite preset, add the four `VITE_FIREBASE_*`
environment variables and deploy. Add the Vercel domain under Authentication > Settings > Authorized domains.


# CampusLink

CampusLink is a Student Hub web application for students to manage tasks, notes, and announcements in one place.

## Group Members

- Jhon Gimeno - Developer 1
- Liane Rose Gracilla - Developer 2
- Deseree Yanson - Project Manager
- Edcin Chin Balagoza - Writer

## Features

- User Authentication with Firebase Auth
- Task Management - Create, Read, Update, Delete
- Notes and Announcements
- Admin Dashboard
- Responsive Design for Mobile and Desktop

## Live Demo

[Visit CampusLink](PASTE MO DITO YUNG VERCEL LINK MO)

## Tech Stack

- React + Vite + TypeScript
- Firebase Auth + Firestore
- Tailwind CSS
