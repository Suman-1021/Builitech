from pydantic import BaseModel
from typing import List, Optional, Any

class HeroBase(BaseModel):
    title: str
    subtitle: str
    primary_button_text: str = "Our Services"
    secondary_button_text: str = "Contact Us"
    image: Optional[str] = None

class HeroCreate(HeroBase):
    pass

class Hero(HeroBase):
    id: int
    class Config:
        orm_mode = True

class ProjectBase(BaseModel):
    title: str
    description: str
    image: str
    technologies: List[str]
    gradient: str
    details: str
    features: List[str]
    challenges: str
    results: str
    duration: str
    teamSize: str

class ProjectCreate(ProjectBase):
    pass

class Project(ProjectBase):
    id: int
    class Config:
        orm_mode = True

class ServiceBase(BaseModel):
    icon: str
    title: str
    description: str
    color: str
    details: str
    features: List[str]
    benefits: List[str]
    useCases: List[str]
    technologies: List[str]

class ServiceCreate(ServiceBase):
    pass

class Service(ServiceBase):
    id: int
    class Config:
        orm_mode = True

class TeamMemberBase(BaseModel):
    name: str
    role: str
    image: str
    bio: str
    linkedin: Optional[str] = None
    twitter: Optional[str] = None

class TeamMemberCreate(TeamMemberBase):
    pass

class TeamMember(TeamMemberBase):
    id: int
    class Config:
        orm_mode = True

class TestimonialBase(BaseModel):
    name: str
    position: str
    content: str
    avatar: str

class TestimonialCreate(TestimonialBase):
    pass

class Testimonial(TestimonialBase):
    id: int
    class Config:
        orm_mode = True

class JobBase(BaseModel):
    title: str
    department: str
    location: str
    type: str # Full-time, Part-time, Contract, etc.
    description: str
    requirements: List[str]

class JobCreate(JobBase):
    pass

class Job(JobBase):
    id: int
    class Config:
        orm_mode = True

class ContactInfoBase(BaseModel):
    email: str
    phone: str
    address: str
    facebook: Optional[str] = None
    twitter: Optional[str] = None
    linkedin: Optional[str] = None
    instagram: Optional[str] = None

class ContactInfoCreate(ContactInfoBase):
    pass

class ContactInfo(ContactInfoBase):
    id: int
    class Config:
        orm_mode = True

class ContactMessageBase(BaseModel):
    name: str
    email: str
    phone: Optional[str] = None
    message: str

class ContactMessageCreate(ContactMessageBase):
    pass

class ContactMessage(ContactMessageBase):
    id: int
    read: bool
    class Config:
        orm_mode = True
