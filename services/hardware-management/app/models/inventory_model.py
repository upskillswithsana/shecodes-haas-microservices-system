from app.db import get_db 

def get_project_by_id(projectid):
    db = get_db("Projects")
    return db["Projects"].find_one({"projectid": projectid})

def get_inventory_by_hwdid(hardware_id):
    db = get_db("Inventory")
    return db["Inventory"].find_one({"hardwareid": hardware_id})

def get_hardware_status(): 
    db = get_db("Inventory")
    return list(db["Inventory"].find({}, {"_id": 0, "hardwareid": 1, "capacity": 1, "availability": 1}))

def update_project_hwd(project_id,phardware):
    db = get_db("Projects")
    db["Projects"].update_one(
        {"projectid": project_id},
        {"$set": {"phardware": phardware}}
    )

def update_inventory(hardware_id,quantity,action):
    db = get_db("Inventory")
    qty = 0
    if action == 'checkout':
        qty = -quantity
    else:
        qty = quantity

    db["Inventory"].update_one(
        {"hardwareid": hardware_id},
        {"$inc": {"availability": qty}}
    )
