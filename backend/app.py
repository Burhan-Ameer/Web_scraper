from flask import Flask
from flask_cors import CORS
from config import Config
from models import db
from routes.job_routes import job_routes

app = Flask(__name__)
app.config.from_object(Config)

# Configure MySQL connection for SQLAlchemy
app.config['SQLALCHEMY_DATABASE_URI'] = f"mysql+mysqlconnector://{Config.MYSQL_USER}:{Config.MYSQL_PASSWORD}@{Config.MYSQL_HOST}:{Config.MYSQL_PORT}/{Config.MYSQL_DB}"
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# Initialize extensions
db.init_app(app)
CORS(app)  # Enable CORS for all routes

# Register blueprints
app.register_blueprint(job_routes)

if __name__ == '__main__':
    with app.app_context():
        db.create_all()  # Create tables if they don't exist
    app.run(debug=Config.DEBUG)
