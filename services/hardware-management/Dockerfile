#******************************************************************************************
# @file        Dockerfile
# @description Docker configuration file for building and running the backend (Flask API)
#              service "hardware-management" for the SheCodes-Hub microservices system.
# @team        SheCodes-Hub (MSITM'26 @ McCombs School of Business, UT Austin)
# @created     2025-11-08
# @version     v1.0.0
#******************************************************************************************

#port 5000 is internal container post

FROM python:3.10

# Set working directory
WORKDIR /app

# Copy requirements first
COPY requirements.txt .

# Upgrade pip
RUN pip install --upgrade pip

# Install dependencies
RUN pip install -r requirements.txt

# Install system CA certificates (fix SSL handshake issue)
RUN apt-get update && apt-get install -y ca-certificates

# Copy source code
COPY . .

# Expose backend port (inside the container, Flask runs on port 5000)
EXPOSE 5000

# Run Python in unbuffered mode (prints appear in docker logs immediately)
CMD ["python", "-u", "app.py"]
