const router = require('express').Router();
const bcrypt = require('bcryptjs');
const db = require('../db');
const { authenticate, requireRole } = require('../middleware/auth');

router.use(authenticate);

// GET /api/workers
router.get('/', async (req, res, next) => {
  try {
    const { search, role, branch_id, page = 1, limit = 50 } = req.query;
    let where = ['w.is_active = TRUE'];
    let params = [];
    let i = 1;

    // Restrict visibility: cooks can't see girl_workers and vice versa
    if (req.user.role === 'cook') {
      where.push(`w.role != 'girl_worker'`);
    } else if (req.user.role === 'girl_worker') {
      where.push(`w.role != 'cook'`);
    } else if (req.user.role === 'local_manager') {
      // managers see workers in their branch
      where.push(`(w.branch_id = $${i} OR w.id = $${i})`);
      params.push(req.user.branch_id); i++;
    }

    if (search) {
      where.push(`(w.full_name ILIKE $${i} OR w.worker_id ILIKE $${i})`);
      params.push(`%${search}%`); i++;
    }
    if (role) { where.push(`w.role = $${i}`); params.push(role); i++; }
    if (branch_id) { where.push(`w.branch_id = $${i}`); params.push(branch_id); i++; }

    const offset = (page - 1) * limit;
    const query = `
      SELECT w.id, w.worker_id, w.display_password, w.full_name, w.role,
             w.branch_id, b.name AS branch_name, w.hourly_rate,
             w.phone, w.allow_early_arrival, w.created_at
      FROM workers w
      LEFT JOIN branches b ON b.id = w.branch_id
      WHERE ${where.join(' AND ')}
      ORDER BY w.worker_id
      LIMIT $${i} OFFSET $${i+1}
    `;
    params.push(limit, offset);
    const { rows } = await db.query(query, params);
    res.json(rows);
  } catch (err) { next(err); }
});

// POST /api/workers  (super_admin only)
router.post('/', requireRole('super_admin'), async (req, res, next) => {
  try {
    const { full_name, role, branch_id, hourly_rate, phone } = req.body;
    const client = await db.getClient();
    try {
      await client.query('BEGIN');
      const { rows: [idRow] } = await client.query(
        `SELECT nextval('worker_id_seq') AS new_id`
      );
      const numId = idRow.new_id.toString();
      const displayPwd = `KB-${numId}`;
      const hash = await bcrypt.hash(displayPwd, 12);

      const { rows: [w] } = await client.query(
        `INSERT INTO workers (worker_id, password_hash, display_password, full_name, role, branch_id, hourly_rate, phone)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
        [numId, hash, displayPwd, full_name, role, branch_id, hourly_rate || 0, phone]
      );
      await client.query(
        `INSERT INTO activity_log (actor_id, action, entity_type, entity_id, new_value)
         VALUES ($1, 'create_worker', 'worker', $2, $3)`,
        [req.user.id, w.id, JSON.stringify({ full_name, role })]
      );
      await client.query('COMMIT');
      res.status(201).json(w);
    } catch (e) { await client.query('ROLLBACK'); throw e; }
    finally { client.release(); }
  } catch (err) { next(err); }
});

// PATCH /api/workers/:id
router.patch('/:id', requireRole('super_admin'), async (req, res, next) => {
  try {
    const fields = ['full_name', 'role', 'branch_id', 'hourly_rate', 'phone', 'allow_early_arrival'];
    const updates = [];
    const params = [];
    let i = 1;
    fields.forEach(f => {
      if (req.body[f] !== undefined) {
        updates.push(`${f} = $${i++}`);
        params.push(req.body[f]);
      }
    });
    if (!updates.length) return res.status(400).json({ error: 'No fields to update' });
    updates.push(`updated_at = NOW()`);
    params.push(req.params.id);
    const { rows: [w] } = await db.query(
      `UPDATE workers SET ${updates.join(', ')} WHERE id = $${i} RETURNING *`,
      params
    );
    res.json(w);
  } catch (err) { next(err); }
});

// DELETE /api/workers/:id  (soft delete)
router.delete('/:id', requireRole('super_admin'), async (req, res, next) => {
  try {
    await db.query('UPDATE workers SET is_active = FALSE, updated_at = NOW() WHERE id = $1', [req.params.id]);
    res.json({ message: 'Worker deactivated' });
  } catch (err) { next(err); }
});

module.exports = router;
