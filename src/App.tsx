import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Briefcase, 
  ShieldCheck, 
  MessageSquare, 
  Plus, 
  Bell, 
  ChevronRight,
  CheckCircle2,
  Search,
  Filter,
  DollarSign,
  Layers,
  ArrowUpRight,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from './store';

// --- Types ---
type Status = 'Belum dikerjakan' | 'Sedang dikerjakan' | 'Menunggu validasi' | 'Selesai' | 'Sudah cair';
type Role = 'ADMIN' | 'ANGGOTA' | 'VALIDATOR' | 'KEUANGAN';

// --- Components ---

const SidebarItem = ({ icon: Icon, label, active, onClick, badge }: any) => (
  <motion.button
    whileHover={{ x: 4 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className={`w-full flex items-center gap-4 px-5 py-4 rounded-[20px] transition-all relative ${
      active 
        ? 'bg-white/10 text-white shadow-[0_10px_30px_-5px_rgba(0,209,255,0.2)]' 
        : 'text-slate-400 hover:text-slate-200'
    }`}
  >
    <div className={`p-2 rounded-xl transition-colors ${active ? 'bg-electric-blue text-[#07080B]' : 'bg-white/5 text-slate-400'}`}>
      <Icon size={18} />
    </div>
    <span className="text-sm font-semibold tracking-wide">{label}</span>
    {badge && (
      <span className="ml-auto text-[10px] px-2 py-0.5 bg-neon-mint/20 text-neon-mint border border-neon-mint/30 rounded-full font-black uppercase tracking-widest">
        {badge}
      </span>
    )}
    {active && (
      <motion.div 
        layoutId="activeTab" 
        className="absolute left-[-16px] w-1.5 h-8 bg-electric-blue rounded-full shadow-[0_0_15px_rgba(0,209,255,0.8)]" 
      />
    )}
  </motion.button>
);

const StatCard = ({ label, value, progress, color = "electric-blue" }: any) => (
  <motion.div 
    whileHover={{ y: -8, scale: 1.02 }}
    className="glass-card p-8 rounded-[32px] relative overflow-hidden"
  >
    <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/5 rounded-full blur-3xl opacity-50" />
    <div className="text-slate-500 text-[10px] uppercase font-black tracking-[0.2em] mb-4">
      {label}
    </div>
    <div className="flex items-end justify-between gap-4">
      <div className="text-4xl font-bold tracking-tighter text-white">
        {value}
      </div>
      <div className={`p-3 rounded-[18px] transition-colors ${color === 'electric-blue' ? 'bg-electric-blue/10 text-electric-blue' : color === 'neon-mint' ? 'bg-neon-mint/10 text-neon-mint' : 'bg-orange-500/10 text-orange-400'}`}>
        <ArrowUpRight size={20} />
      </div>
    </div>
    {progress !== undefined && (
      <div className="mt-6">
        <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-600 mb-2">
          <span>Completion</span>
          <span>{progress}%</span>
        </div>
        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1] }}
            className={`h-full rounded-full ${color === 'electric-blue' ? 'bg-electric-blue' : 'bg-neon-mint'} shadow-[0_0_20px_rgba(0,209,255,0.3)]`}
          />
        </div>
      </div>
    )}
  </motion.div>
);

const StatusPill = ({ status }: { status: Status }) => {
  const configs: Record<Status, string> = {
    'Belum dikerjakan': 'bg-slate-800/50 text-slate-400 border-slate-700/50',
    'Sedang dikerjakan': 'bg-electric-blue/10 text-electric-blue border-electric-blue/20',
    'Menunggu validasi': 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    'Selesai': 'bg-neon-mint/10 text-neon-mint border-neon-mint/20',
    'Sudah cair': 'bg-white/10 text-white border-white/20',
  };

  return (
    <span className={`px-4 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-widest ${configs[status]}`}>
      {status}
    </span>
  );
};

export default function App() {
  const { user } = useStore();
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [activeRole, setActiveRole] = useState<Role>(user?.role || 'ADMIN');
  const [tasks, setTasks] = useState([
    { id: 'TI-2021-009', member: 'Budi Atmaja', task: 'Scraping PubMed Data', status: 'Menunggu validasi' as Status, nominal: 'Rp 1.500.000' },
    { id: 'TI-2021-042', member: 'Siti Larasati', task: 'Drafting Paper IEEE', status: 'Sedang dikerjakan' as Status, nominal: 'Rp 2.000.000' },
    { id: 'TI-2022-118', member: 'Rian Putra', task: 'Database Optimization', status: 'Sudah cair' as Status, nominal: 'Rp 1.250.000' },
    { id: 'TI-2022-088', member: 'Amelia Rose', task: 'Genomic Dataset Cleanup', status: 'Sedang dikerjakan' as Status, nominal: 'Rp 950.000' },
  ]);

  const handleFinish = (id: string, taskName: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        return { ...t, status: 'Menunggu validasi' as Status };
      }
      return t;
    }));
    // WA integration logic [cite: 89]
    console.log(`[WA GATEWAY] Notification sequence started for: ${taskName}`);
  };

  return (
    <div className="flex h-screen w-full bg-space-dark text-slate-200 font-sans overflow-hidden p-6 gap-6 relative">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-electric-blue/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[30%] h-[30%] bg-neon-mint/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Sidebar */}
      <aside className="w-72 glass rounded-[40px] flex flex-col overflow-hidden shadow-2xl relative z-10">
        <div className="p-8">
          <div className="flex items-center gap-4 mb-2">
            <motion.div 
              whileHover={{ rotate: 10, scale: 1.1 }}
              className="w-12 h-12 bg-electric-blue rounded-[20px] flex items-center justify-center font-black italic text-[#07080B] shadow-[0_0_30px_-5px_rgba(0,209,255,0.6)]"
            >
              K
            </motion.div>
            <div>
              <h1 className="text-xl font-black tracking-tighter leading-tight text-white uppercase">Kendali</h1>
              <h1 className="text-xl font-black tracking-tighter leading-tight text-electric-blue uppercase -mt-1.5 opacity-80">Riset</h1>
            </div>
          </div>
          <div className="text-[10px] text-slate-600 font-black uppercase tracking-[0.4em] pl-16">v2.4 Pro</div>
        </div>

        <nav className="px-5 space-y-2 flex-1 mt-4">
          <div className="px-6 py-2 text-[10px] font-black text-slate-700 uppercase tracking-[0.25em]">Console</div>
          <SidebarItem icon={LayoutDashboard} label="Overview" active={activeTab === 'Dashboard'} onClick={() => setActiveTab('Dashboard')} />
          <SidebarItem icon={Briefcase} label="Research Projects" active={activeTab === 'Projects'} onClick={() => setActiveTab('Projects')} badge="12" />
          <SidebarItem icon={ShieldCheck} label="Validations" active={activeTab === 'Validations'} onClick={() => setActiveTab('Validations')} />
          
          <div className="px-6 py-4 text-[10px] font-black text-slate-700 uppercase tracking-[0.25em]">Infra</div>
          <SidebarItem icon={MessageSquare} label="WA Gateway" badge="Live" />
          <SidebarItem icon={Layers} label="S3 Storage" />
        </nav>

        <div className="p-6 bg-white/[0.02] border-t border-white/[0.05]">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-[20px] bg-gradient-to-br from-electric-blue/20 to-neon-mint/20 border border-white/10 flex items-center justify-center shadow-inner">
              <Zap size={18} className="text-electric-blue" />
            </div>
            <div>
              <div className="text-xs font-bold text-white leading-none mb-1">{user?.name}</div>
              <div className="text-[9px] text-slate-500 uppercase font-black tracking-widest">{activeRole} • {user?.workspace}</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col gap-6 overflow-hidden relative z-10">
        {/* Header */}
        <header className="flex items-center justify-between h-20 glass rounded-[32px] px-10 shadow-xl border-white/[0.05]">
          <div className="flex items-center gap-6">
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] mb-1">Active Cluster</span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-neon-mint rounded-full animate-pulse shadow-[0_0_8px_#39FF14]" />
                <span className="text-sm font-bold text-slate-200">{user?.workspace} / Robotics AI</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-10">
            <div className="flex flex-col items-end">
              <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-1">Alokasi Dana</span>
              <span className="text-xl font-mono font-black text-electric-blue tracking-tighter">Rp 45.250.000</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3 pr-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-space-dark bg-slate-800 flex items-center justify-center text-[10px] font-bold">
                    {String.fromCharCode(64+i)}
                  </div>
                ))}
              </div>
              <button className="h-12 px-8 bg-white text-[#07080B] rounded-full font-black text-[11px] uppercase tracking-widest hover:scale-105 transition-all shadow-2xl shadow-white/5 flex items-center gap-2 active:scale-95">
                <Plus size={16} /> Add Task
              </button>
            </div>
          </div>
        </header>

        {/* Scrollable Body */}
        <div className="flex-1 flex flex-col gap-8 overflow-y-auto pr-2 custom-scrollbar pb-10">
          <section className="flex flex-col gap-3 pt-4">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <div className="h-0.5 w-12 bg-electric-blue rounded-full" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-electric-blue/60">Research Ops Command</span>
            </motion.div>
            <h2 className="text-5xl font-black tracking-tighter text-white">
              Antigravity <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-neon-mint">Control Center</span>
            </h2>
          </section>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard label="Live Projects" value="08" progress={72} />
            <StatCard label="Needs Validation" value="14" color="orange" />
            <StatCard label="Disbursements" value="Rp 12.4M" color="neon-mint" />
            <StatCard label="System Integrity" value="100%" color="electric-blue" />
          </div>

          {/* Data Table Wrapper */}
          <div className="glass-card rounded-[40px] flex flex-col shadow-inner overflow-hidden">
            <div className="px-10 py-8 flex justify-between items-center bg-white/[0.01]">
              <div className="flex flex-col gap-1">
                <h3 className="text-sm font-black uppercase tracking-[0.3em] text-slate-400">Research Activity Monitor</h3>
                <p className="text-[11px] text-slate-600 font-medium">Tracking tasks across {user?.workspace}</p>
              </div>
              <div className="flex gap-4">
                 <div className="relative group">
                  <Search size={14} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-electric-blue transition-colors" />
                  <input 
                    type="text" 
                    placeholder="Search researcher..."
                    className="h-12 bg-white/5 border border-white/5 rounded-[24px] pl-12 pr-6 text-xs focus:outline-none focus:border-electric-blue/40 w-72 transition-all font-medium"
                  />
                </div>
                <button className="h-12 w-12 glass rounded-full flex items-center justify-center text-slate-500 hover:text-white transition-all shadow-lg active:scale-95">
                  <Filter size={18} />
                </button>
              </div>
            </div>

            <div className="overflow-x-auto px-6 pb-6">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-700 bg-white/[0.02] rounded-full overflow-hidden">
                    <th className="px-6 py-5 rounded-l-[24px]">Researcher</th>
                    <th className="px-6 py-5">Output/Tugas</th>
                    <th className="px-6 py-5 text-center">Status</th>
                    <th className="px-6 py-5 text-right">Fee</th>
                    <th className="px-6 py-5 text-right rounded-r-[24px]">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.03]">
                  <AnimatePresence mode="popLayout">
                    {tasks.map((t, idx) => (
                      <motion.tr 
                        layout
                        key={t.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.1 }}
                        className="group hover:bg-white/[0.02] transition-all duration-300"
                      >
                        <td className="px-6 py-8">
                          <div className="flex items-center gap-5">
                            <div className="w-12 h-12 rounded-[22px] bg-gradient-to-br from-slate-900 to-space-dark border border-white/5 flex items-center justify-center text-sm font-black text-slate-500 shadow-inner group-hover:border-electric-blue/30 transition-colors">
                              {t.member.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div>
                              <div className="text-sm font-bold text-white tracking-tight">{t.member}</div>
                              <div className="text-[10px] font-mono text-slate-600 tracking-widest">{t.id}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-8">
                          <div className="text-sm font-bold text-slate-300 mb-1">{t.task}</div>
                          <div className="flex items-center gap-1.5 text-[9px] font-black text-slate-600 uppercase">
                             <Layers size={10} className="text-slate-700" /> S3_ROOT: research_data_v2.bin
                          </div>
                        </td>
                        <td className="px-6 py-8 text-center">
                          <StatusPill status={t.status} />
                        </td>
                        <td className="px-6 py-8 text-right font-mono text-slate-400 font-black italic">
                          {t.nominal}
                        </td>
                        <td className="px-6 py-8 text-right">
                          {activeRole === 'ADMIN' ? (
                            <button className="h-10 px-6 glass rounded-[20px] text-[10px] font-black uppercase tracking-[0.2em] text-electric-blue hover:bg-electric-blue hover:text-space-dark transition-all active:scale-95">
                              Review
                            </button>
                          ) : (
                            t.status === 'Sedang dikerjakan' ? (
                              <motion.button 
                                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(0,209,255,0.3)" }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => handleFinish(t.id, t.task)}
                                className="h-10 px-6 bg-gradient-to-r from-electric-blue to-blue-500 text-space-dark rounded-full text-[10px] font-black uppercase tracking-[0.1em] flex items-center gap-2 shadow-xl shadow-electric-blue/20"
                              >
                                <CheckCircle2 size={16} /> Mark Finish
                              </motion.button>
                            ) : (
                              <div className="text-[10px] font-black text-slate-700 uppercase tracking-widest pr-4">Processed</div>
                            )
                          )}
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>

            <div className="px-10 py-6 border-t border-white/5 bg-white/[0.01] flex items-center justify-between">
               <div className="flex items-center gap-3">
                 <div className="w-1.5 h-1.5 bg-neon-mint rounded-full" />
                 <span className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em]">Latest Event: Task Transitioned to Validation State</span>
               </div>
               <div className="flex gap-3">
                 <button className="h-10 px-5 glass rounded-[18px] text-[10px] font-black uppercase text-slate-500 hover:text-white transition-colors">Prev</button>
                 <button className="h-10 px-5 glass rounded-[18px] text-[10px] font-black uppercase text-electric-blue">Page 01</button>
                 <button className="h-10 px-5 glass rounded-[18px] text-[10px] font-black uppercase text-slate-500 hover:text-white transition-colors">Next</button>
               </div>
            </div>
          </div>
        </div>

        {/* Status Bar */}
        <footer className="h-12 glass rounded-[24px] px-10 flex items-center justify-between text-[9px] font-mono font-black uppercase tracking-[0.25em] text-slate-700">
          <div className="flex items-center gap-8">
            <span className="flex items-center gap-2 text-neon-mint/60">
              <span className="w-1 h-1 bg-neon-mint rounded-full" /> Node: Primary-Alpha
            </span>
            <span>Uptime: 242h 11m</span>
            <span>Network: Isolated V-NET</span>
          </div>
          <div className="flex items-center gap-6">
            <span className="text-slate-600">ID: {Math.random().toString(36).substring(7).toUpperCase()}</span>
            <div className="px-3 py-1 bg-white/[0.03] border border-white/[0.05] rounded-full text-slate-500 leading-none">
              Last Sync: {new Date().toLocaleTimeString()}
            </div>
          </div>
        </footer>
      </main>

      {/* Role Toggle Floating */}
      <div className="fixed bottom-12 right-12 z-50">
        <div className="glass p-1.5 rounded-full flex gap-1 shadow-2xl border-white/10 backdrop-blur-2xl">
          {(['ADMIN', 'ANGGOTA'] as Role[]).map(r => (
            <button
              key={r}
              onClick={() => setActiveRole(r)}
              className={`h-10 px-6 rounded-full text-[9px] font-black uppercase tracking-[0.2em] transition-all duration-500 ${
                activeRole === r 
                  ? 'bg-electric-blue text-space-dark shadow-lg shadow-electric-blue/40' 
                  : 'text-slate-600 hover:text-slate-400'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
