from flask import Flask, render_template, request, redirect, url_for, flash, session
import re
from werkzeug.security import generate_password_hash, check_password_hash


app = Flask(__name__)
app.secret_key = "dev-secret-key"  # later move to env variable

# Phone regex (same logic as JS)
PHONE_REGEX = re.compile(r'^[6-9]\d{9}$')


# -------------------------
# AUTH DECORATOR
# -------------------------
from functools import wraps

def login_required(route_func):
    @wraps(route_func)
    def wrapper(*args, **kwargs):
        if not session.get("logged_in"):
            flash("Please login to continue", "error")
            return redirect(url_for("login"))
        return route_func(*args, **kwargs)
    return wrapper


# -------------------------
# AUTH PAGES
# -------------------------
@app.route("/", methods=["GET"])
def index():
    return render_template("index.html")



@app.route("/signup", methods=["GET", "POST"])
def signup():
    if request.method == "POST":
        name = request.form.get("name", "").strip()
        phone = request.form.get("phone", "").strip()
        password = request.form.get("password", "")
        confirm = request.form.get("confirm_password", "")

        if not name:
            flash("Name is required", "error")
            return redirect(url_for("signup"))

        if not PHONE_REGEX.match(phone):
            flash("Invalid phone number", "error")
            return redirect(url_for("signup"))

        if len(password) < 6:
            flash("Password must be at least 6 characters", "error")
            return redirect(url_for("signup"))

        if password != confirm:
            flash("Passwords do not match", "error")
            return redirect(url_for("signup"))
        
        # 🔐 HASH PASSWORD
        session.hashed_password = generate_password_hash(password)

        # TEMP: print to verify
        print("HASHED PASSWORD:", session.hashed_password)

        # LATER: store name, phone, hashed_password in DB

        # Success case
        flash("Account created successfully. Please login.", "success")
        return redirect(url_for("login"))

    return render_template("signup.html")



@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        phone = request.form.get("phone", "").strip()
        password = request.form.get("password", "")

        # TEMPORARY login check (replace with DB later)
        if phone != "9876543210" or password != "password123":
            flash("Invalid phone number or password", "error")
            return redirect(url_for("login"))
        

        # 🔐 VERIFY HASH
        if not check_password_hash(session.hashed_password, password):
            flash("Invalid phone number or password", "error")
            return redirect(url_for("login"))
        

        # ---------- SESSION SET ----------
        session["logged_in"] = True
        session["user_phone"] = phone

        flash("Login successful", "success")
        return redirect(url_for("dashboard"))

    return render_template("login.html")



# -------------------------
# DASHBOARD & CORE PAGES
# -------------------------
@app.route("/dashboard")
@login_required
def dashboard():
    return render_template("dashboard.html")


@app.route("/daily-entry")
@login_required
def daily_entry():
    return render_template("daily_entry.html")


@app.route("/statistics")
@login_required
def statistics():
    return render_template("statistics.html")


@app.route("/logout")
def logout():
    session.clear()
    flash("Logged out successfully", "success")
    return redirect(url_for("login"))



# -------------------------
# ENTRY PAGES
# -------------------------
@app.route("/entry/<int:id>")
def entry_detail(id):
    return render_template("entry_detail.html")


@app.route("/entry/<int:id>/edit")
def edit_entry(id):
    return render_template("edit_entry.html")


# -------------------------
# CUSTOMER PAGES
# -------------------------
@app.route("/customers")
def customers():
    return render_template("customers.html")


@app.route("/customers/add")
def add_customer():
    return render_template("add_customer.html")


@app.route("/customers/<int:id>/edit")
def edit_customer(id):
    return render_template("edit_customer.html")


if __name__ == "__main__":
    app.run(debug=True)
