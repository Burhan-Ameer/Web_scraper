import mysql.connector
from config import Config

def migrate_database():
    """
    Drop existing Job table and create new ActuaryJob table
    """
    try:
        # Connect to MySQL
        conn = mysql.connector.connect(
            host=Config.MYSQL_HOST,
            port=Config.MYSQL_PORT,
            user=Config.MYSQL_USER,
            password=Config.MYSQL_PASSWORD,
            database=Config.MYSQL_DB
        )
        cursor = conn.cursor()
        
        print("🗑️ Dropping existing tables...")
        cursor.execute("DROP TABLE IF EXISTS job")
        cursor.execute("DROP TABLE IF EXISTS actuary_jobs")
        
        print("📋 Creating new ActuaryJob table...")
        create_table_query = """
        CREATE TABLE actuary_jobs (
            id INT AUTO_INCREMENT PRIMARY KEY,
            job_id VARCHAR(100) UNIQUE NOT NULL,
            title VARCHAR(255) NOT NULL,
            location VARCHAR(255) NOT NULL,
            posting_date VARCHAR(100),
            job_type VARCHAR(100),
            tags TEXT,
            link VARCHAR(500) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
        """
        cursor.execute(create_table_query)
        
        conn.commit()
        print("✅ Database migration completed successfully!")
        
    except mysql.connector.Error as e:
        print(f"❌ Database error: {e}")
    except Exception as e:
        print(f"❌ Migration error: {e}")
    finally:
        if 'conn' in locals() and conn.is_connected():
            cursor.close()
            conn.close()

if __name__ == "__main__":
    migrate_database()
