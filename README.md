# 🧠 AI Website Builder

An **AI-powered full-stack application** that allows users to generate responsive, production-ready websites using natural language prompts — reducing traditional development time from days to minutes.

> Built using **React (Frontend)**, **Spring Boot (Backend)**, and **OpenAI API (AI Integration)** — this project demonstrates full-stack development, API integration, and intelligent automation.

---

## 🚀 Overview

The **AI Website Builder** enables anyone — developers or non-developers — to describe a website in plain English (e.g., *"Create a portfolio website for a web developer with a contact form and about section"*) and automatically generates a complete website structure with **HTML, CSS, and JavaScript**.

The system integrates AI models for code generation, manages backend API calls via Spring Boot, and provides a live preview in a React-based frontend.

---

## 🏗️ Architecture

User Input → React Frontend → Spring Boot Backend → OpenAI API → HTML/CSS/JS Generation → Database Storage → Website Preview

markdown
Copy code

### 🔹 Components:
- **Frontend (React.js)**
  - Collects user prompts
  - Displays generated website preview
  - Allows editing and customization

- **Backend (Spring Boot)**
  - RESTful APIs for AI communication
  - Manages user sessions and generation requests
  - Stores and serves generated site data

- **AI Integration (OpenAI API)**
  - Converts natural language prompts into HTML, CSS, and JS code
  - Suggests layout structures and responsive styling

- **Database (MySQL / PostgreSQL)**
  - Stores website metadata, user details, and generated content

---

## 🧩 Features

✅ Generate full website code from plain text  
✅ Support for multiple page sections (Hero, About, Contact, Gallery, etc.)  
✅ Live website preview and edit mode  
✅ Save & retrieve generated sites  
✅ Responsive design (mobile-friendly)  
✅ MVC-based backend architecture  
✅ Modular and scalable codebase  

---

## ⚙️ Tech Stack

| Layer | Technology |
|-------|-------------|
| **Frontend** | React.js, Tailwind CSS |
| **Backend** | Java, Spring Boot, REST API |
| **AI Engine** | OpenAI GPT Model |
| **Database** | MySQL / PostgreSQL |
| **Version Control** | Git & GitHub |
| **Deployment** | AWS EC2 / Vercel / Render |
| **Build Tools** | Maven, Node.js |

---

## 🧠 How It Works

1. **User enters prompt**
   - Example: *"Build a landing page for a travel agency with images and contact form"*

2. **Frontend sends request**
   - React app sends prompt to backend REST endpoint (`/api/generate`)

3. **Backend processes & calls AI**
   - Spring Boot Controller calls OpenAI API with formatted prompt
   - AI returns generated HTML/CSS/JS code

4. **Backend stores and sends response**
   - Code is saved in the database
   - Sent back to frontend as a structured JSON

5. **Frontend displays preview**
   - Code is rendered dynamically in browser for live preview/editing

---

## 🧰 Setup & Installation

### 1️⃣ Clone the repository
```bash
git clone https://github.com/ksaiyashwanth7554/Website_bulider_ai.git
cd Website_bulider_ai
2️⃣ Backend Setup
bash
Copy code
cd backend
mvn clean install
mvn spring-boot:run
Configure application.properties with your database credentials.

Add your OpenAI API key in environment variables.

3️⃣ Frontend Setup
bash
Copy code
cd frontend
npm install
npm start
4️⃣ Access the Application
arduino
Copy code
http://localhost:3000/
📁 Folder Structure
css
Copy code
Website_bulider_ai/
│
├── backend/
│   ├── src/main/java/com/aiwebsitebuilder/
│   │   ├── controller/
│   │   ├── service/
│   │   ├── model/
│   │   └── repository/
│   ├── resources/
│   │   └── application.properties
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── utils/
│   │   └── App.js
│   ├── public/
│   └── package.json
│
└── README.md
🧪 Example API Endpoint
POST /api/generate

json
Copy code
{
  "prompt": "Create a portfolio website with a hero section, about, and contact form."
}
Response:

json
Copy code
{
  "html": "<!DOCTYPE html> ...",
  "css": "body { font-family: sans-serif; } ...",
  "js": "document.querySelector(...) ..."
}
🧩 Future Enhancements
🔹 Add drag-and-drop visual website editor
🔹 Implement user authentication & project saving
🔹 Integrate deployment options (Netlify, Vercel)
🔹 Add support for theme customization and templates
🔹 Improve prompt understanding using fine-tuned AI models

👨‍💻 Author
Sai Yashwanth Kathroji
💼 Full Stack Developer | AI Enthusiast
📧 [your.email@example.com]
🔗 GitHub | LinkedIn

🏁 Conclusion
The AI Website Builder project showcases how Artificial Intelligence can be applied to streamline software development — automating repetitive coding tasks and empowering users to create fully functional websites through natural conversation.
