from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base
from routers import projects, team, services, testimonials, jobs, hero, contact, auth

Base.metadata.create_all(bind=engine)

app = FastAPI()

origins = [
    "http://localhost:5173", # Vite default
    "http://localhost:3000",
    "*"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(projects.router)
app.include_router(team.router)
app.include_router(services.router)
app.include_router(testimonials.router)
app.include_router(jobs.router)
app.include_router(hero.router)
app.include_router(contact.router)

@app.get("/")
def read_root():
    return {"message": "CMS API is running"}
