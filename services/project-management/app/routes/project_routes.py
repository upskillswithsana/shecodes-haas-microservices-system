# routes/project_routes.py
from flask import Blueprint
from app.controllers.project_controller import handle_project_status, handle_create_project, handle_associate_user

project_bp = Blueprint('project', __name__, url_prefix='/project')

@project_bp.route('/projectstatus', methods=['GET'])  
def project_status():
    return handle_project_status()


@project_bp.route('/createproject', methods=['POST'])
def project_creation():
    return handle_create_project()

@project_bp.route('/associateuser', methods=['POST'])
def associate_user():
    return handle_associate_user()
