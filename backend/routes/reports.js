const router = require('express').Router();
const db = require('../db');
const { authenticate, requireRole } = require('../middleware/auth');

router.use(authenticate, requireRole('super_admin', 'local_manager'));

// GET /api/reports/workers?from=&to=&branch_id=
router.get('/workers', async (req, res, next) => {
  try {
    const { from, to, branch_id } = req.query;
    const params = [from || '1970-01-01', to || new Date().toISOString().split('T')[0]];
    let branchClause = '';
    if (branch_id) { branchClause = 'AND tr.branch_id = $3'; params.push(branch_id); }

    const { rows } = await db.query(`
      SELECT
        w.id, w.worker_id AS code, w.full_name, w.role, w.hourly_rate,
        b.name AS branch_name,
        COUNT(CASE WHEN tr.status='worked'     THEN 1 END)::INT AS days_worked,
        COUNT(CASE WHEN tr.status='absent'     THEN 1 END)::INT AS days_absent,
        COUNT(CASE WHEN tr.status='sick'       THEN 1 END)::INT AS days_sick,
        COALESCE(SUM(tr.hours_worked),0)::NUMERIC  AS total_hours,
        COALESCE(SUM(tr.salary_earned),0)::NUMERIC AS total_salary
      FROM workers w
      LEFT JOIN branches b ON b.id = w.branch_id
      LEFT JOIN time_records tr ON tr.worker_id = w.id
        AND tr.work_date BETWEEN $1 AND $2 ${branchClause}
      WHERE w.is_active = TRUE AND w.role != 'super_admin'
      GROUP BY w.id, b.name
      ORDER BY w.full_name
    `, params);
    res.json(rows);
  } catch (err) { next(err); }
});

// GET /api/reports/branches?from=&to=
router.get('/branches', async (req, res, next) => {
  try {
    const { from, to } = req.query;
    const params = [from || '1970-01-01', to || new Date().toISOString().split('T')[0]];
    const { rows } = await db.query(`
      SELECT
        b.id, b.name, b.city,
        COUNT(DISTINCT tr.worker_id)::INT AS unique_workers,
        COALESCE(SUM(tr.hours_worked),0)::NUMERIC  AS total_hours,
        COALESCE(SUM(tr.salary_earned),0)::NUMERIC AS total_salary
      FROM branches b
      LEFT JOIN time_records tr ON tr.branch_id = b.id
        AND tr.work_date BETWEEN $1 AND $2
      WHERE b.is_active = TRUE
      GROUP BY b.id
      ORDER BY b.city, b.name
    `, params);
    res.json(rows);
  } catch (err) { next(err); }
});

module.exports = router;
