from flask import Flask, render_template, request, redirect, url_for, flash

# Serve templates and static files from the project root
app = Flask(__name__, template_folder='.', static_folder='.', static_url_path='')
app.secret_key = "supersecretkey"   # needed for flash messages


@app.route("/")
def index():
    # Use the exact casing of the file on disk (e.g., Index.html)
    return render_template("Index.html")


@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        email = request.form.get("email")
        password = request.form.get("password")

        # (dummy login validation – replace with DB later)
        if email == "admin@example.com" and password == "Admin123":
            flash("Login successful!", "success")
            return redirect(url_for("index"))
        else:
            flash("Invalid email or password", "danger")

    return render_template("login.html")


@app.route("/register", methods=["POST"])
def register():
    fullName = request.form.get("fullName")
    studentId = request.form.get("studentId")
    course = request.form.get("course")
    email = request.form.get("email")
    phone = request.form.get("phone")
    password = request.form.get("password")
    guardianName = request.form.get("guardianName")
    guardianPhone = request.form.get("guardianPhone")

    # TODO: Save to database later
    flash(f"Student {fullName} registered successfully!", "success")
    return redirect(url_for("index"))


@app.route("/contact", methods=["POST"])
def contact():
    name = request.form.get("name")
    email = request.form.get("email")
    message = request.form.get("message")

    # TODO: Save or send via email
    flash("Your message has been received. We will get back to you soon!", "success")
    return redirect(url_for("index"))


# -------- Hostel Location Pages --------
@app.route("/kakinada")
def kakinada():
    return render_template("kakinada.html")


@app.route("/gajuwaka")
def gajuwaka():
    return render_template("gajuwaka.html")


@app.route("/vizag")
def vizag():
    return render_template("vizag.html")


# ------------------ MAIN ------------------
if __name__ == "__main__":
    app.run(debug=True)
