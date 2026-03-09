# 🎓 College Management System (CMS)

A robust and feature-rich **College Management System** built with the **MERN Stack** (MongoDB, Express, React, Node.js). This platform provides a comprehensive solution for managing academic operations, facilitating seamless communication between administrators, faculty members, and students.

---

## 🚀 Features

### 🛠️ Administrator Dashboard

- **User Management:** Add, delete, and view students, faculty members, and other administrators.
- **Academic Structure:** Create and manage departments and subjects.
- **Announcements:** Create and broadcast notices to the entire institution.
- **Profile Management:** Update personal details and change passwords.
- **Data Oversight:** Monitor all institutional data from a centralized interface.

### 👨‍🏫 Faculty Portal

- **Academic Management:** Create tests and upload marks for students.
- **Attendance Tracking:** Mark and maintain daily student attendance records.
- **Profile Management:** Update professional details and manage account security.
- **Student Interaction:** Access student information relevant to their department.

### 👨‍🎓 Student Portal

- **Performance Tracking:** View marks and test results in real-time.
- **Attendance Monitoring:** Check attendance percentage and detailed logs.
- **Academic Resources:** View the list of subjects and notices.
- **Profile Management:** Update personal information and change passwords.

---

## 🛠️ Tech Stack

### Frontend

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Redux](https://img.shields.io/badge/redux-%23593d88.svg?style=for-the-badge&logo=redux&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)
![MaterialUI](https://img.shields.io/badge/Material--UI-0081CB?style=for-the-badge&logo=material-ui&logoColor=white)

### Backend

![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/express.js-%23404d59.svg?style=for-the-badge&logo=express&logoColor=%2361DAFB)
![MongoDB](https://img.shields.io/badge/MongoDB-%234ea94b.svg?style=for-the-badge&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-black?style=for-the-badge&logo=JSON%20web%20tokens)

---

## Preview

## 📸 System Preview

<p align="center">
<b>Student Panel</b> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
<b>Admin Panel</b> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
<b>Faculty Panel</b>
</p>

<p align="center">
<img src="client/src/assets/preview/student.jpeg" width="30%" />
<img src="client/src/assets/preview/admin.jpeg" width="30%" />
<img src="client/src/assets/preview/faculty.jpeg" width="30%" />
</p>

## 📂 Project Structure

```text
CMS/
├── client/                # React Frontend
│   ├── public/            # Static assets
│   └── src/
│       ├── components/    # Reusable UI components (Admin, Faculty, Student)
│       ├── redux/         # Redux actions, reducers, and API calls
│       ├── utils/         # Helper functions and styles
│       └── App.js         # Main application entry
└── server/                # Node.js Backend
    ├── controller/        # Request handlers
    ├── middleware/        # Authentication and authorization
    ├── models/            # MongoDB schemas
    ├── routes/            # API endpoints
    └── index.js           # Server entry point
```

---

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Saadwarraich7223/College-Management-System.git
cd CMS
```

### 2. Backend Configuration

Navigate to the `server` directory:

```bash
cd server
npm install
```

Create a `.env` file in the `server` folder and add your credentials:

```env
CONNECTION_URL = your_mongodb_connection_string
PORT = 5001
```

Start the server:

```bash
npm run start
```

### 3. Frontend Configuration

Navigate to the `client` directory:

```bash
cd ../client
npm install
```

Start the application:

```bash
npm run start
```

---

## 🔑 Default Credentials

Once the server is running, a dummy administrator account is automatically created for testing purposes:

| Role      | Username   | Password |
| :-------- | :--------- | :------- |
| **Admin** | `ADMDUMMY` | `123`    |

You can access the admin login page at: `http://localhost:3000/login/adminlogin`

---

## 🛡️ License

This project is licensed under the **ISC License**.

---

## 🤝 Contributing

Contributions are welcome! If you'd like to improve the system, please:

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/NewFeature`).
3. Commit your changes (`git commit -m 'Add some NewFeature'`).
4. Push to the branch (`git push origin feature/NewFeature`).
5. Open a Pull Request.

---

_Built with ❤️ for better education management._
