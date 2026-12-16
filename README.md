# Test Management System (TMS)

A web-based Test Management System built with **Python Flask** and **React** to help software testing teams organise projects and manage testing activities.

## Overview

The Test Management System (TMS) provides a central place for managing software testing projects, assigning testers, organising requirements and maintaining test cases.

The application has separate administrator and user interfaces, with a Flask backend providing API endpoints and authentication.

## Features

- **User Management:** Register users and support password setup.
- **Authentication:** User login with password hashing and JWT-based authentication.
- **Project Management:** Create and manage testing projects.
- **Project Assignment:** Assign projects to testers.
- **Requirements Management:** Organise and manage project requirements.
- **Test Case Management:** Manage test cases for software testing activities.
- **Dashboards:** Separate administrator and user dashboard interfaces.
- **Email Notifications:** Send account setup emails through Gmail SMTP.

## Technology Stack

| Area                | Technology         |
| ------------------- | ------------------ |
| Frontend            | React              |
| Backend             | Python, Flask      |
| Database            | SQLite             |
| ORM                 | Flask-SQLAlchemy   |
| Database Migrations | Flask-Migrate      |
| Authentication      | Flask-JWT-Extended |
| Password Hashing    | Flask-Bcrypt       |
| API Documentation   | Flasgger           |
| HTTP Requests       | Axios              |
| Email               | Flask-Mail         |
| CORS                | Flask-CORS         |

## Project Structure

```text
test-management-system/
│
├── backend/
│   ├── app.py
│   ├── models.py
│   ├── requirements.txt
│   └── migrations/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Admin/
│   │   │   ├── Login/
│   │   │   └── User/
│   │   ├── css/
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
└── README.md
```

## Getting Started

Follow these instructions to run the application locally.

### Prerequisites

Make sure you have installed:

- Python 3.12 or later
- Node.js and npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/FreddyFakude/test-management-system.git
```

Navigate into the project:

```bash
cd test-management-system
```

### 2. Set Up the Backend

Navigate to the backend directory:

```bash
cd backend
```

Create a Python virtual environment:

```bash
python -m venv .venv
```

Activate it on Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

Install the backend dependencies:

```bash
python -m pip install -r requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file inside the `backend` directory.

Add the following configuration:

```env
JWT_SECRET_KEY=your_generated_secret
FRONTEND_URL=http://localhost:3000
MAIL_USERNAME=your_gmail_address
MAIL_PASSWORD=your_gmail_app_password
FLASK_DEBUG=true
```

Replace the example values with your own local configuration.

**Important:** Never commit your `.env` file or expose your application secrets on GitHub.

### 4. Start the Backend

While inside the `backend` directory, run:

```bash
python app.py
```

The Flask backend should be available at:

```text
http://127.0.0.1:5000
```

### 5. Set Up the Frontend

Open a second terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install the dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm start
```

The frontend should open at:

```text
http://localhost:3000
```

## API Endpoints

The current backend includes the following endpoints:

| Method | Endpoint        | Description                                |
| ------ | --------------- | ------------------------------------------ |
| POST   | `/register`     | Register a user                            |
| POST   | `/set-password` | Set a user's password                      |
| POST   | `/login`        | Authenticate a user                        |
| POST   | `/project`      | Create a project                           |
| GET    | `/projects`     | Retrieve the authenticated user's projects |

Protected project endpoints require a valid JWT access token.

## Security

- Passwords are hashed using Flask-Bcrypt.
- JWT authentication protects project endpoints.
- Sensitive configuration is loaded from environment variables.
- Local environment files and database files are excluded from version control.

## Future Improvements

Potential areas for further development include:

- Expanded test execution and test result tracking.
- More detailed project reporting.
- Improved role-based access control.
- Automated testing and deployment.
- Additional dashboard analytics.

## Author

**Freddy Fakude**

GitHub: [@FreddyFakude](https://github.com/FreddyFakude)

## Project Repository

[https://github.com/FreddyFakude/test-management-system](https://github.com/FreddyFakude/test-management-system)
