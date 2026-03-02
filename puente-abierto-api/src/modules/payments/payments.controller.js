const pool = require('../../config/database');

exports.createPayment = async (req, res) => {
  try {
    const { enrollmentId, amount } = req.body;
    const userId = req.user.id;

    if (!enrollmentId || !amount) {
      return res.status(400).json({ message: 'Datos incompletos' });
    }

    // Obtener precio del curso asociado a la inscripción
    const enrollmentResult = await pool.query(
      `
      SELECT e.id, c.price
      FROM enrollments e
      JOIN courses c ON e.course_id = c.id
      WHERE e.id = $1
      `,
      [enrollmentId]
    );

    if (enrollmentResult.rows.length === 0) {
      return res.status(404).json({ message: 'Inscripción no encontrada' });
    }

    const coursePrice = parseFloat(enrollmentResult.rows[0].price);

    // Calcular total pagado hasta ahora
    const paymentsResult = await pool.query(
      `
      SELECT COALESCE(SUM(amount), 0) as total_paid
      FROM payments
      WHERE enrollment_id = $1
      `,
      [enrollmentId]
    );

    const totalPaid = parseFloat(paymentsResult.rows[0].total_paid);
    const newTotal = totalPaid + parseFloat(amount);

    if (newTotal > coursePrice) {
      return res.status(400).json({
        message: 'El pago supera el importe pendiente'
      });
    }

    // Insertar pago
    await pool.query(
      `
      INSERT INTO payments (enrollment_id, amount, created_by)
      VALUES ($1, $2, $3)
      `,
      [enrollmentId, amount, userId]
    );

    let status = 'PENDIENTE';
    if (newTotal === coursePrice) status = 'PAGADO';
    if (newTotal > 0 && newTotal < coursePrice) status = 'PARCIAL';

    res.status(201).json({
      message: 'Pago registrado correctamente',
      totalPaid: newTotal,
      status
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};

exports.getPaymentsByEnrollment = async (req, res) => {
  try {
    const { enrollmentId } = req.params;

    const result = await pool.query(
      `
      SELECT id, amount, payment_date
      FROM payments
      WHERE enrollment_id = $1
      ORDER BY payment_date DESC
      `,
      [enrollmentId]
    );

    res.json(result.rows);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
};
