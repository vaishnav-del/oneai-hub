import libsql_client
import bcrypt
import datetime

# Turso Cloud Database Credentials
TURSO_URL = "https://username-vishnavi.aws-ap-south-1.turso.io"
TURSO_AUTH_TOKEN = "eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9.eyJhIjoicnciLCJpYXQiOjE3NzU1NDQ2NzIsImlkIjoiMDE5ZDY2YjUtNDcwMS03YmFkLWJjMjEtOTgyMWZmNTBmYzIwIiwicmlkIjoiOTFkZGY1MjItMzMxOS00Yjc1LTllYzItYjJmNDJhZDdiYTU2In0.puNJzyWycQk_aw1PE5tTo7a25Yujsft9dutHj-sbwSlk7bYYvR_AfbZrx1jlH1tPnkqOtct5CEfFzyP6iMZ8DQ"

def get_client():
    """Get a Turso database client."""
    return libsql_client.create_client_sync(
        url=TURSO_URL,
        auth_token=TURSO_AUTH_TOKEN
    )

def init_db():
    """Create tables in Turso cloud database if they don't exist."""
    client = get_client()
    
    # Create Users table
    client.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            hashed_password TEXT NOT NULL
        )
    """)
    
    # Create Activities table
    client.execute("""
        CREATE TABLE IF NOT EXISTS activities (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            tool_type TEXT NOT NULL,
            prompt TEXT NOT NULL,
            response TEXT NOT NULL,
            timestamp TEXT DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id)
        )
    """)
    
    client.close()
    print("✅ Turso Cloud Database: Tables created successfully!")
