import os
from flask import Flask, request, jsonify, Blueprint
from api.models import db, User
from api.utils import APIException
from flask_cors import CORS
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity

api = Blueprint('api', __name__)
CORS(api)

@api.route('/hello', methods=['POST', 'GET'])
def handle_hello():
    response_body = {
        "message": "Hello! I'm a message that came from the backend, check the network tab on the google inspector and you will see the GET request"
    }
    return jsonify(response_body), 200

@api.route('/signup', methods=['POST'])
def handle_signup():
    body = request.get_json()
    if not body:
        return jsonify({"msg": "Body empty"}), 400
        
    email = body.get("email", None)
    password = body.get("password", None)
    
    if not email or not password:
        return jsonify({"msg": "Email and password required"}), 400
        
    user_exists = User.query.filter_by(email=email).first()
    if user_exists:
        return jsonify({"msg": "User already exists"}), 400
        
    new_user = User(email=email, password=password, is_active=True)
    db.session.add(new_user)
    db.session.commit()
    
    return jsonify({"msg": "User created successfully"}), 201

@api.route('/login', methods=['POST'])
def handle_login():
    body = request.get_json()
    if not body:
        return jsonify({"msg": "Body empty"}), 400
        
    email = body.get("email", None)
    password = body.get("password", None)
    
    if not email or not password:
        return jsonify({"msg": "Email and password required"}), 400
        
    user = User.query.filter_by(email=email, password=password).first()
    if user is None:
        return jsonify({"msg": "Invalid email or password"}), 401
        
    access_token = create_access_token(identity=str(user.id))
    return jsonify({"token": access_token, "user_id": user.id}), 200

@api.route('/private', methods=['GET'])
@jwt_required()
def handle_private():
    current_user_id = get_jwt_identity()
    user = User.query.get(current_user_id)
    if user is None:
        return jsonify({"msg": "User not found"}), 404
        
    return jsonify({"logged_in_as": user.email, "msg": "Access granted to private data"}), 200