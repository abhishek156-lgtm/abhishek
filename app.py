from flask import Flask, request, jsonify, send_from_directory, render_template_string
from flask_cors import CORS
import os
import sys

# Allow importing local modules when deployed
sys.path.append(os.path.dirname(__file__))
from database import init_database, add_contact, increment_visitor_count, get_all_contacts

app = Flask(__name__, static_folder='.')
CORS(app)

# Initialize database on startup
init_database()


@app.route('/')
def index():
    return send_from_directory('.', 'index.html')


@app.route('/admin')
def admin():
    contacts = get_all_contacts()

    html = """
    <!DOCTYPE html>
    <html>
    <head>
        <title>Admin - Contact Messages</title>
        <style>
            body { font-family: system-ui, Arial, sans-serif; padding: 20px; }
            h1 { margin: 0 0 12px; }
            table { width: 100%; border-collapse: collapse; margin-top: 16px; }
            th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
            th { background: #f5f5f5; }
        </style>
    </head>
    <body>
        <h1>Contact Messages</h1>
        <div>Total Messages: {{ contacts|length }}</div>
        <table>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Message</th>
                <th>Created</th>
            </tr>
            {% for c in contacts %}
            <tr>
                <td>{{ c.id }}</td>
                <td>{{ c.name }}</td>
                <td>{{ c.email }}</td>
                <td>{{ c.message }}</td>
                <td>{{ c.created_at }}</td>
            </tr>
            {% endfor %}
        </table>
        <p><a href="/">Back</a></p>
    </body>
    </html>
    """
    return render_template_string(html, contacts=contacts)


@app.route('/<path:path>')
def serve_static(path):
    return send_from_directory('.', path)


@app.route('/api/contact', methods=['POST'])
def api_contact():
    try:
        data = request.get_json() or {}

        name = (data.get('name') or '').strip()
        email = (data.get('email') or '').strip()
        message = (data.get('message') or '').strip()

        if not name or not email or not message:
            return jsonify({'error': 'All fields are required', 'success': False}), 400
        if '@' not in email or '.' not in email:
            return jsonify({'error': 'Invalid email address', 'success': False}), 400

        if add_contact(name, email, message):
            return jsonify({'message': 'Message sent successfully! I will get back to you soon.', 'success': True}), 200

        return jsonify({'error': 'Failed to save message. Please try again.', 'success': False}), 500
    except Exception as e:
        print(f"Error in contact endpoint: {e}")
        return jsonify({'error': 'Internal server error', 'success': False}), 500


@app.route('/api/stats', methods=['GET'])
def api_stats():
    try:
        visitor_count = increment_visitor_count()
        return jsonify({'visitors': visitor_count, 'success': True}), 200
    except Exception as e:
        print(f"Error in stats endpoint: {e}")
        return jsonify({'error': 'Internal server error', 'success': False}), 500


@app.route('/api/health', methods=['GET'])
def api_health():
    return jsonify({'status': 'healthy', 'message': 'Server is running'}), 200


if __name__ == '__main__':
    port = int(os.environ.get('PORT', '5000'))
    debug = os.environ.get('FLASK_DEBUG', '').strip() == '1'
    app.run(debug=debug, host='0.0.0.0', port=port)
