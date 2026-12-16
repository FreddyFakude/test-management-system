from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()


class User(db.Model):
    __tablename__ = 'users'

    email = db.Column(db.String(120), primary_key=True)
    first_name = db.Column(db.String(50), nullable=False)
    surname = db.Column(db.String(50), nullable=False)
    # password can be null until user sets it
    password = db.Column(db.String(200), nullable=True)
    # temporary token for password setup
    token = db.Column(db.String(100), nullable=True)

    # One user can have many projects
    projects = db.relationship(
        'Project',
        backref='user',
        lazy=True,
        cascade="all, delete-orphan"
    )


class Project(db.Model):
    __tablename__ = 'projects'

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    name = db.Column(db.String(100), nullable=False)
    status = db.Column(db.String(50), nullable=False)
    type = db.Column(db.String(50), nullable=False)

    # Foreign key linking to users.email
    tester = db.Column(
        db.String(120),
        db.ForeignKey('users.email'),
        nullable=False
    )
