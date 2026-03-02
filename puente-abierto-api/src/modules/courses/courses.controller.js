const pool = require('../../config/database');
const { v4: uuidv4 } = require('uuid');

// Crear curso (solo admin)
exports.createCourse = async (req, res) => {
  try {
    const { title, description, capacity } = req.body;

    if (!title || !capacity) {
      return res.status(400).json({
        message: 'Título y capacidad son obligatorios'
      });
    }

    const newCourse = await pool.query(
      `INSERT INTO courses (id, title, description, capacity, created_by)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [
        uuidv4(),
        title,
        description || null,
        capacity,
        req.user.id
      ]
    );

    res.status(201).json({
      message: 'Curso creado correctamente',
      course: newCourse.rows[0]
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Error al crear curso'
    });
  }
};

// Listar cursos (público)
exports.getCourses = async (req, res) => {
  try {
    const courses = await pool.query('SELECT * FROM courses');

    res.json(courses.rows);

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Error al obtener cursos'
    });
  }
};

// Actualizar curso (solo admin)
exports.updateCourse = async (req, res) => {
  try {
    // Lógica de actualización real aquí
    res.status(501).json({ message: 'updateCourse no implementado' });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Error al actualizar curso'
    });
  }
};

// Eliminar curso (solo admin)
exports.deleteCourse = async (req, res) => {
  try {
    // Lógica de eliminación real aquí
    res.status(501).json({ message: 'deleteCourse no implementado' });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Error al eliminar curso'
    });
  }
};
