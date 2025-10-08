from flask_sqlalchemy import SQLAlchemy
import json
from sqlalchemy import Column, Integer, String, Text

db = SQLAlchemy()

class ActuaryJob(db.Model):
    __tablename__ = 'actuary_jobs'
    
    id = db.Column(db.Integer, primary_key=True)
    job_id = db.Column(db.String(100), unique=True, nullable=False)  # External job ID from website
    title = db.Column(db.String(255), nullable=False)
    location = db.Column(db.String(255), nullable=False)
    posting_date = db.Column(db.String(100), nullable=True)
    job_type = db.Column(db.String(100), nullable=True)
    tags = db.Column(db.Text, nullable=True)  # JSON string of tags list
    link = db.Column(db.String(500), nullable=False)
    
    def set_tags(self, tags_list):
        """Convert list of tags to JSON string"""
        self.tags = json.dumps(tags_list) if tags_list else None
    
    def get_tags(self):
        """Convert JSON string back to list of tags"""
        return json.loads(self.tags) if self.tags else []

# Keep the old Job model for backward compatibility
class Job(db.Model):
    __tablename__ = 'jobs'
    id = Column(Integer, primary_key=True)
    # add this column if it doesn't exist
    job_id = Column(String(64), unique=True, index=True, nullable=True)
    title = Column(String(512))
    company = Column(String(255))
    location = Column(String(255))
    posting_date = Column(String(255))
    job_type = Column(String(255))
    tags = Column(Text)  # store JSON/text
    link = Column(String(1024))

    def get_tags(self):
        try:
            import json
            return json.loads(self.tags) if self.tags else []
        except Exception:
            return []
