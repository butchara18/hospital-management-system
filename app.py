from flask import Flask, render_template, request, jsonify
import sqlite3

app = Flask(__name__)

# Database Path

DATABASE = "database/hospital.db"

# Create Patients Table

def create_table():

    conn = sqlite3.connect(DATABASE)

    cursor = conn.cursor()

    cursor.execute("""

        CREATE TABLE IF NOT EXISTS patients (

            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            age INTEGER,
            gender TEXT,
            visit_reason TEXT,
            joining TEXT

        )

    """)

    conn.commit()

    conn.close()

# Home Page

@app.route("/")

def home():

    return render_template("index.html")

# GET Patients API

@app.route("/get_patients", methods=["GET"])

def get_patients():

    conn = sqlite3.connect(DATABASE)

    cursor = conn.cursor()

    cursor.execute("SELECT * FROM patients")

    rows = cursor.fetchall()

    conn.close()

    patients = []

    for row in rows:

        patients.append({

            "id": row[0],
            "name": row[1],
            "age": row[2],
            "gender": row[3],
            "visit_reason": row[4],
            "joining": row[5]

        })

    return jsonify(patients)

# ADD Patient API

@app.route("/add_patient", methods=["POST"])

def add_patient():

    data = request.json

    conn = sqlite3.connect(DATABASE)

    cursor = conn.cursor()

    cursor.execute("""

        INSERT INTO patients
        (name, age, gender, visit_reason, joining)

        VALUES (?, ?, ?, ?, ?)

    """, (

        data["name"],
        data["age"],
        data["gender"],
        data["visit_reason"],
        data["joining"]

    ))

    conn.commit()

    conn.close()

    return jsonify({

        "message": "Patient Added Successfully"

    })

# UPDATE Patient API

@app.route("/update_patient/<int:id>", methods=["PUT"])

def update_patient(id):

    data = request.json

    conn = sqlite3.connect(DATABASE)

    cursor = conn.cursor()

    cursor.execute("""

        UPDATE patients

        SET
            name=?,
            age=?,
            gender=?,
            visit_reason=?,
            joining=?

        WHERE id=?

    """, (

        data["name"],
        data["age"],
        data["gender"],
        data["visit_reason"],
        data["joining"],
        id

    ))

    conn.commit()

    conn.close()

    return jsonify({

        "message": "Patient Updated Successfully"

    })

# DELETE Patient API

@app.route("/delete_patient/<int:id>", methods=["DELETE"])

def delete_patient(id):

    conn = sqlite3.connect(DATABASE)

    cursor = conn.cursor()

    cursor.execute("""

        DELETE FROM patients

        WHERE id=?

    """, (id,))

    conn.commit()

    conn.close()

    return jsonify({

        "message": "Patient Deleted Successfully"

    })

# Run Application

if __name__ == "__main__":

    create_table()

    app.run(debug=True)