# routes/user_routes.py
from flask import Blueprint
from app.controllers.user_controller import handle_register, handle_login

user_bp = Blueprint('user', __name__, url_prefix='/user')

@user_bp.route('/signup', methods=['POST'])
def register():
    return handle_register()

@user_bp.route('/login', methods=['POST'])
def login():
    print('in login method: ')
    return handle_login()
