const pool = require('../config/database');
const bcrypt = require('bcrypt');
const { v4: uuidv4 } = require('uuid');
const logger = require('../utils/logger');

const usersSeed = [
  {
    name: 'Admin',
    email: 'admin@puente.com',
    password: 'admin123',
    role: 'admin',
  },
  {
    name: 'Juan User1',
    email: 'user1@puente.com',
    password: '123456',
    role: 'student'
  },
  {
    name: 'Ana User2',
    email: 'user2@puente.com',
    password: '123456',
    role: 'student'
  },
  {
    name: 'Pedro User3',
    email: 'user3@puente.com',
    password: '123456',
    role: 'student'
  }
];

const coursesSeed = [
  {
    title: 'React Profesional',
    description: 'Aprende a crear aplicaciones web modernas con React.',
    capacity: 30
  },
  {
    title: 'Node.js Avanzado',
    description: 'Backend profesional con Node.js y Express avanzado.',
    capacity: 25
  },
  {
    title: 'PostgreSQL Desde Cero',
    description: 'Gestión de base de datos PostgreSQL desde cero.',
    capacity: 20
  },
  {
    title: 'Arquitectura Backend',
    description: 'Diseño modular y limpio para APIs y sistemas backend.',
    capacity: 20
  },
  {
    title: 'Seguridad Web',
    description: 'Buenas prácticas de seguridad para aplicaciones web.',
    capacity: 18
  },
  {
    title: 'DevOps Básico',
    description: 'Introducción a DevOps, CI/CD y despliegue moderno.',
    capacity: 22
  },
  {
    title: 'APIs REST Profesionales',
    description: 'Construcción de APIs robustas y documentadas.',
    capacity: 28
  },
  {
    title: 'Microservicios',
    description: 'Implementación de microservicios con Node.js y PostgreSQL.',
    capacity: 15
  }
];

async function seed() {
  // Seed usuarios
  for (const user of usersSeed) {
    const exists = await pool.query(
      'SELECT 1 FROM users WHERE email = $1',
      [user.email]
    );
    if (exists.rowCount === 0) {
      const hashedPassword = await bcrypt.hash(user.password, 10);
      await pool.query(
        `INSERT INTO users (id, name, email, password, role)
         VALUES ($1, $2, $3, $4, $5)`,
        [uuidv4(), user.name, user.email, hashedPassword, user.role]
      );
      logger.info(`➕ Usuario creado: ${user.email}`);
    }
  }

  // Seed cursos
  for (const course of coursesSeed) {
    const exists = await pool.query(
      'SELECT 1 FROM courses WHERE title = $1',
      [course.title]
    );
    if (exists.rowCount === 0) {
      await pool.query(
        `INSERT INTO courses (id, title, description, capacity)
         VALUES ($1, $2, $3, $4)`,
        [uuidv4(), course.title, course.description, course.capacity]
      );
      logger.info(`➕ Curso creado: ${course.title}`);
    }
  }
}

module.exports = seed;
