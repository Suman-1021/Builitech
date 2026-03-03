from sqlalchemy.orm import Session
from database import SessionLocal, engine, Base
import models, schemas
import json

Base.metadata.create_all(bind=engine)
db = SessionLocal()

# Seed Projects
projects = [
    {
        "title": "E-Commerce Platform",
        "description": "A full-stack e-commerce solution with real-time inventory management and payment integration.",
        "image": "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
        "technologies": ["React", "Node.js", "MongoDB", "Stripe"],
        "gradient": "from-purple-500 to-purple-700",
        "details": "A comprehensive e-commerce platform that revolutionized online shopping with advanced features...",
        "features": ["Real-time inventory management system", "Secure payment gateway integration"],
        "challenges": "Handling high traffic while maintaining accuracy...",
        "results": "Increased sales by 45%, reduced cart abandonment by 30%...",
        "duration": "6 months",
        "teamSize": "8 members"
    },
    {
        "title": "Healthcare Management System",
        "description": "Comprehensive healthcare platform for patient management and telemedicine services.",
        "image": "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop",
        "technologies": ["Vue.js", "Python", "PostgreSQL", "AWS"],
        "gradient": "from-blue-500 to-blue-700",
        "details": "A HIPAA-compliant healthcare management system that streamlines patient care...",
        "features": ["Electronic Health Records (EHR)", "Telemedicine video consultation"],
        "challenges": "Ensuring HIPAA compliance and seamless user experience...",
        "results": "Reduced appointment no-shows by 25%, improved patient satisfaction by 40%...",
        "duration": "8 months",
        "teamSize": "12 members"
    },
    {
        "title": "FinTech Mobile App",
        "description": "Mobile banking application with biometric authentication and real-time transactions.",
        "image": "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop",
        "technologies": ["React Native", "Node.js", "Firebase", "Blockchain"],
        "gradient": "from-yellow-400 to-yellow-600",
        "details": "A cutting-edge mobile banking application featuring biometric security...",
        "features": ["Biometric authentication", "Real-time transactions", "Cryptocurrency wallet"],
        "challenges": "Implementing robust security measures while maintaining speed...",
        "results": "Achieved 99.9% uptime, processed over 1M transactions...",
        "duration": "10 months",
        "teamSize": "10 members"
    }
]

for p in projects:
    if not db.query(models.Project).filter(models.Project.title == p['title']).first():
        db_p = models.Project(**p)
        db.add(db_p)

# Seed Team Members
team = [
    {"name": "Sarah Johnson", "role": "CEO & Founder", "image": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop", "bio": "20+ years of experience in technology leadership"},
    {"name": "Michael Chen", "role": "CTO", "image": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop", "bio": "Expert in cloud architecture and scalable systems"},
    {"name": "Emily Rodriguez", "role": "Lead Designer", "image": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop", "bio": "Award-winning UI/UX designer with 10+ years experience"},
    {"name": "David Thompson", "role": "Senior Developer", "image": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop", "bio": "Full-stack developer specializing in React and Node.js"}
]
for m in team:
    if not db.query(models.TeamMember).filter(models.TeamMember.name == m['name']).first():
        db_m = models.TeamMember(**m)
        db.add(db_m)

# Seed Services
services = [
    {
        "icon": "💻",
        "title": "Software Development",
        "description": "Custom software solutions tailored to your business needs, from web applications to enterprise systems.",
        "color": "from-purple-500 to-purple-700", 
        "details": "Our software development services include full-stack web development...",
        "features": ["Full-stack web application development", "RESTful and GraphQL API design"],
        "benefits": ["Scalable solutions", "Faster time-to-market"],
        "useCases": ["Enterprise resource planning", "Customer relationship management"],
        "technologies": ["React", "Node.js", "Python", "Java"]
    },
    {
        "icon": "☁️",
        "title": "Cloud Solutions",
        "description": "Migrate to the cloud and leverage scalable infrastructure with AWS, Azure, and Google Cloud.",
        "color": "from-blue-500 to-blue-700",
        "details": "We provide comprehensive cloud migration, infrastructure setup...",
        "features": ["Cloud migration", "Infrastructure as Code"],
        "benefits": ["Reduced costs", "Improved scalability"],
        "useCases": ["Legacy system migration", "Cloud-native apps"],
        "technologies": ["AWS", "Azure", "Terraform", "Kubernetes"]
    }
]
for s in services:
    if not db.query(models.Service).filter(models.Service.title == s['title']).first():
        db_s = models.Service(**s)
        db.add(db_s)

# Seed Testimonials
testimonials = [
    {"name": "John Doe", "position": "CEO, TechCorp", "content": "BuiliTech transformed our digital infrastructure...", "avatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100"},
    {"name": "Jane Smith", "position": "CTO, InnovateLabs", "content": "The team's expertise in cloud solutions...", "avatar": "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100"}
]
for t in testimonials:
    if not db.query(models.Testimonial).filter(models.Testimonial.name == t['name']).first():
        db_t = models.Testimonial(**t)
        db.add(db_t)

# Seed Jobs
jobs = [
    {"title": "Senior Full-Stack Developer", "department": "Engineering", "location": "Remote", "type": "Full-time", "description": "Experienced developer...", "requirements": ["5+ years experience", "React, Node.js"]},
    {"title": "UI/UX Designer", "department": "Design", "location": "NYC", "type": "Full-time", "description": "Creative designer needed...", "requirements": ["3+ years experience", "Figma"]}
]
for j in jobs:
    if not db.query(models.Job).filter(models.Job.title == j['title']).first():
        db_j = models.Job(**j)
        db.add(db_j)

# Seed Hero
if not db.query(models.Hero).first():
    hero = models.Hero(
        title="Building Tomorrow's Technology Today",
        subtitle="Leading IT solutions...",
        primary_button_text="Our Services",
        secondary_button_text="Contact Us",
        image="/HeroImage.jpg"
    )
    db.add(hero)

# Seed Contact Info
if not db.query(models.ContactInfo).first():
    contact = models.ContactInfo(
        email="info@builitech.com",
        phone="+01-420339",
        address="123 Street, Kathmandu",
        facebook="https://facebook.com",
        twitter="https://twitter.com",
        linkedin="https://linkedin.com",
        instagram="https://instagram.com"
    )
    db.add(contact)

db.commit()
db.close()
print("Database seeded successfully!")
