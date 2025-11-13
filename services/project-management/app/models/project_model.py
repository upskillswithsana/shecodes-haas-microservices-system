from flask import jsonify
from app.db import get_db 

def get_project_by_id(projectid):
    db = get_db("Projects")
    return db["Projects"].find_one({"projectid": projectid})


def create_project(projectid, projectname, projectdescription, createdby):
    db = get_db("Projects")
    print("in model create project : ",db)
    projData = {
        "projectid": projectid,
        "projectname": projectname,
        "description": projectdescription,
        "phardware": [0, 0],
        "authorized_users": []
    }

    # if user enter the userid during project creation, auto-add to authorized_users
    if createdby:
        if createdby not in projData["authorized_users"]:
            projData["authorized_users"].append(createdby)
        else:
            return False, f"User {createdby} is already associated with this project"

    result = db["Projects"].insert_one(projData)
    return True, result.inserted_id

def associate_user_to_project(projectid, userid):
    db = get_db("Projects")

    # Append user
    db["Projects"].update_one(
        {"projectid": projectid},
        {"$push": {"authorized_users": userid}}
    )