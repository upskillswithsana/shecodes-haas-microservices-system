# controllers/user_controller.py
from flask import jsonify, request, session
from app.models.user_model import find_user_by_username, create_user, check_password

def handle_register():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')

    if not username or not password:
        return jsonify({'message': 'Username and password required'}), 400

    if find_user_by_username(username):
        return jsonify({'message': 'Username already exists'}), 400

    create_user(username, password)
    return jsonify({'message': 'User registered successfully'}), 201


def handle_login():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')
    print('login controller: ',username)
    user = find_user_by_username(username)

    #adding for encryption
    if not user or not check_password(password, user["password"]):
        return jsonify({"message": "Invalid credentials"}), 401

    session['username'] = username
    return jsonify({"message": f"Welcome, {username}!"}), 200
