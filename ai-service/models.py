"""
SQLAlchemy ORM models mirroring the Prisma schema.
Read-only — the AI service never writes to this database.
"""
from sqlalchemy import Column, String, Boolean, DateTime, Float, Integer, Text
from database import Base


class User(Base):
    __tablename__ = "User"
    id = Column(String, primary_key=True)
    email = Column(String, unique=True)
    name = Column(String)
    role = Column(String)
    phone = Column(String)
    address = Column(String)
    avatarUrl = Column(String)
    isActive = Column(Boolean)
    hasCompletedOnboarding = Column(Boolean)
    idleTimeoutMinutes = Column(Integer)
    logoutOnOffline = Column(Boolean)
    createdAt = Column(DateTime)
    updatedAt = Column(DateTime)
    relativeId = Column(String)


class Relative(Base):
    __tablename__ = "Relative"
    id = Column(String, primary_key=True)
    firstName = Column(String)
    lastName = Column(String)
    otherNames = Column(String)
    gender = Column(String)
    dateOfBirth = Column(DateTime)
    dateOfDeath = Column(DateTime)
    isAlive = Column(Boolean)
    tribeId = Column(String)
    clanId = Column(String)
    fatherId = Column(String)
    motherId = Column(String)
    phone = Column(String)
    email = Column(String)
    address = Column(String)
    occupation = Column(String)
    bio = Column(Text)
    imageUrl = Column(String)
    totem = Column(String)
    isVerified = Column(Boolean)
    userId = Column(String)
    createdAt = Column(DateTime)
    updatedAt = Column(DateTime)


class Tribe(Base):
    __tablename__ = "Tribe"
    id = Column(String, primary_key=True)
    name = Column(String, unique=True)
    description = Column(Text)
    history = Column(Text)
    totem = Column(String)


class Clan(Base):
    __tablename__ = "Clan"
    id = Column(String, primary_key=True)
    name = Column(String)
    description = Column(Text)
    tribeId = Column(String)
    totem = Column(String)


class Partnership(Base):
    __tablename__ = "Partnership"
    id = Column(String, primary_key=True)
    personAId = Column(String)
    personBId = Column(String)
    type = Column(String)
    startDate = Column(DateTime)
    endDate = Column(DateTime)


class Memory(Base):
    __tablename__ = "Memory"
    id = Column(String, primary_key=True)
    title = Column(String)
    description = Column(Text)
    category = Column(String)
    date = Column(DateTime)
    relativeId = Column(String)


class Event(Base):
    __tablename__ = "Event"
    id = Column(String, primary_key=True)
    title = Column(String)
    type = Column(String)
    date = Column(DateTime)
    location = Column(String)
    description = Column(Text)
    isPublic = Column(Boolean)
