from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
from werkzeug.security import generate_password_hash, check_password_hash
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from datetime import timedelta

app = Flask(__name__)
CORS(app)

# Configuración de JWT
app.config['JWT_SECRET_KEY'] = '10071900803007633271'
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(hours=1)
jwt = JWTManager(app)

#  Base de datos SQLite
def get_db():
    conn = sqlite3.connect('usuarios.db')
    conn.row_factory = sqlite3.Row
    return conn

def crear_tabla():
    conn = get_db()
    conn.execute('''
        CREATE TABLE IF NOT EXISTS usuarios (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT,
            email TEXT UNIQUE,
            password TEXT
        )
    ''')
    conn.commit()
    conn.close()

crear_tabla()

#  Registro
@app.route('/api/register', methods=['POST'])
def register():
    data = request.json
    nombre, email, password = data['nombre'], data['email'], data['password']

    conn = get_db()
    cursor = conn.cursor()

    existing = cursor.execute("SELECT * FROM usuarios WHERE email = ?", (email,)).fetchone()
    if existing:
        return jsonify({'error': 'El correo ya está registrado'}), 400

    hashed_pw = generate_password_hash(password)
    cursor.execute("INSERT INTO usuarios (nombre, email, password) VALUES (?, ?, ?)", (nombre, email, hashed_pw))
    conn.commit()
    conn.close()

    # Crear token JWT
    token = create_access_token(identity=email)
    return jsonify({'message': 'Usuario registrado', 'token': token}), 201

#  Login
@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    email, password = data['email'], data['password']

    conn = get_db()
    cursor = conn.cursor()
    user = cursor.execute("SELECT * FROM usuarios WHERE email = ?", (email,)).fetchone()
    conn.close()

    if not user or not check_password_hash(user['password'], password):
        return jsonify({'error': 'Credenciales inválidas'}), 401

    token = create_access_token(identity=email)
    return jsonify({'message': 'Login exitoso', 'token': token}), 200

#  Endpoint protegido
@app.route('/api/perfil', methods=['GET'])
@jwt_required()
def perfil():
    usuario_email = get_jwt_identity()

    conn = get_db()
    cursor = conn.cursor()
    user = cursor.execute("SELECT * FROM usuarios WHERE email = ?", (usuario_email,)).fetchone()
    conn.close()

    if not user:
        return jsonify({'error': 'Usuario no encontrado'}), 404

    return jsonify({
        'nombre': user['nombre'],
        'email': user['email']
    }), 200


if __name__ == '__main__':
    app.run(debug=True)

