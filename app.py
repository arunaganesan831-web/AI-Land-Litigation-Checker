
from flask import Flask, render_template, request, jsonify
import mysql.connector

app = Flask(__name__)

db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="",
    database="land_litigation"
)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/search", methods=["POST"])
def search():
    village = request.form.get("village")
    survey = request.form.get("survey")

    cursor = db.cursor(dictionary=True)
    query = "SELECT * FROM cases WHERE village=%s AND survey_no=%s"
    cursor.execute(query, (village, survey))
    result = cursor.fetchone()

    if result:
        return jsonify(result)
    else:
        return jsonify({"message": "No litigation found"})

if __name__ == "__main__":
    app.run(debug=True)
