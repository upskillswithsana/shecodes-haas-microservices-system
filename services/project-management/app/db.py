# app/db.py
import certifi
from pymongo import MongoClient
from flask_pymongo import PyMongo
from flask import Flask
import os
from dotenv import load_dotenv

load_dotenv()

mongo = PyMongo()
mongo_client = MongoClient(os.getenv("MONGO_URI"), tlsCAFile=certifi.where())

def init_db(app: Flask):
    """Initialize Flask app with PyMongo"""
    app.config["MONGO_URI"] = os.getenv("MONGO_URI")
    app.config["MONGO_TLS_CA_FILE"] = certifi.where()
    mongo.init_app(app)

def get_db(db_name: str):
    """Return a MongoDB database object"""
    return mongo_client[db_name]
