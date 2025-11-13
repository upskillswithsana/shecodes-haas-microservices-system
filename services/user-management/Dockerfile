#******************************************************************************************
# @file        Dockerfile
# @description Docker configuration file for building and running the backend (Flask API)
#              service "user-management" for the SheCodes-Hub microservices system.
# @team        SheCodes-Hub (MSITM'26 @ McCombs School of Business, UT Austin)
# @created     2025-11-08
# @version     v1.0.0
#******************************************************************************************

FROM python:3.10

WORKDIR /app

# Copy requirements first
COPY requirements.txt .

# Upgrade pip
RUN pip install --upgrade pip

# Install dependencies
RUN pip install -r requirements.txt

# Copy source code
COPY . .

EXPOSE 5000

CMD ["python", "app.py"]
