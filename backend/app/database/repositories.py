from sqlalchemy.orm import Session

from app.database.models import (
    User,
    Conversation,
    Message,
    Task
)


class UserRepository:

    def __init__(self, db: Session):
        self.db = db

    def create(self, user: User):
        self.db.add(user)
        self.db.commit()
        self.db.refresh(user)
        return user

    def get_by_id(self, user_id: str):
        return self.db.query(User).filter(
            User.id == user_id
        ).first()

    def get_by_email(self, email: str):
        return self.db.query(User).filter(
            User.email == email
        ).first()


class ConversationRepository:

    def __init__(self, db: Session):
        self.db = db

    def create(self, conversation: Conversation):
        self.db.add(conversation)
        self.db.commit()
        self.db.refresh(conversation)
        return conversation

    def get_by_id(self, conversation_id: str):
        return self.db.query(Conversation).filter(
            Conversation.id == conversation_id
        ).first()

    def get_user_conversations(self, user_id: str):
        return self.db.query(Conversation).filter(
            Conversation.user_id == user_id
        ).all()

    def delete(self, conversation: Conversation):
        self.db.delete(conversation)
        self.db.commit()


class MessageRepository:

    def __init__(self, db: Session):
        self.db = db

    def create(self, message: Message):
        self.db.add(message)
        self.db.commit()
        self.db.refresh(message)
        return message

    def get_conversation_messages(self, conversation_id: str):
        return self.db.query(Message).filter(
            Message.conversation_id == conversation_id
        ).order_by(Message.created_at).all()


class TaskRepository:

    def __init__(self, db: Session):
        self.db = db

    def create(self, task: Task):
        self.db.add(task)
        self.db.commit()
        self.db.refresh(task)
        return task

    def get_by_id(self, task_id: str):
        return self.db.query(Task).filter(
            Task.id == task_id
        ).first()

    def get_user_tasks(self, user_id: str):
        return self.db.query(Task).filter(
            Task.user_id == user_id
        ).all()

    def update(self, task: Task):
        self.db.commit()
        self.db.refresh(task)
        return task