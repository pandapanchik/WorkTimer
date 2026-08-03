const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../db');
const { authenticate } = require('../middleware/auth');

// POST /api/auth/login
router.post('/login', async (req, res, next) => {
  try {
    const { worker_id, password } = req.body;
    if (!worker_id || !password) {
      return res.status(400).json({ error: 'worker_id and password required' });
    }

    const { rows } = await db.query(
      `SELECT w.*, b.name AS branch_name
       FROM workers w
       LEFT JOIN branches b ON b.id = w.branch_id
       WHERE w.worker_id = $1 AND w.is_active = TRUE`,
      [worker_id]
    );
    const worker = rows[0];
    if (!worker) return res.status(401).json({ error: 'Invalid credentials' });

    const valid = await bcrypt.compare(password, worker.password_hash);
    if (!valid) return res.status(401).json({ error: 'Invalid credentials' });

    const token = jwt.sign(
      { sub: worker.id, role: worker.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '8h' }
    );

    await db.query(
      `INSERT INTO activity_log (actor_id, action, entity_type, entity_id) VALUES ($1, 'login', 'worker', $1)`,
      [worker.id]
    );

    res.json({
      token,
      user: {
        id: worker.id,
        worker_id: worker.worker_id,
        full_name: worker.full_name,
        role: worker.role,
        branch_id: worker.branch_id,
        branch_name: worker.branch_name,
        allow_early_arrival: worker.allow_early_arrival,
      },
    });
  } catch (err) { next(err); }
});

// GET /api/auth/me
router.get('/me', authenticate, (req, res) => res.json({ user: req.user }));

// POST /api/auth/change-password  (admin only)
router.post('/change-password', authenticate, async (req, res, next) => {
  try {
    if (req.user.role !== 'super_admin') {
      return res.status(403).json({ error: 'Only super admin can change passwords' });
    }
    const { target_worker_id, new_password } = req.body;
    const hash = await bcrypt.hash(new_password, 12);
    await db.query(
      'UPDATE workers SET password_hash = $1, display_password = $2, updated_at = NOW() WHERE worker_id = $3',
      [hash, new_password, target_worker_id]
    );
    res.json({ message: 'Password updated' });
  } catch (err) { next(err); }
});

module.exports = router;
