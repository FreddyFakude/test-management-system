
import os
import secrets
from pathlib import Path

from dotenv import load_dotenv
from flask import Flask, request, jsonify
from flask_bcrypt import Bcrypt
from flask_cors import CORS
from flask_jwt_extended import (
    JWTManager,
    create_access_token,
    jwt_required,
    get_jwt_identity,
)
from flask_mail import Mail, Message
from flask_migrate import Migrate
from flasgger import Swagger, swag_from

from models import db, User, Project


# Load environment variables from backend/.env
BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env")

app = Flask(__name__)

# ----------------------
# Configurations
# ----------------------

jwt_secret = os.getenv("JWT_SECRET_KEY")

if not jwt_secret:
    raise RuntimeError(
        "JWT_SECRET_KEY is missing. Add it to backend/.env"
    )

app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///database.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
app.config["JWT_SECRET_KEY"] = jwt_secret

# Frontend configuration
FRONTEND_URL = os.getenv(
    "FRONTEND_URL",
    "http://localhost:3000"
).rstrip("/")

CORS(app, origins=[FRONTEND_URL])

# Gmail SMTP configuration
app.config["MAIL_SERVER"] = "smtp.gmail.com"
app.config["MAIL_PORT"] = 587
app.config["MAIL_USE_TLS"] = True
app.config["MAIL_USE_SSL"] = False
app.config["MAIL_USERNAME"] = os.getenv("MAIL_USERNAME")
app.config["MAIL_PASSWORD"] = os.getenv("MAIL_PASSWORD")

# ----------------------
# Initialize extensions
# ----------------------

db.init_app(app)
migrate = Migrate(app, db)
jwt = JWTManager(app)
mail = Mail(app)
bcrypt = Bcrypt(app)
Swagger(app)

with app.app_context():
    db.create_all()


# ----------------------
# Helper function to send registration email
# ----------------------

def send_registration_email(user_email, first_name, token):
    try:
        if not app.config["MAIL_USERNAME"] or not app.config["MAIL_PASSWORD"]:
            print("Email not sent: Gmail credentials are not configured.")
            return False

        setup_link = f"{FRONTEND_URL}/set-password?token={token}"

        msg = Message(
            subject="Set Your Password",
            sender=app.config["MAIL_USERNAME"],
            recipients=[user_email],
            body=(
                f"Hello {first_name},\n\n"
                f"Click the link to set your password: {setup_link}\n\n"
                "Thanks!"
            ),
        )

        mail.send(msg)
        return True

    except Exception as e:
        print("Failed to send email:", e)
        return False


# ----------------------
# Register User (Admin)
# ----------------------

@app.route("/register", methods=["POST"])
@swag_from({
    "tags": ["User"],
    "parameters": [
        {
            "name": "body",
            "in": "body",
            "required": True,
            "schema": {
                "type": "object",
                "properties": {
                    "first_name": {"type": "string"},
                    "surname": {"type": "string"},
                    "email": {"type": "string"},
                },
                "required": ["first_name", "surname", "email"],
            },
        }
    ],
    "responses": {
        201: {"description": "User registered successfully"}
    },
})
def register():
    data = request.get_json(silent=True) or {}

    first_name = data.get("first_name")
    surname = data.get("surname")
    email = data.get("email")

    if not first_name or not surname or not email:
        return jsonify({"message": "All fields are required"}), 400

    if User.query.filter_by(email=email).first():
        return jsonify({"message": "Email already registered"}), 400

    token = secrets.token_urlsafe(32)

    new_user = User(
        email=email,
        first_name=first_name,
        surname=surname,
        token=token,
    )

    db.session.add(new_user)
    db.session.commit()

    if send_registration_email(email, first_name, token):
        return jsonify({
            "message": "User registered successfully, email sent"
        }), 201

    return jsonify({
        "message": "User registered, but email could not be sent"
    }), 500


# ----------------------
# Set Password
# ----------------------

@app.route("/set-password", methods=["POST"])
def set_password():
    data = request.get_json(silent=True) or {}

    token = data.get("token")
    password = data.get("password")

    if not token or not password:
        return jsonify({
            "message": "Token and password are required"
        }), 400

    user = User.query.filter_by(token=token).first()

    if not user:
        return jsonify({
            "message": "Invalid or expired token"
        }), 400

    user.password = bcrypt.generate_password_hash(
        password
    ).decode("utf-8")

    user.token = None
    db.session.commit()

    return jsonify({
        "message": "Password set successfully"
    }), 200


# ----------------------
# Login User
# ----------------------

@app.route("/login", methods=["POST"])
def login():
    data = request.get_json(silent=True) or {}

    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return jsonify({
            "message": "Email and password are required"
        }), 400

    user = User.query.filter_by(email=email).first()

    if (
        user
        and user.password
        and bcrypt.check_password_hash(user.password, password)
    ):
        token = create_access_token(identity=email)
        return jsonify({"token": token}), 200

    return jsonify({
        "message": "Invalid email or password"
    }), 401


# ----------------------
# Create Project
# ----------------------

@app.route("/project", methods=["POST"])
@jwt_required()
def create_project():
    data = request.get_json(silent=True) or {}

    name = data.get("name")
    status = data.get("status")
    type_ = data.get("type")

    if not name or not status or not type_:
        return jsonify({
            "message": "Name, status and type are required"
        }), 400

    tester_email = get_jwt_identity()

    new_project = Project(
        name=name,
        status=status,
        type=type_,
        tester=tester_email,
    )

    db.session.add(new_project)
    db.session.commit()

    return jsonify({
        "message": "Project created successfully"
    }), 201


# ----------------------
# Get Projects
# ----------------------

@app.route("/projects", methods=["GET"])
@jwt_required()
def get_projects():
    tester_email = get_jwt_identity()

    projects = Project.query.filter_by(
        tester=tester_email
    ).all()

    result = [
        {
            "id": project.id,
            "name": project.name,
            "status": project.status,
            "type": project.type,
            "tester": project.tester,
        }
        for project in projects
    ]

    return jsonify(result), 200


# ----------------------
# Run Flask
# ----------------------

if __name__ == "__main__":
    debug_mode = os.getenv("FLASK_DEBUG", "false").lower() == "true"
    app.run(debug=debug_mode)
