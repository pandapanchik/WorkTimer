const router = require('express').Router();
const db = require('../db');
const { authenticate, requireRole } = require('../middleware/auth');

router.use(authenticate);

// POST /api/time/start  — worker presses "Start Work"
router.post('/start', async (req, res, next) => {
  try {
    const workerId = req.user.id;
    const now = new Date();
    const workDate = now.getHours() < 6
      ? new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1)
      : new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const dateStr = workDate.toISOString().split('T')[0];

    // Get schedule for today
    const { rows: [sched] } = await db.query(
      `SELECT s.*, b.shift1_start, b.shift1_end, b.shift2_start, b.shift2_end,
              b.shift2_fri_sat_end, b.tolerance_minutes
       FROM schedules s
       JOIN branches b ON b.id = s.branch_id
       WHERE s.worker_id = $1 AND s.work_date = $2`,
      [workerId, dateStr]
    );

    if (!sched) return res.status(400).json({ error: 'No schedule found for today' });
    if (sched.shift_type === 'wolne') return res.status(400).json({ error: 'Today is scheduled day off' });

    // Check if record already exists
    const { rows: [existing] } = await db.query(
      'SELECT id FROM time_records WHERE worker_id = $1 AND work_date = $2',
      [workerId, dateStr]
    );
    if (existing) return res.status(400).json({ error: 'Already started work today' });

    // Determine effective arrival
    let effectiveArrival = now;
    const shiftStart = parseTime(sched.shift_type === '2zmiana' ? sched.shift2_start : sched.shift1_start, workDate);
    const diffMin = (now - shiftStart) / 60000;

    if (diffMin < 0) {
      // Arrived early
      effectiveArrival = req.user.allow_early_arrival ? now : shiftStart;
    } else if (diffMin <= sched.tolerance_minutes) {
      // Within tolerance — count from shift start
      effectiveArrival = shiftStart;
    }
    // Late — use actual time

    const { rows: [record] } = await db.query(
      `INSERT INTO time_records
         (worker_id, branch_id, schedule_id, work_date, raw_arrival, effective_arrival, status)
       VALUES ($1, $2, $3, $4, $5, $6, 'incomplete')
       RETURNING *`,
      [workerId, sched.branch_id, sched.id, dateStr, now, effectiveArrival]
    );

    res.status(201).json(record);
  } catch (err) { next(err); }
});

// POST /api/time/stop  — worker presses "Stop Work"
router.post('/stop', async (req, res, next) => {
  try {
    const workerId = req.user.id;
    const now = new Date();
    const workDate = now.getHours() < 6
      ? new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1)
      : new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const dateStr = workDate.toISOString().split('T')[0];

    const { rows: [record] } = await db.query(
      `SELECT tr.*, s.shift_type, b.shift1_end, b.shift2_end, b.shift2_fri_sat_end,
              b.tolerance_minutes, w.hourly_rate
       FROM time_records tr
       JOIN schedules s ON s.id = tr.schedule_id
       JOIN branches b ON b.id = tr.branch_id
       JOIN workers w ON w.id = tr.worker_id
       WHERE tr.worker_id = $1 AND tr.work_date = $2 AND tr.status = 'incomplete'`,
      [workerId, dateStr]
    );
    if (!record) return res.status(400).json({ error: 'No active work session found' });

    const dayOfWeek = workDate.getDay();
    const isFriSat = dayOfWeek === 5 || dayOfWeek === 6;
    let shiftEndStr = record.shift_type === '2zmiana'
      ? (isFriSat ? record.shift2_fri_sat_end : record.shift2_end)
      : record.shift1_end;

    const shiftEnd = parseTime(shiftEndStr, workDate, record.shift_type === '2zmiana');
    const diffMin = (now - shiftEnd) / 60000;

    let effectiveDeparture = now;
    let suspicious = false;

    if (diffMin <= record.tolerance_minutes && diffMin > 0) {
      effectiveDeparture = shiftEnd;
    } else if (diffMin > 60) {
      suspicious = true;
    } else if (diffMin < 0) {
      effectiveDeparture = now; // left early
    }

    const hours = (effectiveDeparture - record.effective_arrival) / 3600000;
    const salary = hours * (record.hourly_rate || 0);

    const { rows: [updated] } = await db.query(
      `UPDATE time_records SET
         raw_departure = $1,
         effective_departure = $2,
         hours_worked = $3,
         salary_earned = $4,
         status = 'worked',
         suspicious_status = $5,
         suspicious_reason = $6,
         updated_at = NOW()
       WHERE id = $7 RETURNING *`,
      [
        now, effectiveDeparture,
        Math.max(0, hours).toFixed(2),
        Math.max(0, salary).toFixed(2),
        suspicious ? 'pending' : 'none',
        suspicious ? `Stopped ${Math.round(diffMin)} min after shift end` : null,
        record.id,
      ]
    );

    res.json(updated);
  } catch (err) { next(err); }
});

// GET /api/time/today — current work status for worker
router.get('/today', async (req, res, next) => {
  try {
    const workerId = req.user.id;
    const now = new Date();
    const workDate = now.getHours() < 6
      ? new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1)
      : now;
    const dateStr = workDate.toISOString().split('T')[0];

    const { rows: [record] } = await db.query(
      `SELECT tr.*, s.shift_type, b.name AS branch_name
       FROM time_records tr
       LEFT JOIN schedules s ON s.id = tr.schedule_id
       LEFT JOIN branches b ON b.id = tr.branch_id
       WHERE tr.worker_id = $1 AND tr.work_date = $2`,
      [workerId, dateStr]
    );

    const { rows: [sched] } = await db.query(
      `SELECT s.*, b.name AS branch_name
       FROM schedules s JOIN branches b ON b.id = s.branch_id
       WHERE s.worker_id = $1 AND s.work_date = $2`,
      [workerId, dateStr]
    );

    res.json({ record: record || null, schedule: sched || null });
  } catch (err) { next(err); }
});

// PATCH /api/time/:id/departure  — local manager enters Od X departure
router.patch('/:id/departure', requireRole('local_manager', 'super_admin'), async (req, res, next) => {
  try {
    const { departure_time } = req.body;
    const { rows: [record] } = await db.query(
      `SELECT tr.*, s.work_date, w.hourly_rate
       FROM time_records tr
       JOIN schedules s ON s.id = tr.schedule_id
       JOIN workers w ON w.id = tr.worker_id
       WHERE tr.id = $1`,
      [req.params.id]
    );
    if (!record) return res.status(404).json({ error: 'Record not found' });

    const dep = new Date(`${record.work_date}T${departure_time}`);
    const hours = (dep - record.effective_arrival) / 3600000;
    const salary = hours * record.hourly_rate;

    const { rows: [updated] } = await db.query(
      `UPDATE time_records SET
         raw_departure = $1, effective_departure = $1,
         hours_worked = $2, salary_earned = $3,
         status = 'worked', departure_entered_by = $4, updated_at = NOW()
       WHERE id = $5 RETURNING *`,
      [dep, Math.max(0, hours).toFixed(2), Math.max(0, salary).toFixed(2), req.user.id, req.params.id]
    );
    res.json(updated);
  } catch (err) { next(err); }
});

// PATCH /api/time/:id/approve-suspicious
router.patch('/:id/approve-suspicious', requireRole('local_manager', 'super_admin'), async (req, res, next) => {
  try {
    const { approve } = req.body;
    const { rows: [record] } = await db.query(
      `SELECT * FROM time_records WHERE id = $1`, [req.params.id]
    );
    if (!record) return res.status(404).json({ error: 'Not found' });

    let effectiveDep = approve ? record.raw_departure : null;
    // If rejected, use shift end time — simplified here
    const { rows: [updated] } = await db.query(
      `UPDATE time_records SET
         suspicious_status = $1, approved_by = $2, approved_at = NOW(),
         effective_departure = COALESCE($3, effective_departure), updated_at = NOW()
       WHERE id = $4 RETURNING *`,
      [approve ? 'approved' : 'rejected', req.user.id, effectiveDep, req.params.id]
    );
    res.json(updated);
  } catch (err) { next(err); }
});

function parseTime(timeStr, baseDate, nextDay = false) {
  if (!timeStr) return new Date(baseDate);
  const [h, m] = timeStr.toString().split(':').map(Number);
  const d = new Date(baseDate);
  d.setHours(h, m, 0, 0);
  if (nextDay || (h < 7)) d.setDate(d.getDate() + 1);
  return d;
}

module.exports = router;
