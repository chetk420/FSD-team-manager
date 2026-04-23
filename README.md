# Student Team Members Management Application

A full-stack web application built with React.js, Node.js, Express, and MongoDB.  
**Course:** 21CSS301T – Full Stack Development | **Assessment:** CLAT-2

---

## 🚀 Tech Stack

- **Frontend:** React.js, React Router v6, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (via Mongoose)
- **File Upload:** Multer
- **Code Editor:** Visual Studio Code

---

## 📁 Project Structure

```
student-team-app/
├── backend/
│   ├── config/
│   │   └── multerConfig.js       # Multer image upload config
│   ├── controllers/
│   │   └── memberController.js   # All CRUD logic
│   ├── models/
│   │   └── Member.js             # Mongoose schema
│   ├── routes/
│   │   └── memberRoutes.js       # Express routes
│   ├── uploads/                  # Uploaded profile images
│   ├── .env                      # Environment variables
│   ├── package.json
│   └── server.js                 # Entry point
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.js
│   │   ├── pages/
│   │   │   ├── HomePage.js
│   │   │   ├── AddMemberPage.js
│   │   │   ├── ViewMembersPage.js
│   │   │   └── MemberDetailsPage.js
│   │   ├── api.js                # Axios API calls
│   │   ├── App.js                # Routes setup
│   │   ├── index.css             # Global styles
│   │   └── index.js
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## ⚙️ Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/) (v14 or above)
- [MongoDB](https://www.mongodb.com/try/download/community) (running locally on port 27017)
- [MongoDB Compass](https://www.mongodb.com/products/compass) (optional GUI)
- [VS Code](https://code.visualstudio.com/)

---

## 🛠️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_TEAM_NAME/YOUR_REPO_NAME.git
cd student-team-app
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` folder (already included):

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/teammanagement
```

Start the backend server:

```bash
npm start
# or for development with auto-restart:
npm run dev
```

Backend runs on: **http://localhost:5000**

### 3. Setup Frontend

Open a **new terminal**:

```bash
cd frontend
npm install
npm start
```

Frontend runs on: **http://localhost:3000**

---

## 🌐 API Endpoints

| Method | Endpoint             | Description                        |
|--------|----------------------|------------------------------------|
| GET    | `/api/members`       | Retrieve all team members          |
| GET    | `/api/members/:id`   | Retrieve a single member by ID     |
| POST   | `/api/members`       | Add a new member (with image)      |
| PUT    | `/api/members/:id`   | Update a member's details          |
| DELETE | `/api/members/:id`   | Delete a member                    |

### Test in Browser

- All members: [http://localhost:5000/api/members](http://localhost:5000/api/members)
- Single member: `http://localhost:5000/api/members/<member_id>`

---

## 📄 Pages

| Page             | Route              | Description                          |
|------------------|--------------------|--------------------------------------|
| Home             | `/`                | Landing page with welcome & nav      |
| Add Member       | `/add-member`      | Form to add a new team member        |
| View Members     | `/members`         | Grid of all team members             |
| Member Details   | `/members/:id`     | Full details of a specific member    |

---

## 📝 Member Fields

| Field      | Type   | Required |
|------------|--------|----------|
| name       | String | ✅ Yes   |
| role       | String | ✅ Yes   |
| email      | String | ✅ Yes   |
| phone      | String | No       |
| department | String | No       |
| bio        | String | No       |
| image      | File   | No       |

---

## 🏃 How to Run the App

1. Start MongoDB locally
2. Run `npm start` in the `backend/` folder
3. Run `npm start` in the `frontend/` folder
4. Open [http://localhost:3000](http://localhost:3000) in your browser

---

## 👥 Team

> Add your team member names here.

---

*SRM Institute of Science and Technology — Full Stack Development (21CSS301T)*
# FSD-team-manager
# FSD-team-manager
