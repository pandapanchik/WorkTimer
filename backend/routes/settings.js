const router = require('express').Router();
const db = require('../db');
const { authenticate, requireRole } = require('../middleware/auth');

router.use(authenticate, requireRole('super_admin'));

router.get('/', async (req, res, next) => {
  try {
    const { rows } = await db.query('SELECT * FROM settings');
    const obj = Object.fromEntries(rows.map(r => [r.key, r.value]));
    res.json(obj);
  } catch (err) { next(err); }
});

router.patch('/', async (req, res, next) => {
  try {
    const entries = Object.entries(req.body);
    for (const [key, value] of entries) {
      await db.query(
        `INSERT INTO settings (key, value, updated_at) VALUES ($1,$2,NOW())
         ON CONFLICT (key) DO UPDATE SET value=$2, updated_at=NOW()`,
        [key, String(value)]
      );
    }
    res.json({ updated: entries.length });
  } catch (err) { next(err); }
});

// Holidays
router.get('/holidays', async (req, res, next) => {
  try {
    const { rows } = await db.query('SELECT * FROM public_holidays ORDER BY date');
    res.json(rows);
  } catch (err) { next(err); }
});

router.post('/holidays', async (req, res, next) => {
  try {
    const { date, name } = req.body;
    const { rows:[h] } = await db.query(
      'INSERT INTO public_holidays (date, name) VALUES ($1,$2) ON CONFLICT (date) DO UPDATE SET name=$2 RETURNING *',
      [date, name]
    );
    res.status(201).json(h);
  } catch (err) { next(err); }
});

router.delete('/holidays/:date', async (req, res, next) => {
  try {
    await db.query('DELETE FROM public_holidays WHERE date=$1', [req.params.date]);
    res.json({ ok: true });
  } catch (err) { next(err); }
});

module.exports = router;
