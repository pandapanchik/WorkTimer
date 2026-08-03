const router = require('express').Router();
const db = require('../db');
const { authenticate, requireRole } = require('../middleware/auth');

router.use(authenticate);

router.get('/', async (req, res, next) => {
  try {
    let where = [];
    let params = [];
    let i = 1;
    if (req.user.role === 'cook' || req.user.role === 'girl_worker' || req.user.role === 'driver') {
      where.push(`r.worker_id = $${i++}`); params.push(req.user.id);
    }
    const { rows } = await db.query(`
      SELECT r.*, w.full_name, b.name AS branch_name
      FROM requests r
      JOIN workers w ON w.id = r.worker_id
      LEFT JOIN branches b ON b.id = r.branch_id
      ${where.length ? 'WHERE ' + where.join(' AND ') : ''}
      ORDER BY r.created_at DESC LIMIT 100`, params);
    res.json(rows);
  } catch (err) { next(err); }
});

router.post('/', async (req, res, next) => {
  try {
    const { type, request_date, reason } = req.body;
    const { rows:[r] } = await db.query(
      `INSERT INTO requests (worker_id, branch_id, type, request_date, reason)
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [req.user.id, req.user.branch_id, type, request_date, reason]
    );
    res.status(201).json(r);
  } catch (err) { next(err); }
});

router.patch('/:id/review', requireRole('super_admin','local_manager'), async (req, res, next) => {
  try {
    const { status, review_note } = req.body;
    const { rows:[r] } = await db.query(
      `UPDATE requests SET status=$1, reviewed_by=$2, reviewed_at=NOW(), review_note=$3, updated_at=NOW()
       WHERE id=$4 RETURNING *`,
      [status, req.user.id, review_note, req.params.id]
    );
    res.json(r);
  } catch (err) { next(err); }
});

module.exports = router;
