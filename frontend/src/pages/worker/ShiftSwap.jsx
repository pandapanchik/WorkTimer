import { useState } from 'react';
import { ArrowLeftRight, Search, Check, X, Clock, User } from 'lucide-react';
import { useLang } from '../../contexts/LanguageContext';
import { SHIFT_SWAPS, WORKERS, WEEK_DATES } from '../../data/mockData';

const STATUS_CONFIG = {
  pending:   { label:'Pending',   cls:'bg-amber-500/10 text-amber-400 border-amber-500/20' },
  accepted:  { label:'Accepted',  cls:'bg-green-500/10 text-green-400 border-green-500/20' },
  rejected:  { label:'Rejected',  cls:'bg-ember/10 text-ember border-ember/20' },
  completed: { label:'Completed', cls:'bg-blue-500/10 text-blue-400 border-blue-500/20' },
};

export default function ShiftSwap() {
  const { t } = useLang();
  const [swaps, setSwaps] = useState(SHIFT_SWAPS);
  const [search, setSearch] = useState('');
  const [selectedWorker, setSelectedWorker] = useState(null);
  const [selectedShift, setSelectedShift] = useState('');
  const [sent, setSent] = useState(false);

  const workers = WORKERS.filter(w =>
    w.role === 'cook' &&
    (search ? w.full_name.toLowerCase().includes(search.toLowerCase()) || w.worker_id.includes(search) : true)
  );

  const handleSendRequest = () => {
    if (!selectedWorker || !selectedShift) return;
    setSwaps(prev => [{
      id: prev.length + 1,
      requester: 'Me',
      target: selectedWorker.full_name,
      shift: selectedShift,
      status: 'pending',
      date: WEEK_DATES[0],
    }, ...prev]);
    setSelectedWorker(null);
    setSelectedShift('');
    setSearch('');
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  const respond = (id, accepted) => {
    setSwaps(prev => prev.map(s => s.id === id ? { ...s, status: accepted ? 'accepted' : 'rejected' } : s));
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="font-sora font-bold text-xl">{t('shift_swap')}</h1>
        <p className="text-xs text-[var(--text-3)] mt-0.5">Request shift swaps with other workers</p>
      </div>

      {/* Send request */}
      <div className="card p-5">
        <h3 className="font-sora font-semibold text-sm mb-4">Send Swap Request</h3>
        <div className="space-y-3">
          {/* Search worker */}
          <div>
            <label className="block text-xs font-medium text-[var(--text-2)] mb-1.5">Find Worker</label>
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-3)]" />
              <input value={search} onChange={e => { setSearch(e.target.value); setSelectedWorker(null); }}
                placeholder="Search by name or ID..."
                className="w-full bg-raised border border-border rounded-lg pl-9 pr-3 py-2 text-sm outline-none focus:border-flame transition-all" />
            </div>
            {/* Dropdown results */}
            {search && !selectedWorker && (
              <div className="mt-1 bg-raised border border-border rounded-lg overflow-hidden shadow-xl max-h-40 overflow-y-auto">
                {workers.slice(0,5).map(w => (
                  <button key={w.id} onClick={() => { setSelectedWorker(w); setSearch(w.full_name); }}
                    className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-hover text-left transition-all border-b border-border/50 last:border-0">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold"
                      style={{ background:'linear-gradient(135deg,#F97316,#F59E0B)', color:'white' }}>
                      {w.full_name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{w.full_name}</p>
                      <p className="text-[10px] text-[var(--text-3)]">ID: {w.worker_id}</p>
                    </div>
                  </button>
                ))}
                {workers.length === 0 && (
                  <p className="px-3 py-2.5 text-xs text-[var(--text-3)]">No workers found</p>
                )}
              </div>
            )}
          </div>

          {selectedWorker && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-flame/5 border border-flame/20">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                style={{ background:'linear-gradient(135deg,#F97316,#F59E0B)', color:'white' }}>
                {selectedWorker.full_name.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-medium">{selectedWorker.full_name}</p>
                <p className="text-[10px] text-[var(--text-3)]">ID: {selectedWorker.worker_id}</p>
              </div>
              <button onClick={() => { setSelectedWorker(null); setSearch(''); }} className="ml-auto p-1 hover:text-ember transition-colors">
                <X size={14} />
              </button>
            </div>
          )}

          {/* Select shift */}
          <div>
            <label className="block text-xs font-medium text-[var(--text-2)] mb-1.5">Shift to Swap</label>
            <select value={selectedShift} onChange={e => setSelectedShift(e.target.value)}
              className="w-full bg-raised border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-flame transition-all">
              <option value="">Select shift...</option>
              {WEEK_DATES.slice(0,5).map((d, i) => (
                <option key={d} value={`1.Zmiana ${['Mon','Tue','Wed','Thu','Fri'][i]}`}>
                  1.Zmiana — {['Mon','Tue','Wed','Thu','Fri'][i]} ({d})
                </option>
              ))}
              {WEEK_DATES.slice(0,5).map((d, i) => (
                <option key={`2-${d}`} value={`2.Zmiana ${['Mon','Tue','Wed','Thu','Fri'][i]}`}>
                  2.Zmiana — {['Mon','Tue','Wed','Thu','Fri'][i]} ({d})
                </option>
              ))}
            </select>
          </div>

          <button onClick={handleSendRequest} disabled={!selectedWorker || !selectedShift}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-white text-sm font-medium transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            style={{ background:'linear-gradient(135deg,#F97316,#EA6B0C)' }}>
            <ArrowLeftRight size={14} /> Send Swap Request
          </button>

          {sent && <p className="text-center text-xs text-green-400">✓ Swap request sent!</p>}
        </div>
      </div>

      {/* Swap history */}
      <div>
        <h3 className="font-sora font-semibold text-sm mb-3">Swap Requests</h3>
        <div className="space-y-2">
          {swaps.map(swap => {
            const sc = STATUS_CONFIG[swap.status];
            const isIncoming = swap.target === 'Me';
            return (
              <div key={swap.id} className="card p-4 flex items-center gap-4">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  isIncoming ? 'bg-blue-500/10' : 'bg-flame/10'
                }`}>
                  <ArrowLeftRight size={16} className={isIncoming ? 'text-blue-400' : 'text-flame'} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">
                    {isIncoming ? `From: ${swap.requester}` : `To: ${swap.target}`}
                  </p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <Clock size={10} className="text-[var(--text-3)]" />
                    <span className="text-[10px] text-[var(--text-3)]">{swap.shift}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {isIncoming && swap.status === 'pending' && (
                    <>
                      <button onClick={() => respond(swap.id, true)}
                        className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-xs hover:bg-green-500/20 transition-all">
                        <Check size={11} /> Accept
                      </button>
                      <button onClick={() => respond(swap.id, false)}
                        className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-ember/10 border border-ember/20 text-ember text-xs hover:bg-ember/20 transition-all">
                        <X size={11} /> Reject
                      </button>
                    </>
                  )}
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${sc.cls}`}>
                    {sc.label}
                  </span>
                </div>
              </div>
            );
          })}
          {swaps.length === 0 && (
            <p className="text-center py-8 text-[var(--text-3)] text-sm">{t('no_data')}</p>
          )}
        </div>
      </div>
    </div>
  );
}
