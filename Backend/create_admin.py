from database import SessionLocal
import models
from auth import get_password_hash

db = SessionLocal()

# Check if admin already exists
existing_admin = db.query(models.Admin).filter(models.Admin.username == "admin").first()

if existing_admin:
    print("Admin user already exists!")
else:
    # Create default admin user
    password = "admin123"
    admin = models.Admin(
        username="admin",
        email="admin@builitech.com",
        hashed_password=get_password_hash(password)
    )
    db.add(admin)
    db.commit()
    print("Admin user created successfully!")
    print("Username: admin")
    print(f"Password: {password}")
    print("⚠️  Please change the password after first login!")

db.close()
