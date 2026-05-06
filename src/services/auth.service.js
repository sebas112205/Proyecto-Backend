const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Simulamos una base de datos de usuarios (en producción sería una BD real)
const users = [];

class AuthService {
  
  // Registrar nuevo usuario
  async register(email, password, name) {
    // Verificar si el usuario ya existe
    const userExists = users.find(u => u.email === email);
    if (userExists) {
      throw new Error('El usuario ya está registrado');
    }

    // Hashear la contraseña
    const hashedPassword = await bcrypt.hash(password, 10);

    // Crear nuevo usuario
    const newUser = {
      id: users.length + 1,
      email,
      name,
      password: hashedPassword,
      createdAt: new Date()
    };

    users.push(newUser);
    
    return {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name
    };
  }

  // Login de usuario
  async login(email, password) {
    // Buscar el usuario
    const user = users.find(u => u.email === email);
    if (!user) {
      throw new Error('Usuario o contraseña incorrectos');
    }

    // Verificar contraseña
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new Error('Usuario o contraseña incorrectos');
    }

    // Generar token JWT
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET || 'tu_clave_secreta_aqui',
      { expiresIn: '24h' }
    );

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name
      }
    };
  }

  // Obtener perfil del usuario
  async getUserProfile(userId) {
    const user = users.find(u => u.id === userId);
    if (!user) {
      throw new Error('Usuario no encontrado');
    }

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      createdAt: user.createdAt
    };
  }
}

module.exports = new AuthService();
