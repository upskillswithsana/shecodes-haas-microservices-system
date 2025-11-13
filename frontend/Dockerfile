#******************************************************************************************
# @file        frontend/Dockerfile
# @description Docker configuration file for building and running the frontend (React UI) 
#              of the SheCodes-Hub microservices system.
# @team        SheCodes-Hub (MSITM'26 @ McCombs School of Business, UT Austin)
# @created     2025-11-08
# @version     v1.0.0
#*****************************************************************************************
FROM node:18

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
