from sqlalchemy import Column, Integer, String, Text, JSON, Boolean
from database import Base

class Admin(Base):
    __tablename__ = "admins"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    email = Column(String, unique=True, index=True)

class Hero(Base):
    __tablename__ = "hero"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    subtitle = Column(String)
    primary_button_text = Column(String, default="Our Services")
    secondary_button_text = Column(String, default="Contact Us")
    image = Column(String)  # URL or path

class Project(Base):
    __tablename__ = "projects"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    description = Column(String)
    image = Column(String)
    technologies = Column(JSON)  # List of strings
    gradient = Column(String)
    details = Column(Text)
    features = Column(JSON)  # List of strings
    challenges = Column(Text)
    results = Column(Text)
    duration = Column(String)
    teamSize = Column(String)

class Service(Base):
    __tablename__ = "services"
    id = Column(Integer, primary_key=True, index=True)
    icon = Column(String)  # Emoji or icon name
    title = Column(String, index=True)
    description = Column(String)
    color = Column(String) # CSS class for gradient
    details = Column(Text)
    features = Column(JSON)
    benefits = Column(JSON)
    useCases = Column(JSON)
    technologies = Column(JSON)

class TeamMember(Base):
    __tablename__ = "team_members"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    role = Column(String)
    image = Column(String)
    bio = Column(Text)
    linkedin = Column(String, nullable=True)
    twitter = Column(String, nullable=True)

class Testimonial(Base):
    __tablename__ = "testimonials"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    position = Column(String)
    content = Column(Text)
    avatar = Column(String)

class Job(Base):
    __tablename__ = "jobs"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    department = Column(String)
    location = Column(String)
    type = Column(String)
    description = Column(Text)
    requirements = Column(JSON)

class ContactInfo(Base):
    __tablename__ = "contact_info"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String)
    phone = Column(String)
    address = Column(String)
    facebook = Column(String, nullable=True)
    twitter = Column(String, nullable=True)
    linkedin = Column(String, nullable=True)
    instagram = Column(String, nullable=True)

class ContactMessage(Base):
    __tablename__ = "contact_messages"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    email = Column(String)
    phone = Column(String, nullable=True)
    message = Column(Text)
    read = Column(Boolean, default=False)
