import { useState } from 'react';
import { Send, MessageSquare, Users, User } from 'lucide-react';
import { useLang } from '../../contexts/LanguageContext';
import { MESSAGES, WORKERS } from '../../data/mockData';

export default function Messages() {
  const { t } = useLang();
  const [messages, setMessages] = useState(MESSAGES);
  const [form, setForm] = useState({ to: 'all', recipient: '', subject: '', body: '' });
  const [sent, setSent] = useState(false);

  const handleSend = e => {
    e.preventDefault();
    if (!form.body.trim()) return;
    setMessages(prev => [{
      id: prev.length + 1,
      from: 'Super Admin',
      to: form.to === 'all' ? 'All workers' : form.recipient,
      subject: form.subject || '(No subject)',
      body: form.body,
      time: 'Just now',
      read: true,
    }, ...prev]);
    setForm({ to:'all', recipient:'', subject:'', body:'' });
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div>
        <h1 className="font-sora font-bold text-xl">{t('messages')}</h1>
        <p className="text-xs text-[var(--text-3)] mt-0.5">Send messages to workers or broadcast to all</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Compose */}
        <div className="card p-5">
          <h3 className="font-sora font-semibold text-sm mb-4">Compose Message</h3>
          <form onSubmit={handleSend} className="space-y-3">
            {/* To */}
            <div>
              <label className="block text-xs font-medium text-[var(--text-2)] mb-1.5">Send to</label>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => setForm(f=>({...f,to:'all'}))}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs border transition-all
                    ${form.to==='all' ? 'bg-flame/15 border-flame/30 text-flame' : 'border-border text-[var(--text-2)] hover:bg-hover'}`}>
                  <Users size={12} /> {t('all_workers')}
                </button>
                <button type="button" onClick={() => setForm(f=>({...f,to:'individual'}))}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs border transition-all
                    ${form.to==='individual' ? 'bg-flame/15 border-flame/30 text-flame' : 'border-border text-[var(--text-2)] hover:bg-hover'}`}>
                  <User size={12} /> Individual
                </button>
              </div>
            </div>

            {form.to === 'individual' && (
              <div>
                <label className="block text-xs font-medium text-[var(--text-2)] mb-1.5">Worker</label>
                <select value={form.recipient} onChange={e => setForm(f=>({...f,recipient:e.target.value}))}
                  className="w-full bg-raised border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-flame transition-all">
                  <option value="">Select worker...</option>
                  {WORKERS.filter(w=>w.role!=='super_admin').map(w => (
                    <option key={w.id} value={w.full_name}>{w.full_name} (#{w.worker_id})</option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-[var(--text-2)] mb-1.5">Subject</label>
              <input value={form.subject} onChange={e => setForm(f=>({...f,subject:e.target.value}))}
                placeholder="Optional subject..."
                className="w-full bg-raised border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-flame transition-all" />
            </div>

            <div>
              <label className="block text-xs font-medium text-[var(--text-2)] mb-1.5">Message *</label>
              <textarea value={form.body} onChange={e => setForm(f=>({...f,body:e.target.value}))} required
                rows={5} placeholder="Write your message here..."
                className="w-full bg-raised border border-border rounded-lg px-3 py-2 text-sm outline-none focus:border-flame transition-all resize-none" />
            </div>

            <button type="submit"
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-white text-sm font-medium transition-all"
              style={{ background:'linear-gradient(135deg,#F97316,#EA6B0C)' }}>
              <Send size={14} /> {t('send')}
            </button>

            {sent && (
              <p className="text-center text-xs text-green-400">✓ Message sent successfully</p>
            )}
          </form>
        </div>

        {/* Inbox / Sent */}
        <div className="card p-5">
          <h3 className="font-sora font-semibold text-sm mb-4">Recent Messages</h3>
          <div className="space-y-3">
            {messages.map(m => (
              <div key={m.id}
                className={`p-3 rounded-lg border transition-all cursor-pointer hover:border-flame/20
                  ${m.read ? 'border-border bg-raised/30' : 'border-flame/20 bg-flame/5'}`}>
                <div className="flex items-start justify-between gap-2 mb-1">
                  <div className="flex items-center gap-1.5">
                    <MessageSquare size={12} className={m.read ? 'text-[var(--text-3)]' : 'text-flame'} />
                    <span className={`text-xs font-medium ${m.read ? 'text-[var(--text-2)]' : 'text-[var(--text-1)]'}`}>
                      {m.subject}
                    </span>
                  </div>
                  <span className="text-[10px] text-[var(--text-3)] flex-shrink-0">{m.time}</span>
                </div>
                <p className="text-[10px] text-[var(--text-3)] mb-1">
                  From: <span className="text-[var(--text-2)]">{m.from}</span> → <span className="text-[var(--text-2)]">{m.to}</span>
                </p>
                <p className="text-xs text-[var(--text-2)] line-clamp-2">{m.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
