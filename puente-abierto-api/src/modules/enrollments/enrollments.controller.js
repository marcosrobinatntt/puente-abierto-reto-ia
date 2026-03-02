const pool = require('../../config/database');
const { v4: uuidv4 } = require('uuid');

exports.enroll = async (req, res) => {
  try {
    const userId = req.user.id;
    const { courseId } = req.body;

    if (!courseId) {
      return res.status(400).json({
        message: 'El courseId es obligatorio'
      });
    }

    // 1️⃣ Verificar que el curso exista
    const courseResult = await pool.query(
      'SELECT * FROM courses WHERE id = $1',
      [courseId]
    );

    if (courseResult.rows.length === 0) {
      return res.status(404).json({
        message: 'Curso no encontrado'
      });
    }

    const course = courseResult.rows[0];

    // 2️⃣ Contar inscripciones actuales
    const countResult = await pool.query(
      'SELECT COUNT(*) FROM enrollments WHERE course_id = $1',
      [courseId]
    );

    const currentEnrollments = parseInt(countResult.rows[0].count);

    if (currentEnrollments >= course.capacity) {
      return res.status(400).json({
        message: 'No hay plazas disponibles'
      });
    }

    // 3️⃣ Crear inscripción
    await pool.query(
      `INSERT INTO enrollments (id, user_id, course_id)
       VALUES ($1, $2, $3)`,
      [uuidv4(), userId, courseId]
    );

    res.status(201).json({
      message: 'Inscripción realizada correctamente'
    });

  } catch (error) {
    // Si intenta inscribirse dos veces (UNIQUE constraint)
    if (error.code === '23505') {
      return res.status(400).json({
        message: 'Ya estás inscrito en este curso'
      });
    }

    console.error(error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
};
exports.getMyEnrollments = async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await pool.query(
      `
      SELECT 
        c.id,
        c.title,
        c.description,
        c.capacity,
        e.created_at AS enrolled_at
      FROM enrollments e
      JOIN courses c ON e.course_id = c.id
      WHERE e.user_id = $1
      `,
      [userId]
    );

    res.json(result.rows);

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: 'Error interno del servidor'
    });
  }
};

