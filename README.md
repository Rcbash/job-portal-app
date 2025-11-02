# 🚀 Tanmayi Job Portal

This is a full-stack MERN (MongoDB, Express, React, Node.js) job application portal. The project features a complete user authentication flow with role-based access for "Candidates" and "Admins," allowing for a real-world job application workflow.

---

## ✨ Core Features

* **Role-Based Authentication:** Secure login and registration system. Users are assigned "Candidate" or "Admin" roles, which unlock different parts of the site.
* **Job Management (Admin):** Admins can create, update, and delete job postings from a protected dashboard.
* **Application Management (Admin):** Admins can view all applications submitted by candidates and "Accept" or "Reject" them, including assigning an LPA.
* **Job Browsing (Candidate):** Candidates can see a list of all open jobs.
* **Job Application (Candidate):** Logged-in candidates can apply for jobs by uploading their resume and profile photo.
* **Candidate Dashboard:** Candidates have a personal dashboard to track the status ("Pending," "Accepted," or "Rejected") of all their applications.

---

## 📸 Screenshots

*(You will need to create a `screenshots` folder in your project and add your images to it for these links to work.)*

### 1. Job Openings Page
All users can view the list of available jobs. Logged-in candidates see an "Apply Now" button.

![Job Openings Page](./screenshots/job-openings.jpg)

### 2. Candidate Dashboard
Candidates can track the status of all their applications in one place.

![Candidate Dashboard](./screenshots/candidate-dashboard.jpg)

### 3. Application Management (Accept/Reject)
Admins can review candidate details, view their resumes, and approve or reject their applications.

![Admin Application Review](./screenshots/admin-app-review.jpg)

---

## 🛠️ Tech Stack

* **Frontend:** React, React Router, Material-UI (MUI), Axios
* **Backend:** Node.js, Express
* **Database:** MongoDB (with Mongoose)
* **Authentication:** JSON Web Tokens (JWT)
* **File Handling:** Multer (for resume/photo uploads)