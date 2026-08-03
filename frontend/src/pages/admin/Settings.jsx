import { useState } from 'react';
import { Globe, Calendar, Clock, Save, Plus, Trash2 } from 'lucide-react';
import { useLang } from '../../contexts/LanguageContext';
import { HOLIDAYS } from '../../data/mockData';

export default function Settings() {
  const { t, lang, changeLang } = useLang();
  const [holidays, setHolidays] = useState(HOLIDAYS);
  const [newHoliday, setNewHoliday] = useState({ date:'', name:'' });
  const [saved, setSaved] = useState(false);

  const addHoliday = () => {
    if (!newHoliday.date || !newHoliday.name) return;
    setHolidays(prev => [...prev, newHoliday].sort((a,b) => a.date.localeCompare(b.date)));
    setNewHoliday({ date:'', name:'' });
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div>
        <h1 className="font-sora font-bold text-xl">{t('settings')}</h1>
        <p className="text-xs text-[var(--text-3)] mt-0.5">System configuration and preferences</p>
      </div>

      {/* Language */}
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Globe size={16} className="text-flame" />
          <h3 className="font-sora font-semibold text-sm">Language / Język / Til</h3>
        </div>
        <div className="flex items-center gap-3">
          {[
            { code:'en', flag:'🇬🇧', name:'English' },
            { code:'pl', flag:'🇵🇱', name:'Polish' },
            { code:'uz', flag:'🇺🇿', name:'Uzbek' },
          ].map(l => (
            <button key={l.code} onClick={() => changeLang(l.code)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-all
                ${lang===l.code ? 'bg-flame/15 border-flame/30 text-flame' : 'border-border hover:bg-hover text-[var(--text-2)]'}`}>
              <span>{l.flag}</span> {l.name}
            </button>
          ))}
        </div>
      </div>

      {/* Public Holidays */}
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Calendar size={16} className="text-flame" />
          <h3 className="font-sora font-semibold text-sm">Public Holidays (Poland)</h3>
        </div>

        {/* Add new */}
        <div className="flex items-center gap-2 mb-4 p-3 rounded-lg bg-raised border border-border">
          <input type="date" value={newHoliday.date} onChange={e => setNewHoliday(h=>({...h,date:e.target.value}))}
            className="bg-surface border border-border rounded-lg px-3 py-2 text-xs outline-none focus:border-flame transition-all font-mono" />
          <input type="text" value={newHoliday.name} onChange={e => setNewHoliday(h=>({...h,name:e.target.value}))}
            placeholder="Holiday name"
            className="flex-1 bg-surface border border-border rounded-lg px-3 py-2 text-xs outline-none focus:border-flame transition-all" />
          <button onClick={addHoliday}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-white text-xs font-medium transition-all"
            style={{ background:'linear-gradient(135deg,#F97316,#EA6B0C)' }}>
            <Plus size={12} /> Add
          </button>
        </div>

        <div className="space-y-1.5 max-h-64 overflow-y-auto">
          {holidays.map((h, i) => (
            <div key={i} className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-raised transition-all group">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-flame">{h.date}</span>
                <span className="text-xs text-[var(--text-1)]">{h.name}</span>
              </div>
              <button onClick={() => setHolidays(prev => prev.filter((_,j)=>j!==i))}
                className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-ember/20 text-[var(--text-3)] hover:text-ember transition-all">
                <Trash2 size={12} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Suspicious time threshold */}
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Clock size={16} className="text-flame" />
          <h3 className="font-sora font-semibold text-sm">Suspicious Time Threshold</h3>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <p className="text-xs text-[var(--text-2)] mb-3">
              If a worker presses "Stop Work" more than this many minutes after shift end, the time is marked as suspicious.
            </p>
            <div className="flex items-center gap-3">
              <input type="number" defaultValue={60} min={15} max={240}
                className="w-24 bg-raised border border-border rounded-lg px-3 py-2 text-sm font-mono outline-none focus:border-flame transition-all" />
              <span className="text-sm text-[var(--text-2)]">minutes</span>
            </div>
          </div>
        </div>
      </div>

      {/* Save */}
      <button onClick={handleSave}
        className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
          saved ? 'bg-green-500/15 border border-green-500/25 text-green-400' : 'text-white'
        }`}
        style={!saved ? { background:'linear-gradient(135deg,#F97316,#EA6B0C)' } : {}}>
        {saved ? '✓ Saved' : <><Save size={14} /> Save Settings</>}
      </button>
    </div>
  );
}
