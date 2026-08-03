import { useState } from 'react';
import { Edit2, Clock, Shield, MapPin, X } from 'lucide-react';
import { useLang } from '../../contexts/LanguageContext';
import { BRANCHES } from '../../data/mockData';

function BranchModal({ branch, onClose, onSave }) {
  const [form, setForm] = useState({ ...branch });
  const handleSubmit = e => { e.preventDefault(); onSave(form); };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative card p-6 w-full max-w-lg shadow-2xl animate-slide-in overflow-y-auto max-h-[90vh]">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-sora font-semibold text-base">{branch.name} — Settings</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-hover text-[var(--text-3)] transition-all"><X size={16} /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[var(--text-2)] mb-1.5">Branch Name</label>
              <input value={form.name} onChange={e => setForm(f=>({...f,name:e.target.value}))}
                className="w-full bg-raised border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-flame transition-all" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--text-2)] mb-1.5">City</label>
              <input value={form.city} onChange={e => setForm(f=>({...f,city:e.target.value}))}
                className="w-full bg-raised border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-flame transition-all" />
            </div>
          </div>

          <div className="p-3 rounded-lg border border-border bg-raised/50">
            <h4 className="text-xs font-semibold text-[var(--text-2)] mb-3 flex items-center gap-1.5">
              <Clock size={12} className="text-flame" /> 1.Zmiana (First Shift)
            </h4>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] text-[var(--text-3)] mb-1">Start</label>
                <input type="time" value={form.shift1?.split('-')[0] || '07:00'}
                  onChange={e => setForm(f=>({...f,shift1:`${e.target.value}-${f.shift1?.split('-')[1]||'17:00'}`}))}
                  className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-flame transition-all font-mono" />
              </div>
              <div>
                <label className="block text-[10px] text-[var(--text-3)] mb-1">End</label>
                <input type="time" value={form.shift1?.split('-')[1] || '17:00'}
                  onChange={e => setForm(f=>({...f,shift1:`${f.shift1?.split('-')[0]||'07:00'}-${e.target.value}`}))}
                  className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-flame transition-all font-mono" />
              </div>
            </div>
          </div>

          <div className="p-3 rounded-lg border border-border bg-raised/50">
            <h4 className="text-xs font-semibold text-[var(--text-2)] mb-3 flex items-center gap-1.5">
              <Clock size={12} className="text-blue-400" /> 2.Zmiana (Second Shift)
            </h4>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] text-[var(--text-3)] mb-1">Start</label>
                <input type="time" value="17:00"
                  className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-sm font-mono" />
              </div>
              <div>
                <label className="block text-[10px] text-[var(--text-3)] mb-1">End (Mon-Thu)</label>
                <input type="time" value="02:00"
                  className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-sm font-mono" />
              </div>
              <div className="col-span-2">
                <label className="block text-[10px] text-[var(--text-3)] mb-1">End (Fri-Sat)</label>
                <input type="time" value="05:00"
                  className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-sm font-mono" />
              </div>
            </div>
          </div>

          <div className="p-3 rounded-lg border border-border bg-raised/50">
            <h4 className="text-xs font-semibold text-[var(--text-2)] mb-3 flex items-center gap-1.5">
              <Shield size={12} className="text-amber" /> Tolerance
            </h4>
            <div>
              <label className="block text-[10px] text-[var(--text-3)] mb-1">Minutes (applies to both arrival and departure)</label>
              <input type="number" value={form.tolerance} onChange={e => setForm(f=>({...f,tolerance:parseInt(e.target.value)}))}
                min={0} max={60}
                className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-flame transition-all font-mono" />
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 py-2 rounded-lg border border-border text-sm hover:bg-hover transition-all">Cancel</button>
            <button type="submit"
              className="flex-1 py-2 rounded-lg text-white text-sm font-medium"
              style={{ background: 'linear-gradient(135deg, #F97316, #EA6B0C)' }}>
              Save Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Branches() {
  const { t } = useLang();
  const [branches, setBranches] = useState(BRANCHES);
  const [editing, setEditing] = useState(null);

  const handleSave = (form) => {
    setBranches(prev => prev.map(b => b.id === form.id ? form : b));
    setEditing(null);
  };

  const cities = [...new Set(branches.map(b => b.city))];

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="font-sora font-bold text-xl">{t('branches')}</h1>
        <p className="text-xs text-[var(--text-3)] mt-0.5">{branches.length} branches across Poland</p>
      </div>

      {/* City groups */}
      {cities.map(city => (
        <div key={city}>
          <h3 className="font-sora font-semibold text-sm text-[var(--text-2)] mb-3 flex items-center gap-2">
            <MapPin size={13} className="text-flame" /> {city}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {branches.filter(b => b.city === city).map(b => (
              <div key={b.id} className="card p-4 hover:border-flame/20 transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-sora font-semibold text-sm">{b.name}</h4>
                    <p className="text-[10px] text-[var(--text-3)] mt-0.5">Manager: {b.manager}</p>
                  </div>
                  <button onClick={() => setEditing(b)}
                    className="p-1.5 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-hover text-[var(--text-3)] hover:text-flame transition-all">
                    <Edit2 size={13} />
                  </button>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-green-400" />
                      <span className="text-[10px] text-[var(--text-3)]">1.Zmiana</span>
                    </div>
                    <span className="font-mono text-[10px] text-green-400">{b.shift1}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-blue-400" />
                      <span className="text-[10px] text-[var(--text-3)]">2.Zmiana</span>
                    </div>
                    <span className="font-mono text-[10px] text-blue-400">{b.shift2}</span>
                  </div>
                  <div className="flex items-center justify-between pt-1 border-t border-border">
                    <div className="flex items-center gap-1.5">
                      <Shield size={10} className="text-amber" />
                      <span className="text-[10px] text-[var(--text-3)]">Tolerance</span>
                    </div>
                    <span className="font-mono text-[10px] text-amber">{b.tolerance} min</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {editing && (
        <BranchModal branch={editing} onClose={() => setEditing(null)} onSave={handleSave} />
      )}
    </div>
  );
}
