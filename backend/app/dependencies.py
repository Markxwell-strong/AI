from app.database.connection import get_db

def get_database():
    return next(get_db())