// ── Branches ──────────────────────────────────────────────
export const BRANCHES = [
  { id:1,  name:'Centrum',       city:'Warszawa',  shift1:'07:00-17:00', shift2:'17:00-02:00', tolerance:15, manager:'Karim B.' },
  { id:2,  name:'Mokotów',       city:'Warszawa',  shift1:'07:00-17:00', shift2:'17:00-02:00', tolerance:15, manager:'Dilshod A.' },
  { id:3,  name:'Wola',          city:'Warszawa',  shift1:'07:00-17:00', shift2:'17:00-02:00', tolerance:15, manager:'Jasur T.' },
  { id:4,  name:'Praga',         city:'Warszawa',  shift1:'07:00-17:00', shift2:'17:00-02:00', tolerance:10, manager:'Nodir I.' },
  { id:5,  name:'Śródmieście',   city:'Kraków',    shift1:'07:00-17:00', shift2:'17:00-02:00', tolerance:15, manager:'Bobur K.' },
  { id:6,  name:'Kazimierz',     city:'Kraków',    shift1:'07:00-17:00', shift2:'17:00-02:00', tolerance:15, manager:'Ulugbek S.' },
  { id:7,  name:'Nowa Huta',     city:'Kraków',    shift1:'07:00-17:00', shift2:'17:00-02:00', tolerance:20, manager:'Akbar R.' },
  { id:8,  name:'Główna',        city:'Łódź',      shift1:'07:00-17:00', shift2:'17:00-02:00', tolerance:15, manager:'Timur N.' },
  { id:9,  name:'Bałuty',        city:'Łódź',      shift1:'07:30-17:30', shift2:'17:30-02:30', tolerance:15, manager:'Sherzod M.' },
  { id:10, name:'Wrzeszcz',      city:'Gdańsk',    shift1:'07:00-17:00', shift2:'17:00-02:00', tolerance:15, manager:'Firdavs U.' },
  { id:11, name:'Oliwa',         city:'Gdańsk',    shift1:'07:00-17:00', shift2:'17:00-02:00', tolerance:15, manager:'Zafar O.' },
  { id:12, name:'Jeżyce',        city:'Poznań',    shift1:'07:00-17:00', shift2:'17:00-02:00', tolerance:15, manager:'Otabek P.' },
  { id:13, name:'Stare Miasto',  city:'Wrocław',   shift1:'07:00-17:00', shift2:'17:00-02:00', tolerance:15, manager:'Bekhzod C.' },
  { id:14, name:'Fabryczna',     city:'Wrocław',   shift1:'07:00-17:00', shift2:'17:00-02:00', tolerance:15, manager:'Mirzo X.' },
  { id:15, name:'Katowice Cen.', city:'Katowice',  shift1:'07:00-17:00', shift2:'17:00-02:00', tolerance:15, manager:'Sanjar H.' },
  { id:16, name:'Szczecin Cen.', city:'Szczecin',  shift1:'07:00-17:00', shift2:'17:00-02:00', tolerance:15, manager:'Ravshan D.' },
  { id:17, name:'Lublin Cen.',   city:'Lublin',    shift1:'07:00-17:00', shift2:'17:00-02:00', tolerance:15, manager:'Eldor F.' },
];

// ── Workers ───────────────────────────────────────────────
export const WORKERS = [
  { id:1,  worker_id:'1000', full_name:'Super Admin',    role:'super_admin',    branch_id:null, hourly_rate:0,    display_password:'KB-1000' },
  // Managers
  { id:2,  worker_id:'1001', full_name:'Karim Botirov',  role:'local_manager',  branch_id:1,  hourly_rate:22,   display_password:'KB-1001' },
  { id:3,  worker_id:'1002', full_name:'Dilshod Askarov',role:'local_manager',  branch_id:2,  hourly_rate:22,   display_password:'KB-1002' },
  { id:4,  worker_id:'1003', full_name:'Jasur Toshmatov',role:'local_manager',  branch_id:3,  hourly_rate:22,   display_password:'KB-1003' },
  { id:5,  worker_id:'1004', full_name:'Nodir Inomov',   role:'local_manager',  branch_id:4,  hourly_rate:22,   display_password:'KB-1004' },
  // Cooks
  { id:6,  worker_id:'1005', full_name:'Alisher Rahimov',role:'cook',           branch_id:1,  hourly_rate:18,   display_password:'KB-1005' },
  { id:7,  worker_id:'1006', full_name:'Bakhodir Yunusov',role:'cook',          branch_id:1,  hourly_rate:18,   display_password:'KB-1006' },
  { id:8,  worker_id:'1007', full_name:'Sardor Nazarov', role:'cook',           branch_id:2,  hourly_rate:18,   display_password:'KB-1007' },
  { id:9,  worker_id:'1008', full_name:'Jahongir Xoliqov',role:'cook',          branch_id:2,  hourly_rate:17,   display_password:'KB-1008' },
  { id:10, worker_id:'1009', full_name:'Muzaffar Ergashev',role:'cook',         branch_id:3,  hourly_rate:18,   display_password:'KB-1009' },
  { id:11, worker_id:'1010', full_name:'Ulmas Tojiboyev', role:'cook',          branch_id:3,  hourly_rate:17,   display_password:'KB-1010' },
  { id:12, worker_id:'1011', full_name:'Ibrohim Salimov', role:'cook',          branch_id:4,  hourly_rate:18,   display_password:'KB-1011' },
  { id:13, worker_id:'1012', full_name:'Sanjar Razzaqov', role:'cook',          branch_id:5,  hourly_rate:17,   display_password:'KB-1012' },
  { id:14, worker_id:'1013', full_name:'Farhod Abdullayev',role:'cook',         branch_id:5,  hourly_rate:18,   display_password:'KB-1013' },
  { id:15, worker_id:'1014', full_name:'Otabek Mirzayev', role:'cook',          branch_id:6,  hourly_rate:18,   display_password:'KB-1014' },
  // Girl workers
  { id:16, worker_id:'1015', full_name:'Malika Hasanova',  role:'girl_worker',  branch_id:1,  hourly_rate:16,   display_password:'KB-1015' },
  { id:17, worker_id:'1016', full_name:'Zulfiya Tosheva',  role:'girl_worker',  branch_id:1,  hourly_rate:16,   display_password:'KB-1016' },
  { id:18, worker_id:'1017', full_name:'Nodira Xoliqova',  role:'girl_worker',  branch_id:2,  hourly_rate:16,   display_password:'KB-1017' },
  { id:19, worker_id:'1018', full_name:'Sabohat Ergasheva',role:'girl_worker',  branch_id:2,  hourly_rate:15,   display_password:'KB-1018' },
  { id:20, worker_id:'1019', full_name:'Mohira Yunusova',  role:'girl_worker',  branch_id:3,  hourly_rate:16,   display_password:'KB-1019' },
  { id:21, worker_id:'1020', full_name:'Dilnoza Rahimova', role:'girl_worker',  branch_id:3,  hourly_rate:15,   display_password:'KB-1020' },
  // Drivers
  { id:22, worker_id:'1021', full_name:'Rustam Qodirov',   role:'driver',       branch_id:1,  hourly_rate:20,   display_password:'KB-1021' },
  { id:23, worker_id:'1022', full_name:'Sherzod Xasanov',  role:'driver',       branch_id:2,  hourly_rate:20,   display_password:'KB-1022' },
  { id:24, worker_id:'1023', full_name:'Doniyor Karimov',  role:'driver',       branch_id:3,  hourly_rate:20,   display_password:'KB-1023' },
];

// ── Schedule (current week) ───────────────────────────────
const today = new Date();
const monday = new Date(today);
monday.setDate(today.getDate() - today.getDay() + 1);
const fmt = d => d.toISOString().split('T')[0];

function weekDates() {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return fmt(d);
  });
}

export const WEEK_DATES = weekDates();

const SHIFT_TYPES = ['1zmiana', '2zmiana', 'od_x', 'wolne'];

export const COOK_SCHEDULE = WORKERS
  .filter(w => w.role === 'cook')
  .map(w => ({
    worker: w,
    days: WEEK_DATES.map((date, i) => ({
      date,
      shift: i === 6 ? 'wolne' : (i % 3 === 0 ? '2zmiana' : '1zmiana'),
      branch_id: w.branch_id,
    })),
  }));

export const GIRL_SCHEDULE = WORKERS
  .filter(w => w.role === 'girl_worker')
  .map(w => ({
    worker: w,
    days: WEEK_DATES.map((date, i) => ({
      date,
      shift: i === 0 ? 'wolne' : (i % 2 === 0 ? '2zmiana' : '1zmiana'),
      branch_id: w.branch_id,
    })),
  }));

// ── Time Records ──────────────────────────────────────────
export const TIME_RECORDS = [
  { id:1, worker_id:6, worker_name:'Alisher Rahimov',  branch_id:1, branch:'Centrum',  date:WEEK_DATES[0], arrival:'07:02', departure:'17:05', hours:10.0, salary:180, status:'worked',     suspicious:'none' },
  { id:2, worker_id:7, worker_name:'Bakhodir Yunusov', branch_id:1, branch:'Centrum',  date:WEEK_DATES[0], arrival:'07:18', departure:null,     hours:null, salary:null, status:'incomplete', suspicious:'none' },
  { id:3, worker_id:8, worker_name:'Sardor Nazarov',   branch_id:2, branch:'Mokotów',  date:WEEK_DATES[0], arrival:'17:03', departure:'02:10', hours:9.1,  salary:163.8, status:'worked',   suspicious:'none' },
  { id:4, worker_id:9, worker_name:'Jahongir Xoliqov', branch_id:2, branch:'Mokotów',  date:WEEK_DATES[0], arrival:null,    departure:null,     hours:0,    salary:0,    status:'absent',    suspicious:'none' },
  { id:5, worker_id:10,worker_name:'Muzaffar Ergashev',branch_id:3, branch:'Wola',     date:WEEK_DATES[0], arrival:'07:00', departure:'19:45', hours:12.75,salary:229.5, status:'worked',   suspicious:'pending' },
  { id:6, worker_id:11,worker_name:'Ulmas Tojiboyev',  branch_id:3, branch:'Wola',     date:WEEK_DATES[0], arrival:'07:05', departure:'17:00', hours:10.0, salary:170, status:'worked',     suspicious:'none' },
  { id:7, worker_id:16,worker_name:'Malika Hasanova',  branch_id:1, branch:'Centrum',  date:WEEK_DATES[0], arrival:'07:00', departure:'17:00', hours:10.0, salary:160, status:'worked',     suspicious:'none' },
  { id:8, worker_id:17,worker_name:'Zulfiya Tosheva',  branch_id:1, branch:'Centrum',  date:WEEK_DATES[0], arrival:'17:10', departure:'02:00', hours:8.83, salary:141.3, status:'worked',   suspicious:'none' },
  { id:9, worker_id:22,worker_name:'Rustam Qodirov',   branch_id:1, branch:'Centrum',  date:WEEK_DATES[0], arrival:'07:00', departure:'17:00', hours:10.0, salary:200, status:'worked',     suspicious:'none' },
];

// ── Alerts ────────────────────────────────────────────────
export const ALERTS = [
  { id:1, type:'incomplete',   worker:'Bakhodir Yunusov',  branch:'Centrum',     time:'07:18',  msg:'Missing departure time',          severity:'high' },
  { id:2, type:'suspicious',   worker:'Muzaffar Ergashev', branch:'Wola',        time:'19:45',  msg:'Stopped 2h 45min after shift end', severity:'medium' },
  { id:3, type:'no_show_swap', worker:'Farhod Abdullayev', branch:'Śródmieście', time:'17:00',  msg:'Accepted swap but did not arrive', severity:'high' },
  { id:4, type:'absent',       worker:'Jahongir Xoliqov',  branch:'Mokotów',     time:'—',      msg:'Scheduled but no show',            severity:'medium' },
  { id:5, type:'double_branch',worker:'Ibrohim Salimov',   branch:'Praga / Wola',time:'07:00',  msg:'Assigned to two branches same day',severity:'high' },
];

// ── Requests ──────────────────────────────────────────────
export const REQUESTS = [
  { id:1, worker:'Alisher Rahimov',   type:'day_off', date:WEEK_DATES[3], reason:'Family event',      status:'pending',  submitted:'2 hours ago' },
  { id:2, worker:'Nodira Xoliqova',   type:'sick',    date:WEEK_DATES[2], reason:'Fever and headache', status:'pending',  submitted:'5 hours ago' },
  { id:3, worker:'Sardor Nazarov',    type:'day_off', date:WEEK_DATES[4], reason:'Personal matters',   status:'approved', submitted:'1 day ago' },
  { id:4, worker:'Zulfiya Tosheva',   type:'sick',    date:WEEK_DATES[1], reason:'Doctor appointment', status:'rejected', submitted:'2 days ago' },
  { id:5, worker:'Bakhodir Yunusov',  type:'day_off', date:WEEK_DATES[5], reason:'Travel',             status:'pending',  submitted:'3 hours ago' },
];

// ── Messages ──────────────────────────────────────────────
export const MESSAGES = [
  { id:1, from:'Super Admin', to:'All workers',      subject:'Weekly reminder',          body:'Please make sure to press Start Work on time every day.', time:'Today 09:00', read:false },
  { id:2, from:'Karim Botirov', to:'Centrum team',  subject:'Branch meeting Friday',     body:'We will have a short meeting on Friday at 16:45.', time:'Yesterday', read:true },
  { id:3, from:'Super Admin', to:'All managers',     subject:'New tolerance settings',    body:'Tolerance time for Praga branch has been reduced to 10 minutes.', time:'2 days ago', read:true },
];

// ── Activity Log ──────────────────────────────────────────
export const ACTIVITY_LOG = [
  { id:1, actor:'Super Admin',   action:'Created worker',     entity:'Alisher Rahimov (1005)', time:'2024-05-13 09:00' },
  { id:2, actor:'Karim Botirov', action:'Entered departure',  entity:'Bakhodir Yunusov',       time:'Today 17:30' },
  { id:3, actor:'Super Admin',   action:'Changed role',       entity:'Nodir Inomov → Manager', time:'2024-05-12 14:00' },
  { id:4, actor:'Dilshod Askarov',action:'Approved suspicious',entity:'Sardor Nazarov',       time:'Yesterday 18:00' },
  { id:5, actor:'Super Admin',   action:'Updated branch',     entity:'Praga tolerance: 15→10', time:'2024-05-11 10:00' },
  { id:6, actor:'Jasur Toshmatov',action:'Published schedule',entity:'Week 21 Wola branch',   time:'2024-05-10 16:00' },
];

// ── Shift Swaps ───────────────────────────────────────────
export const SHIFT_SWAPS = [
  { id:1, requester:'Karim Botirov',  target:'Alisher Rahimov',  shift:'1.Zmiana Mon',  status:'accepted',  date:WEEK_DATES[1] },
  { id:2, requester:'Dilshod Askarov',target:'Sardor Nazarov',   shift:'2.Zmiana Tue',  status:'pending',   date:WEEK_DATES[2] },
  { id:3, requester:'Nodir Inomov',   target:'Ibrohim Salimov',  shift:'1.Zmiana Wed',  status:'rejected',  date:WEEK_DATES[3] },
];

// ── Dashboard stats ───────────────────────────────────────
export const DASHBOARD_STATS = {
  working_now: 47,
  total_workers: 68,
  understaffed_branches: 3,
  open_alerts: 5,
  pending_requests: 5,
  pending_suspicious: 1,
  today_hours: 312.5,
  today_salary: 5420,
};

export const BRANCH_STATUS = BRANCHES.map((b, i) => ({
  ...b,
  working: [4,3,2,5,3,2,4,3,2,4,2,3,4,2,3,2,4][i],
  scheduled: [6,5,5,6,5,4,5,5,4,5,4,5,5,4,4,4,5][i],
  status: [4,3,2,5,3,2,4,3,2,4,2,3,4,2,3,2,4][i] < [6,5,5,6,5,4,5,5,4,5,4,5,5,4,4,4,5][i] ? 'understaffed' : 'ok',
}));

// ── Demo users (login) ────────────────────────────────────
export const DEMO_USERS = [
  { worker_id: '1000', password: 'KB-1000', name: 'Super Admin',    role: 'super_admin',   branch_id: null, branch_name: null },
  { worker_id: '1001', password: 'KB-1001', name: 'Karim Botirov',  role: 'local_manager', branch_id: 1,    branch_name: 'Centrum' },
  { worker_id: '1005', password: 'KB-1005', name: 'Alisher Rahimov',role: 'cook',           branch_id: 1,    branch_name: 'Centrum' },
  { worker_id: '1015', password: 'KB-1015', name: 'Malika Hasanova',role: 'girl_worker',    branch_id: 1,    branch_name: 'Centrum' },
  { worker_id: '1021', password: 'KB-1021', name: 'Rustam Qodirov', role: 'driver',         branch_id: 1,    branch_name: 'Centrum' },
];

// ── Notifications ─────────────────────────────────────────
export const NOTIFICATIONS = [
  { id:1, type:'schedule_published', title:'New schedule published', body:'Week 21 schedule is ready.',     time:'2h ago',   read:false },
  { id:2, type:'swap_request',       title:'Swap request received',  body:'Karim wants to swap Mon shift.', time:'5h ago',   read:false },
  { id:3, type:'request_approved',   title:'Day off approved',       body:'Your request for Thu is approved.', time:'1d ago', read:true  },
];

// ── Public holidays ───────────────────────────────────────
export const HOLIDAYS = [
  { date:'2024-01-01', name:'New Year\'s Day' },
  { date:'2024-01-06', name:'Epiphany' },
  { date:'2024-04-01', name:'Easter Monday' },
  { date:'2024-05-01', name:'Labour Day' },
  { date:'2024-05-03', name:'Constitution Day' },
  { date:'2024-08-15', name:'Assumption of Mary' },
  { date:'2024-11-01', name:'All Saints\' Day' },
  { date:'2024-11-11', name:'Independence Day' },
  { date:'2024-12-25', name:'Christmas Day' },
  { date:'2024-12-26', name:'Second Christmas Day' },
];
