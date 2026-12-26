# 🚀 NotePilot
### AI-Powered Notes Application

A smart note management application that allows users to create, manage, and interact with their notes using AI.

---

## 🎥 Project Walkthrough

https://github.com/user-attachments/assets/3abe6a09-5646-443b-898d-3485e2599518

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 Authentication | Secure sign-up and login using Supabase |
| 📝 Note Management | Create, edit, and delete personal notes |
| 🤖 AI Assistant | Ask questions about saved notes using Gemini API |
| 💾 Auto-Save | Automatically saves changes while writing |
| 🔍 Search Notes | Search through your saved notes |
| ✂️ Clipboard Tools | Cut, copy, and paste note content |
| 🗄️ Database | Persistent data storage using PostgreSQL |

---

## 🛠️ Tech Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS

### Backend & Database
- Next.js Server Actions
- Prisma ORM
- PostgreSQL
- Supabase Authentication

### AI Integration
- Google Gemini API

---

## 📸 Working of Project

### 1. Login/Signup Page

<img width="740" alt="NotePilot Workspace" src="https://github.com/user-attachments/assets/438b3f0a-94a1-4722-b93a-c00a5cc20435" />

### 2. Notes Interface

<img width="730" alt="NotePilot Notes" src="https://github.com/user-attachments/assets/31cb0a5f-6f76-4307-8597-a03a08350823" />

### 3. Note Deletion

<img width="712" alt="NotePilot AI Assistant" src="https://github.com/user-attachments/assets/0b527a77-a6a8-4cd5-b4e0-99ee3681942f" />

### 4. Application Interface

<img width="681" alt="NotePilot Interface" src="https://github.com/user-attachments/assets/a8e78949-53cb-4481-a48c-1aec5fc861b5" />

### 5. Note Editor

<img width="728" alt="NotePilot Editor" src="https://github.com/user-attachments/assets/c6087c8d-9c5f-446b-b6c0-3bb8945e7fab" />

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd YOUR_PROJECT_FOLDER
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory.

```env
DATABASE_URL="your_postgresql_connection_string"

NEXT_PUBLIC_SUPABASE_URL="your_supabase_project_url"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your_supabase_anon_key"

GEMINI_API_KEY="your_gemini_api_key"
```

Use the exact environment variable names referenced in your application.

### 4. Generate Prisma Client

```bash
npx prisma generate
```

### 5. Run database migrations

```bash
npx prisma migrate dev
```

### 6. Start the development server

```bash
npm run dev
```

Open **http://localhost:3000** in your browser.

---

## 🔑 Environment Variables

Before running the project, configure:

- PostgreSQL database connection URL
- Supabase project URL
- Supabase public/anon key
- Gemini API key

**Important:** Never upload your `.env` file or expose private API keys on GitHub.

---

## 👩‍💻 Author

### Priya Darshini Nagar

[![GitHub](https://img.shields.io/badge/GitHub-Priya8333-181717?style=for-the-badge&logo=github)](https://github.com/Priya8333)

---

<p align="center">
  ⭐ If you like this project, consider giving it a star!
</p>
