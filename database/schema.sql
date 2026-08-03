-- ============================================================
-- KEBAB WMS — PostgreSQL Database Schema
-- ============================================================

-- Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- ============================================================
-- BRANCHES
-- ============================================================
CREATE TABLE branches (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  city        VARCHAR(100) NOT NULL,
  address     TEXT,
  is_active   BOOLEAN DEFAULT TRUE,

  -- Shift times per day (HH:MM format)
  shift1_start        TIME DEFAULT '07:00',
  shift1_end          TIME DEFAULT '17:00',
  shift2_start        TIME DEFAULT '17:00',
  shift2_end          TIME DEFAULT '02:00',
  shift2_fri_sat_end  TIME DEFAULT '05:00',

  -- Tolerance in minutes
  tolerance_minutes   INTEGER DEFAULT 15,

  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- WORKERS
-- ============================================================
CREATE TYPE worker_role AS ENUM ('super_admin', 'local_manager', 'cook', 'girl_worker', 'driver');

CREATE TABLE workers (
  id              SERIAL PRIMARY KEY,
  worker_id       VARCHAR(10) UNIQUE NOT NULL,   -- e.g. "1001"
  password_hash   TEXT NOT NULL,
  display_password VARCHAR(20) NOT NULL,          -- e.g. "KB-1001" (shown to admin only)

  full_name       VARCHAR(150) NOT NULL,
  role            worker_role NOT NULL DEFAULT 'cook',
  branch_id       INTEGER REFERENCES branches(id) ON DELETE SET NULL,
  hourly_rate     NUMERIC(10, 2) DEFAULT 0,

  phone           VARCHAR(30),
  is_active       BOOLEAN DEFAULT TRUE,

  -- Allow early arrival (granted by admin)
  allow_early_arrival BOOLEAN DEFAULT FALSE,

  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE SEQUENCE worker_id_seq START 1001;

-- ============================================================
-- SCHEDULES
-- ============================================================
CREATE TYPE shift_type AS ENUM ('1zmiana', '2zmiana', 'od_x', 'wolne');

CREATE TABLE schedules (
  id            SERIAL PRIMARY KEY,
  worker_id     INTEGER NOT NULL REFERENCES workers(id) ON DELETE CASCADE,
  branch_id     INTEGER NOT NULL REFERENCES branches(id) ON DELETE CASCADE,
  work_date     DATE NOT NULL,
  shift_type    shift_type NOT NULL,

  -- For od_x shifts: admin sets arrival time
  od_x_arrival  TIME,

  week_number   INTEGER,
  year          INTEGER,

  notes         TEXT,
  created_by    INTEGER REFERENCES workers(id),
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW(),

  UNIQUE(worker_id, work_date)
);

CREATE INDEX idx_schedules_date ON schedules(work_date);
CREATE INDEX idx_schedules_worker ON schedules(worker_id);
CREATE INDEX idx_schedules_branch ON schedules(branch_id);

-- ============================================================
-- TIME RECORDS
-- ============================================================
CREATE TYPE record_status AS ENUM ('worked', 'incomplete', 'absent', 'wolne', 'sick');
CREATE TYPE suspicious_status AS ENUM ('none', 'pending', 'approved', 'rejected');

CREATE TABLE time_records (
  id                  SERIAL PRIMARY KEY,
  worker_id           INTEGER NOT NULL REFERENCES workers(id) ON DELETE CASCADE,
  branch_id           INTEGER NOT NULL REFERENCES branches(id) ON DELETE CASCADE,
  schedule_id         INTEGER REFERENCES schedules(id) ON DELETE SET NULL,

  work_date           DATE NOT NULL,

  -- Raw times (actual button press)
  raw_arrival         TIMESTAMPTZ,
  raw_departure       TIMESTAMPTZ,

  -- Effective times (after tolerance/rule adjustments)
  effective_arrival   TIMESTAMPTZ,
  effective_departure TIMESTAMPTZ,

  -- Calculated hours and salary
  hours_worked        NUMERIC(5, 2) DEFAULT 0,
  salary_earned       NUMERIC(10, 2) DEFAULT 0,

  status              record_status DEFAULT 'absent',
  suspicious_status   suspicious_status DEFAULT 'none',
  suspicious_reason   TEXT,

  -- Manager approval
  approved_by         INTEGER REFERENCES workers(id),
  approved_at         TIMESTAMPTZ,

  -- Od X: departure entered by manager
  departure_entered_by INTEGER REFERENCES workers(id),

  notes               TEXT,
  created_at          TIMESTAMPTZ DEFAULT NOW(),
  updated_at          TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_time_records_date ON time_records(work_date);
CREATE INDEX idx_time_records_worker ON time_records(worker_id);

-- ============================================================
-- SHIFT SWAPS
-- ============================================================
CREATE TYPE swap_status AS ENUM ('pending', 'accepted', 'rejected', 'completed', 'no_show');

CREATE TABLE shift_swaps (
  id              SERIAL PRIMARY KEY,
  schedule_id     INTEGER NOT NULL REFERENCES schedules(id) ON DELETE CASCADE,
  requester_id    INTEGER NOT NULL REFERENCES workers(id),   -- manager requesting swap
  target_id       INTEGER NOT NULL REFERENCES workers(id),   -- worker to swap with

  status          swap_status DEFAULT 'pending',

  accepted_at     TIMESTAMPTZ,
  work_started_at TIMESTAMPTZ,
  no_show_alert   BOOLEAN DEFAULT FALSE,

  notes           TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- REQUESTS (unplanned day off / sick)
-- ============================================================
CREATE TYPE request_type   AS ENUM ('day_off', 'sick', 'early_leave');
CREATE TYPE request_status AS ENUM ('pending', 'approved', 'rejected');

CREATE TABLE requests (
  id          SERIAL PRIMARY KEY,
  worker_id   INTEGER NOT NULL REFERENCES workers(id) ON DELETE CASCADE,
  branch_id   INTEGER REFERENCES branches(id),
  type        request_type NOT NULL DEFAULT 'day_off',
  status      request_status DEFAULT 'pending',

  request_date DATE NOT NULL,
  reason       TEXT,

  reviewed_by  INTEGER REFERENCES workers(id),
  reviewed_at  TIMESTAMPTZ,
  review_note  TEXT,

  created_at   TIMESTAMPTZ DEFAULT NOW(),
  updated_at   TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- NOTIFICATIONS
-- ============================================================
CREATE TYPE notif_type AS ENUM (
  'swap_request', 'swap_accepted', 'swap_rejected',
  'schedule_published', 'request_approved', 'request_rejected',
  'no_show_alert', 'suspicious_time', 'general'
);

CREATE TABLE notifications (
  id          SERIAL PRIMARY KEY,
  worker_id   INTEGER NOT NULL REFERENCES workers(id) ON DELETE CASCADE,
  type        notif_type NOT NULL,
  title       TEXT NOT NULL,
  body        TEXT,
  is_read     BOOLEAN DEFAULT FALSE,
  meta        JSONB,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_notif_worker ON notifications(worker_id, is_read);

-- ============================================================
-- MESSAGES
-- ============================================================
CREATE TABLE messages (
  id            SERIAL PRIMARY KEY,
  sender_id     INTEGER NOT NULL REFERENCES workers(id),
  recipient_id  INTEGER REFERENCES workers(id),    -- NULL = broadcast to all
  branch_id     INTEGER REFERENCES branches(id),   -- NULL = all branches
  title         VARCHAR(255),
  body          TEXT NOT NULL,
  is_read       BOOLEAN DEFAULT FALSE,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- ACTIVITY LOG
-- ============================================================
CREATE TABLE activity_log (
  id          SERIAL PRIMARY KEY,
  actor_id    INTEGER REFERENCES workers(id) ON DELETE SET NULL,
  action      VARCHAR(100) NOT NULL,
  entity_type VARCHAR(50),
  entity_id   INTEGER,
  old_value   JSONB,
  new_value   JSONB,
  ip_address  INET,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_activity_log_date ON activity_log(created_at DESC);

-- ============================================================
-- PUBLIC HOLIDAYS
-- ============================================================
CREATE TABLE public_holidays (
  id      SERIAL PRIMARY KEY,
  date    DATE NOT NULL UNIQUE,
  name    VARCHAR(150) NOT NULL,
  country VARCHAR(10) DEFAULT 'PL'
);

-- ============================================================
-- SETTINGS
-- ============================================================
CREATE TABLE settings (
  key   VARCHAR(100) PRIMARY KEY,
  value TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO settings (key, value) VALUES
  ('default_language', 'pl'),
  ('app_timezone', 'Europe/Warsaw'),
  ('suspicious_threshold_minutes', '60');

-- ============================================================
-- SEED — Branches (17 branches)
-- ============================================================
INSERT INTO branches (name, city, address, shift1_start, shift1_end, shift2_start, shift2_end, shift2_fri_sat_end, tolerance_minutes) VALUES
  ('Centrum',         'Warszawa',    'ul. Marszałkowska 1',   '07:00', '17:00', '17:00', '02:00', '05:00', 15),
  ('Mokotów',         'Warszawa',    'ul. Puławska 24',       '07:00', '17:00', '17:00', '02:00', '05:00', 15),
  ('Wola',            'Warszawa',    'ul. Wolska 56',         '07:00', '17:00', '17:00', '02:00', '05:00', 15),
  ('Praga',           'Warszawa',    'ul. Targowa 12',        '07:00', '17:00', '17:00', '02:00', '05:00', 10),
  ('Śródmieście',     'Kraków',     'ul. Floriańska 8',      '07:00', '17:00', '17:00', '02:00', '05:00', 15),
  ('Kazimierz',       'Kraków',     'ul. Szeroka 22',        '07:00', '17:00', '17:00', '02:00', '05:00', 15),
  ('Nowa Huta',       'Kraków',     'os. Centrum B 5',       '07:00', '17:00', '17:00', '02:00', '05:00', 20),
  ('Główna',          'Łódź',       'ul. Piotrkowska 100',   '07:00', '17:00', '17:00', '02:00', '05:00', 15),
  ('Bałuty',          'Łódź',       'ul. Zgierska 45',       '07:30', '17:30', '17:30', '02:30', '05:00', 15),
  ('Wrzeszcz',        'Gdańsk',     'ul. Grunwaldzka 11',    '07:00', '17:00', '17:00', '02:00', '05:00', 15),
  ('Oliwa',           'Gdańsk',     'ul. Polanki 3',         '07:00', '17:00', '17:00', '02:00', '05:00', 15),
  ('Jeżyce',          'Poznań',     'ul. Dąbrowskiego 9',    '07:00', '17:00', '17:00', '02:00', '05:00', 15),
  ('Stare Miasto',    'Wrocław',    'ul. Świdnicka 34',      '07:00', '17:00', '17:00', '02:00', '05:00', 15),
  ('Fabryczna',       'Wrocław',    'ul. Nabycińska 19',     '07:00', '17:00', '17:00', '02:00', '05:00', 15),
  ('Katowice Cen.',   'Katowice',   'ul. 3 Maja 12',         '07:00', '17:00', '17:00', '02:00', '05:00', 15),
  ('Szczecin Cen.',   'Szczecin',   'ul. Bogurodzicy 1',     '07:00', '17:00', '17:00', '02:00', '05:00', 15),
  ('Lublin Cen.',     'Lublin',     'ul. Krakowskie Przedm. 5','07:00','17:00','17:00', '02:00', '05:00', 15);
