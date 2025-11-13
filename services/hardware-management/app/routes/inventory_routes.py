# routes/hardware_routes.py
from flask import Blueprint
from app.controllers.inventory_controller import handle_checkin_checkout,handle_project_status

inventory_bp = Blueprint('inventory', __name__, url_prefix='/inventory')

@inventory_bp.route('/checkincheckout', methods=['POST'])  
def resource_checkincheckout():
   return handle_checkin_checkout()

@inventory_bp.route('/projectstatus', methods=['GET'])  
def project_status():
    print("inside project status")
    return handle_project_status()