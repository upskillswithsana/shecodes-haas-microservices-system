# controllers/project_controller.py
from flask import jsonify, request, session
from app.models.project_model import get_project_by_id,create_project,associate_user_to_project

def handle_project_status():

    project_id = request.args.get("projectid") 
    print("in handle project status : ", project_id)
    if not project_id:
        return jsonify({"message": "projectid is required"}), 400

    project = get_project_by_id(project_id)
    if not project:
        return jsonify({"message": "Project not found"}), 404

    response = {
        "projectid": project.get("projectid"),
        "projectname": project.get("projectname"),
        "description": project.get("description"),
        "authorized_users": project.get("authorized_users", []),
        "checkedOut": project.get("phardware", [0, 0]),
    }
    return jsonify({"message": "Project data fetched successfully.", "response":response}), 200

def handle_create_project():
    data = request.get_json()
    print("in create project : ",data)
    projectid = data.get('projectid')
    projectname = data.get('projectname')
    description = data.get('description')
    userid = data.get('userid')
    print("in user id : ", userid)

    if not projectid or not projectname or not description:
        return jsonify({'message': 'Project Id, Project Name and Description are required'}), 400


    if get_project_by_id(projectid):
        return jsonify({'message': 'Project Id already exists'}), 400

    success, result = create_project(projectid, projectname, description, userid)
    
    if not success:
        return jsonify({"message": result}), 400  # result has the error message
    return jsonify({'message': 'Project created successfully'}), 200

def handle_associate_user():
    data = request.get_json()
    projectid = data.get("projectid")
    userid = data.get("userid")

    if not projectid or not userid:
        return jsonify({"message": "Project ID and User ID are required"}), 400

    # Check if project exists
    project = get_project_by_id(projectid)
    if not project:
        return {"message": f"Project {projectid} not found"}, 404

    ######## NOT CHECK VALIDITY OF USER LIKE IF IT EXIST IN DB #################

    # Check if user already associated
    if userid in project.get("authorized_users", []):
        return {"message": f"User {userid} is already associated with this project"}, 400

    associate_user_to_project(projectid, userid)

    return {"message": f"User {userid} associated successfully"}, 200
