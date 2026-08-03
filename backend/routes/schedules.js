const router = require('express').Router();
const db = require('../db');
const { authenticate, requireRole } = require('../middleware/auth');

router.use(authenticate);

// GET /api/schedules?worker_id=&branch_id=&week_start=&week_end=
router.get('/', async (req, res, next) => {
  try {
    const { worker_id, branch_id, week_start, week_end } = req.query;
    const where = [];
    const params = [];
    let i = 1;

    // Role-based visibility
    if (req.user.role === 'girl_worker') {
      where.push(`w.role = 'girl_worker'`);
    } else if (req.user.role === 'cook') {
      where.push(`w.role = 'cook'`);
    } else if (req.user.role === 'driver') {
      where.push(`s.worker_id = $${i++}`);
      params.push(req.user.id);
    }

    if (worker_id) { where.push(`s.worker_id = $${i++}`); params.push(worker_id); }
    if (branch_id) { where.push(`s.branch_id = $${i++}`); params.push(branch_id); }
    if (week_start){ where.push(`s.work_date >= $${i++}`); params.push(week_start); }
    if (week_end)  { where.push(`s.work_date <= $${i++}`); params.push(week_end); }

    const q = `
      SELECT s.*, w.full_name, w.worker_id AS worker_code, b.name AS branch_name
      FROM schedules s
      JOIN workers w ON w.id = s.worker_id
      JOIN branches b ON b.id = s.branch_id
      ${where.length ? 'WHERE ' + where.join(' AND ') : ''}
      ORDER BY s.work_date, w.full_name
    `;
    const { rows } = await db.query(q, params);
    res.json(rows);
  } catch (err) { next(err); }
});

// POST /api/schedules  (admin/manager)
router.post('/', requireRole('super_admin', 'local_manager'), async (req, res, next) => {
  try {
    const { worker_id, branch_id, work_date, shift_type, od_x_arrival, notes } = req.body;

    // Check double-branch conflict
    if (shift_type !== 'wolne') {
      const { rows } = await db.query(
        `SELECT id FROM schedules WHERE worker_id=$1 AND work_date=$2 AND branch_id != $3`,
        [worker_id, work_date, branch_id]
      );
      if (rows.length) {
        return res.status(409).json({ error: 'Worker already assigned to another branch on this day', conflict: true });
      }
    }

    const now = new Date(work_date);
    const week = getWeekNumber(now);

    const { rows: [s] } = await db.query(
      `INSERT INTO schedules (worker_id, branch_id, work_date, shift_type, od_x_arrival, week_number, year, notes, created_by)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
       ON CONFLICT (worker_id, work_date)
       DO UPDATE SET branch_id=$2, shift_type=$4, od_x_arrival=$5, notes=$8, updated_at=NOW()
       RETURNING *`,
      [worker_id, branch_id, work_date, shift_type, od_x_arrival || null, week, now.getFullYear(), notes, req.user.id]
    );
    res.status(201).json(s);
  } catch (err) { next(err); }
});

// DELETE /api/schedules/:id
router.delete('/:id', requireRole('super_admin', 'local_manager'), async (req, res, next) => {
  try {
    await db.query('DELETE FROM schedules WHERE id=$1', [req.params.id]);
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
});

function getWeekNumber(d) {
  const oneJan = new Date(d.getFullYear(), 0, 1);
  return Math.ceil((((d - oneJan) / 86400000) + oneJan.getDay() + 1) / 7);
}

module.exports = router;
