from flask import Flask, render_template, request, redirect, url_for, session, flash, send_from_directory
import json
import os

from jinja2 import ChoiceLoader, FileSystemLoader

app = Flask(__name__)
app.jinja_loader = ChoiceLoader([
    FileSystemLoader('templates'),
    FileSystemLoader('.') # Root directory for index.html
])
app.secret_key = 'super_secret_antigravity_key' # Change this in production

def load_data():
    with open('data.json', 'r') as f:
        return json.load(f)

def save_data(data):
    with open('data.json', 'w') as f:
        json.dump(data, f, indent=2)

@app.route('/')
def index():
    data = load_data()
    return render_template('index.html', data=data)

@app.route('/login', methods=['GET', 'POST'])
def login():
    data = load_data()
    error = None
    if request.method == 'POST':
        username = request.form['username']
        password = request.form['password']
        if username == 'dracarys' and password == 'd3v1k@':
            session['user'] = username
            return redirect(url_for('admin'))
        else:
            error = 'Invalid Credentials. Please try again.'
    return render_template('login.html', data=data, error=error)

@app.route('/admin')
def admin():
    if 'user' not in session:
        return redirect(url_for('login'))
    
    data = load_data()
    # Pass data as pretty-printed string for editing AND as object
    data_str = json.dumps(data, indent=2)
    return render_template('admin.html', data=data, data_str=data_str)

@app.route('/update_data', methods=['POST'])
def update_data():
    if 'user' not in session:
        return redirect(url_for('login'))
    
    json_str = request.form['json_data']
    try:
        new_data = json.loads(json_str)
        save_data(new_data)
        message = "Data updated successfully!"
        data_str = json_str
    except json.JSONDecodeError as e:
        message = f"Error: Invalid JSON - {e}"
        data_str = json_str # Keep their input so they can fix it
        return render_template('admin.html', data_str=data_str, message=message)
    
    return render_template('admin.html', data_str=data_str, message=message)

@app.route('/logout')
def logout():
    session.pop('user', None)
    return redirect(url_for('index'))

@app.route('/download_resume')
def download_resume():
    return send_from_directory(directory='.', path='CV_new_Dion.pdf', as_attachment=True, download_name='Dion_Siji_Resume.pdf')

if __name__ == '__main__':
    app.run(debug=True, host = "0.0.0.0", port = 5000)
