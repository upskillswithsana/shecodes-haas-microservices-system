# controllers/hardware_controller.py
from flask import jsonify, request, session
from app.models.inventory_model import get_hardware_status,get_project_by_id,get_inventory_by_hwdid,update_project_hwd,update_inventory

def handle_project_status():
    project_id = request.args.get("projectid")

    if not project_id:
        return jsonify({"message": "projectid is required"}), 400

    project = get_project_by_id(project_id)
    if not project:
        return jsonify({"message": "Project not found"}), 404

    inventory_list = get_hardware_status()

    # Prepare dynamic checkedOut array based on number of hardware items
    checked_out = project.get("phardware", [0] * len(inventory_list))
    checked_out += [0] * (len(inventory_list) - len(checked_out))

    response = {
        "projectid": project_id,
        "checkedOut": checked_out,
        "inventory": inventory_list
    }
    return jsonify({"message": "Project data fetched successfully.", "response":response}), 200

def handle_checkin_checkout():
    data = request.get_json()
    project_id = data.get("projectid")
    action = data.get("action")
    hardware_items = data.get("inventory", [])

    if not all([project_id, action, hardware_items]):
        return jsonify({"message": "projectid, action, and inventory are required"}), 400

    if action not in ["checkin", "checkout"]:
        return jsonify({"message": "Invalid action. Must be 'checkin' or 'checkout'."}), 400

    project = get_project_by_id(project_id)
    if not project:
        return jsonify({"message": "Project not found"}), 404

    inventory_list = get_hardware_status()
    hardware_index_map = {item["hardwareid"]: idx for idx, item in enumerate(inventory_list)}    
    
    # Ensure phardware is initialized
    phardware = list(map(int, project.get("phardware", [0] * len(hardware_index_map))))
    phardware += [0] * (len(hardware_index_map) - len(phardware))  

    any_updated = False

    for item in hardware_items:
        hardware_id = item.get("hardwareid")
        quantity = item.get("quantity")

        if not hardware_id or quantity in [None, "", 0, "0"]:
            continue  # Skip empty entries

        if hardware_id not in hardware_index_map:
            return jsonify({"message": f"Unsupported hardwareid: {hardware_id}"}), 400

        try:
            quantity = int(quantity)
        except (ValueError, TypeError):
            return jsonify({"message": f"Quantity for {hardware_id} must be a number"}), 400

        if quantity <= 0:
            continue

        index = hardware_index_map[hardware_id]
        current_checked_out = phardware[index]

        #hardware = inventory_db["Inventory"].find_one({"hardwareid": hardware_id})
        hardware = get_inventory_by_hwdid(hardware_id)
        if not hardware:
            return jsonify({"message": f"Hardware {hardware_id} not found"}), 404

        if action == "checkout":
            available = hardware["availability"]
            if quantity > available:
                return jsonify({
                    "message": f"Only {available} units of {hardware_id} are available for checkout"
                }), 400

            update_inventory(hardware_id,quantity,'checkout')

            phardware[index] = current_checked_out + quantity
            any_updated = True

        elif action == "checkin":
            if quantity > current_checked_out:
                return jsonify({
                    "message": f"Project has only {current_checked_out} units of {hardware_id} to check in"
                }), 400

            update_inventory(hardware_id,quantity,'checkin')

            phardware[index] = current_checked_out - quantity
            any_updated = True

    if not any_updated:
        return jsonify({"message": "No valid hardware items to process."}), 400

    update_project_hwd(project_id,phardware)

    inventory_list  = get_hardware_status()

    response = {
        "projectid": project_id,
        "checkedOut": phardware,
        "inventory": inventory_list 
    }

    return jsonify({
        "message": f"{action.capitalize()} successful",
        "response": response
    }), 200

