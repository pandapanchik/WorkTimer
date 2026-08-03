const router = require('express').Router();
const db = require('../db');
const { authenticate, requireRole } = require('../middleware/auth');

router.use(authenticate);

router.get('/', async (req, res, next) => {
  try {
    const { rows } = await db.query(
      `SELECT m.*, w.full_name AS sender_name
       FROM messages m
       JOIN workers w ON w.id = m.sender_id
       WHERE m.recipient_id=$1 OR m.recipient_id IS NULL
       ORDER BY m.created_at DESC LIMIT 50`,
      [req.user.id]
    );
    res.json(rows);
  } catch (err) { next(err); }
});

router.post('/', requireRole('super_admin','local_manager'), async (req, res, next) => {
  try {
    const { recipient_id, branch_id, title, body } = req.body;
    const { rows:[m] } = await db.query(
      `INSERT INTO messages (sender_id, recipient_id, branch_id, title, body)
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [req.user.id, recipient_id || null, branch_id || null, title, body]
    );
    res.status(201).json(m);
  } catch (err) { next(err); }
});

module.exports = router;
