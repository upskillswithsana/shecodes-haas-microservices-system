# app.py
from app import create_app
import os

app = create_app()

#host="0.0.0.0" allows the app to be accessed from outside the container.
#Default port is 5000, as per our Docker setup.
if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=int(os.getenv("FLASK_PORT", 5000)), #5000 as Docker container internally exposes port 5000
        debug=os.getenv("FLASK_DEBUG", "False").lower() == "true"
    )
