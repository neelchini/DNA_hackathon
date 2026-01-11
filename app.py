from flask import Flask, render_template, request, jsonify, session, redirect, url_for
import os
from functools import wraps

app = Flask(__name__)
app.secret_key = 'maternal-health-secret-key-2024'

# Mock user database
users_db = {
    'mother': {'password': 'mother123', 'name': 'Sultana', 'pregnancy_week': 24},
    'chw': {'password': 'chw123', 'name': 'Community Health Worker'}
}

def login_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'user_id' not in session:
            return redirect('/auth')
        return f(*args, **kwargs)
    return decorated_function

@app.route('/')
def index():
    if 'user_id' in session:
        if session.get('role') == 'chw':
            return redirect('/chw-dashboard')
        return redirect('/dashboard')
    return redirect('/auth')

@app.route('/auth', methods=['GET', 'POST'])
def auth():
    if request.method == 'POST':
        username = request.form.get('username')
        password = request.form.get('password')
        role = request.form.get('role', 'mother')
        
        if username in users_db and users_db[username]['password'] == password:
            session['user_id'] = username
            session['role'] = role
            session['name'] = users_db[username]['name']
            return jsonify({'success': True, 'role': role})
        
        return jsonify({'success': False, 'message': 'Invalid credentials'})
    
    return render_template('auth.html')

@app.route('/logout')
def logout():
    session.clear()
    return redirect('/auth')

# Mother Dashboard Routes
@app.route('/dashboard')
@login_required
def dashboard():
    if session.get('role') == 'chw':
        return redirect('/chw-dashboard')
    return render_template('dashboard.html', users_db=users_db, session=session)

@app.route('/fetal-monitoring')
@login_required
def fetal_monitoring():
    return render_template('fetal_monitoring.html')

# FIXED: Added both routes to handle inconsistency
@app.route('/nutrition_scanner')
@login_required
def nutrition_scanner():
    return render_template('nutrition_scanner.html')

@app.route('/child-development')
@login_required
def child_development():
    return render_template('child_development.html')
@app.route('/postpartum-health')
@login_required
def postpartum_health():
    return render_template('postpartum_health.html')
@app.route('/profile')
@login_required
def profile():
    return render_template('profile.html')
@app.route('/family-planning')
@login_required
def family_planning():
    return render_template('family_planning.html')

@app.route('/tele-midwife')
@login_required
def tele_midwife():
    return render_template('tele_midwife.html')

@app.route('/sos-emergency')
@login_required
def sos_emergency():
    return render_template('sos_emergency.html')

# In your app.py, make sure you have this route:
@app.route('/health-records')
@login_required
def health_records():
    return render_template('health_records.html')

# Add these routes after your existing routes

@app.route('/vaccine-tracker')
@login_required
def vaccine_tracker():
    # Mock data for vaccine progress
    vaccine_data = {
        'completed_vaccines': 2,
        'pending_vaccines': 1,
        'upcoming_vaccines': 3,
        'total_vaccines': 6,
        'next_vaccine_days': 14
    }
    return render_template('vaccine_tracker.html', **vaccine_data)

@app.route('/mom-articles')
@login_required
def mom_articles():
    return render_template('mom_articles.html')

# CHW Dashboard
@app.route('/chw-dashboard')
@login_required
def chw_dashboard():
    if session.get('role') != 'chw':
        return redirect('/dashboard')
    return render_template('chw_dashboard.html')

if __name__ == '__main__':
    app.run(debug=True, port=5001)