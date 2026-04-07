import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Activity, 
  Bell, 
  Database, 
  Layers, 
  Monitor, 
  Smartphone, 
  AlertCircle, 
  Settings, 
  ChevronRight,
  Search,
  HelpCircle,
  Menu,
  FileText,
  Clock,
  Share2,
  MoreHorizontal,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  X,
  Plus,
  Filter,
  ArrowLeft,
  Eye,
  History,
  Send,
  MessageSquare,
  Video,
  Cpu,
  Slack,
  FileJson,
  Link as LinkIcon,
  Download
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_RETRO, Retrospective, Section } from './types';
import { cn } from './lib/utils';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

// --- Components ---

const SourceBadge = ({ type }: any) => {
  const config: any = {
    snow: { color: 'bg-blue-500', icon: Database, label: 'ServiceNow' },
    nr: { color: 'bg-green-500', icon: Activity, label: 'New Relic' },
    slack: { color: 'bg-orange-500', icon: MessageSquare, label: 'Slack' },
    zoom: { color: 'bg-purple-500', icon: Video, label: 'Zoom' },
    ai: { color: 'bg-indigo-500', icon: Cpu, label: 'AI Synthesis' },
  };

  const { color, icon: Icon, label } = config[type];

  return (
    <div className="group relative flex items-center justify-center">
      <div className={cn("w-5 h-5 rounded-full flex items-center justify-center text-white", color)}>
        <Icon size={12} />
      </div>
      <div className="absolute bottom-full mb-2 hidden group-hover:block bg-gray-800 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap z-50">
        {label}
      </div>
    </div>
  );
};

interface SidebarItem {
  id: string;
  icon?: any;
  label?: string;
  type?: 'divider' | 'group';
  badge?: string;
  children?: SidebarItem[];
}

const Sidebar = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (t: string) => void }) => {
  const items: SidebarItem[] = [
    { id: 'home', icon: LayoutDashboard, label: 'Home' },
    { id: 'integrations', icon: Plus, label: 'Integrations' },
    { id: 'capabilities', icon: Layers, label: 'All Capabilities' },
    { id: 'catalogs', icon: FileText, label: 'Catalogs' },
    { id: 'divider1', type: 'divider' },
    { id: 'dashboards', icon: Monitor, label: 'Dashboards' },
    { id: 'apm', icon: Activity, label: 'APM & Services' },
    { id: 'logs', icon: FileJson, label: 'Logs' },
    { 
      id: 'alerts-group', 
      label: 'Alerts & Issues', 
      type: 'group',
      children: [
        { id: 'issues', icon: AlertCircle, label: 'Issues' },
        { id: 'retrospectives', icon: FileText, label: 'Retrospectives', badge: 'New' },
        { id: 'alert-conditions', icon: Bell, label: 'Alert conditions' },
      ]
    },
    { id: 'infrastructure', icon: Database, label: 'Infrastructure' },
  ];

  return (
    <div className="w-64 bg-[#1d252c] text-gray-400 flex flex-col h-screen border-r border-gray-800 shrink-0">
      <div className="p-4 flex items-center gap-2 text-white font-bold text-lg">
        <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
          <div className="w-4 h-4 bg-[#1d252c] rounded-sm" />
        </div>
        <span>new relic</span>
      </div>
      
      <div className="flex-1 overflow-y-auto py-4">
        {items.map((item) => {
          if (item.type === 'divider') return <div key={item.id} className="h-px bg-gray-800 my-4 mx-4" />;
          
          if (item.type === 'group') {
            return (
              <div key={item.id} className="mb-4">
                <div className="px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-gray-500">
                  {item.label}
                </div>
                {item.children?.map(child => {
                  const Icon = child.icon as any;
                  const isActive = activeTab === child.id;
                  return (
                    <button
                      key={child.id}
                      onClick={() => setActiveTab(child.id)}
                      className={cn(
                        "w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors hover:bg-gray-800 hover:text-white",
                        isActive && "bg-gray-800 text-white border-l-4 border-blue-500"
                      )}
                    >
                      <Icon size={18} />
                      <span className="flex-1 text-left">{child.label}</span>
                      {child.badge && (
                        <span className="bg-blue-600 text-white text-[10px] px-1.5 py-0.5 rounded font-bold uppercase">
                          {child.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            );
          }

          const Icon = item.icon as any;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors hover:bg-gray-800 hover:text-white",
                isActive && "bg-gray-800 text-white border-l-4 border-blue-500"
              )}
            >
              <Icon size={18} />
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge && (
                <span className="bg-blue-600 text-white text-[10px] px-1.5 py-0.5 rounded font-bold uppercase">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
      
      <div className="p-4 border-t border-gray-800">
        <button className="flex items-center gap-3 text-sm hover:text-white">
          <Settings size={18} />
          <span>Settings</span>
        </button>
      </div>
    </div>
  );
};

const TopBar = () => (
  <div className="h-12 bg-[#1d252c] border-b border-gray-800 flex items-center justify-between px-4 text-gray-400 shrink-0">
    <div className="flex items-center gap-4 flex-1 max-w-2xl">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2" size={14} />
        <input 
          type="text" 
          placeholder="Find what you need" 
          className="w-full bg-gray-800 border-none rounded py-1 pl-9 pr-4 text-sm focus:ring-1 focus:ring-blue-500 outline-none"
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] bg-gray-700 px-1 rounded">⌘ K</div>
      </div>
    </div>
    
    <div className="flex items-center gap-4">
      <div className="text-xs">Account: 10581561 - GIN - Master Account</div>
      <HelpCircle size={18} />
      <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-xs font-bold text-white">AK</div>
    </div>
  </div>
);

// --- Views ---

const SlackNotification = ({ onEdit }: { onEdit: () => void }) => (
  <div className="fixed bottom-8 right-8 w-96 bg-white rounded-lg shadow-2xl border border-gray-200 overflow-hidden z-50 font-sans">
    <div className="bg-[#4a154b] p-3 flex items-center justify-between text-white">
      <div className="flex items-center gap-2">
        <Slack size={18} />
        <span className="font-bold text-sm">Slack</span>
      </div>
      <X size={16} className="cursor-pointer" />
    </div>
    <div className="p-4 space-y-3">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 bg-indigo-600 rounded flex items-center justify-center text-white shrink-0">
          <Cpu size={20} />
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm">NR SRE Agent</span>
            <span className="text-[10px] text-gray-500">APP 3:26 PM</span>
          </div>
          <div className="text-sm font-bold">Retrospective Draft Ready</div>
          <div className="text-xs text-gray-600">
            <span className="font-bold">Incident:</span> INC0012345 - API Gateway Timeout<br/>
            <span className="font-bold">Duration:</span> 42 minutes (P1)<br/>
            <span className="font-bold">Impact:</span> ~12.5k users affected (502 Errors)
          </div>
        </div>
      </div>
      
      <div className="bg-gray-50 border border-gray-200 rounded p-3 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold">Quality Score:</span>
          <span className="text-xs font-bold text-green-600">🟢 95%</span>
        </div>
        <div className="text-xs text-gray-700 leading-relaxed">
          <span className="font-bold italic">Root Cause Summary:</span> Connection pool exhaustion in `OrderAPI` triggered by a surge in retry logic from `MobileApp-iOS`.
        </div>
      </div>
      
      <div className="flex gap-2 pt-2">
        <button className="flex-1 bg-green-600 text-white text-xs font-bold py-2 rounded hover:bg-green-700 transition-colors">
          ✅ Publish as-is
        </button>
        <button 
          onClick={onEdit}
          className="flex-1 bg-white border border-gray-300 text-gray-700 text-xs font-bold py-2 rounded hover:bg-gray-50 transition-colors"
        >
          🖊️ Edit in New Relic
        </button>
        <button className="p-2 bg-white border border-gray-300 rounded hover:bg-gray-50">
          <Eye size={14} />
        </button>
      </div>
    </div>
  </div>
);

const RetrospectivesLanding = ({ onEdit }: { onEdit: (r: Retrospective) => void }) => {
  const [search, setSearch] = useState('');
  
  const retros = [
    MOCK_RETRO,
    { ...MOCK_RETRO, id: 'retro_2', snow_incident_id: 'INC0012311', title: 'DB Connection Leak', status: 'published', quality_score: 100 },
    { ...MOCK_RETRO, id: 'retro_3', snow_incident_id: 'INC0012400', title: 'Auth Service Latency', status: 'archived', quality_score: 70 },
  ];

  return (
    <div className="flex-1 flex flex-col bg-[#f0f2f4] overflow-hidden">
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Retrospectives</h1>
          <button className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-bold flex items-center gap-2 hover:bg-blue-700">
            <Plus size={16} />
            Generate Retrospective
          </button>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by Incident ID, Issue ID, Service, or Keyword..." 
              className="w-full border border-gray-300 rounded-md py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded text-sm font-medium hover:bg-gray-50">
            <Filter size={16} />
            Filters
          </button>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {retros.map((retro) => (
          <div key={retro.id} className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow p-5">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <span className="text-blue-600 font-bold text-sm">{retro.snow_incident_id}</span>
                  <h3 className="font-bold text-lg text-gray-900">{retro.title}</h3>
                  <span className={cn(
                    "text-[10px] font-bold uppercase px-2 py-0.5 rounded",
                    retro.status === 'draft' ? "bg-yellow-100 text-yellow-700" : 
                    retro.status === 'published' ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                  )}>
                    {retro.status}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    <span>Apr 3, 2026</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Layers size={14} />
                    <span>{retro.affected_services.join(', ')}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <AlertCircle size={14} />
                    <span>{retro.priority}</span>
                  </div>
                </div>
              </div>
              
              <div className="text-right space-y-2">
                <div className="flex items-center gap-2 justify-end">
                  <span className="text-xs text-gray-500">Quality Score:</span>
                  <span className={cn(
                    "font-bold text-sm",
                    retro.quality_score >= 90 ? "text-green-600" : "text-yellow-600"
                  )}>
                    {retro.quality_score}%
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => onEdit(retro as any)}
                    className="px-3 py-1.5 text-sm font-medium border border-gray-300 rounded hover:bg-gray-50"
                  >
                    Edit
                  </button>
                  <button className="px-3 py-1.5 text-sm font-medium bg-blue-600 text-white rounded hover:bg-blue-700">
                    View
                  </button>
                  <button className="p-1.5 border border-gray-300 rounded hover:bg-gray-50">
                    <MoreHorizontal size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const EditorView = ({ retro, onBack }: { retro: Retrospective, onBack: () => void }) => {
  const [activeSection, setActiveSection] = useState(retro.sections[0].id);
  const [showPublishModal, setShowPublishModal] = useState(false);

  const chartData = [
    { time: '09:50', errors: 10, throughput: 100 },
    { time: '10:00', errors: 12, throughput: 110 },
    { time: '10:05', errors: 450, throughput: 150 },
    { time: '10:10', errors: 890, throughput: 180 },
    { time: '10:20', errors: 1200, throughput: 200 },
    { time: '10:30', errors: 600, throughput: 160 },
    { time: '10:40', errors: 150, throughput: 120 },
    { time: '10:50', errors: 20, throughput: 105 },
  ];

  return (
    <div className="flex-1 flex flex-col bg-white overflow-hidden relative">
      {/* Header */}
      <div className="h-16 border-b border-gray-200 flex items-center justify-between px-6 shrink-0">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full">
            <ArrowLeft size={20} />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-blue-600 font-bold text-sm">{retro.snow_incident_id}</span>
              <h1 className="font-bold text-lg">{retro.title}</h1>
            </div>
            <div className="text-[10px] text-gray-500 flex items-center gap-2">
              <span className="flex items-center gap-1"><CheckCircle2 size={10} className="text-green-500" /> Auto-saved 2m ago</span>
              <span>•</span>
              <button className="hover:underline flex items-center gap-1"><History size={10} /> Version history</button>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 text-sm font-medium border border-gray-300 rounded flex items-center gap-2 hover:bg-gray-50">
            <Eye size={16} />
            Preview
          </button>
          <div className="relative">
            <button 
              onClick={() => setShowPublishModal(true)}
              className="px-4 py-2 text-sm font-bold bg-blue-600 text-white rounded flex items-center gap-2 hover:bg-blue-700"
            >
              Publish
              <ChevronRight size={16} className="rotate-90" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Navigation Sidebar */}
        <div className="w-64 border-r border-gray-200 bg-gray-50 overflow-y-auto shrink-0">
          <div className="p-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Sections</div>
          {retro.sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={cn(
                "w-full flex items-center justify-between px-4 py-3 text-sm transition-colors hover:bg-white",
                activeSection === section.id && "bg-white border-r-2 border-blue-500 text-blue-600 font-bold"
              )}
            >
              <span>{section.title}</span>
              <div className="flex gap-1">
                {section.sources.map(s => <SourceBadge key={s} type={s} />)}
              </div>
            </button>
          ))}
        </div>

        {/* Editor Content */}
        <div className="flex-1 overflow-y-auto p-10">
          <div className="max-w-3xl mx-auto space-y-12">
            {retro.sections.map((section) => (
              <section 
                key={section.id} 
                id={section.id} 
                className={cn(
                  "space-y-4 transition-opacity",
                  activeSection !== section.id && "opacity-40 grayscale-[0.5]"
                )}
              >
                <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                  <h2 className="text-xl font-bold text-gray-900">{section.title}</h2>
                  <div className="flex gap-2">
                    {section.sources.map(s => <SourceBadge key={s} type={s} />)}
                  </div>
                </div>

                {section.type === 'text' && (
                  <div className="min-h-[100px] p-4 bg-white border border-gray-200 rounded-md focus-within:ring-2 focus-within:ring-blue-500 transition-all">
                    <textarea 
                      className="w-full h-full border-none outline-none resize-none text-gray-700 leading-relaxed"
                      defaultValue={section.content}
                      rows={4}
                    />
                  </div>
                )}

                {section.type === 'timeline' && (
                  <div className="space-y-4">
                    <div className="relative pl-8 space-y-8 before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-200">
                      {section.data.map((item: any, i: number) => (
                        <div key={i} className="relative">
                          <div className={cn(
                            "absolute -left-[21px] top-1 w-3 h-3 rounded-full border-2 border-white",
                            item.source === 'snow' ? "bg-blue-500" : item.source === 'nr' ? "bg-green-500" : "bg-orange-500"
                          )} />
                          <div className="flex items-center gap-4">
                            <span className="text-xs font-bold text-gray-400 w-16">{item.time}</span>
                            <div className="flex-1 p-3 bg-gray-50 rounded border border-gray-200 text-sm">
                              {item.event}
                            </div>
                            <SourceBadge type={item.source} />
                          </div>
                        </div>
                      ))}
                    </div>
                    <button className="ml-8 text-sm text-blue-600 font-bold flex items-center gap-1 hover:underline">
                      <Plus size={14} /> Add Event
                    </button>
                  </div>
                )}

                {section.type === 'metrics' && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-3 gap-4">
                      <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                        <div className="text-xs text-blue-600 font-bold uppercase mb-1">Duration</div>
                        <div className="text-2xl font-bold text-blue-900">{section.data.duration} mins</div>
                      </div>
                      <div className="p-4 bg-red-50 rounded-lg border border-red-100">
                        <div className="text-xs text-red-600 font-bold uppercase mb-1">Total Errors</div>
                        <div className="text-2xl font-bold text-red-900">{section.data.errors.toLocaleString()}</div>
                      </div>
                      <div className="p-4 bg-green-50 rounded-lg border border-green-100">
                        <div className="text-xs text-green-600 font-bold uppercase mb-1">Users Affected</div>
                        <div className="text-2xl font-bold text-green-900">{section.data.users.toLocaleString()}</div>
                      </div>
                    </div>
                    
                    <div className="h-64 w-full bg-white border border-gray-200 rounded-lg p-4">
                      <div className="text-xs font-bold text-gray-500 mb-4 uppercase">Incident Telemetry (NRQL)</div>
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData}>
                          <defs>
                            <linearGradient id="colorErrors" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                              <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                          <XAxis dataKey="time" fontSize={10} axisLine={false} tickLine={false} />
                          <YAxis fontSize={10} axisLine={false} tickLine={false} />
                          <Tooltip />
                          <Area type="monotone" dataKey="errors" stroke="#ef4444" fillOpacity={1} fill="url(#colorErrors)" strokeWidth={2} />
                          <Area type="monotone" dataKey="throughput" stroke="#3b82f6" fill="transparent" strokeWidth={2} strokeDasharray="5 5" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}

                {section.type === 'list' && (
                  <div className="space-y-3">
                    {section.data.map((item: any, i: number) => (
                      <div key={i} className="flex items-center gap-4 p-3 bg-white border border-gray-200 rounded-md group">
                        <div className="w-6 h-6 rounded border border-gray-300 flex items-center justify-center text-gray-300">
                          <CheckCircle2 size={14} />
                        </div>
                        <div className="flex-1 text-sm text-gray-700">{item.item}</div>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1 text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                            AK
                            <span>{item.assignee}</span>
                          </div>
                          <div className="text-xs text-gray-400">{item.date}</div>
                        </div>
                      </div>
                    ))}
                    <button className="text-sm text-blue-600 font-bold flex items-center gap-1 hover:underline">
                      <Plus size={14} /> Add Action Item
                    </button>
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>
      </div>

      {/* Publish Modal */}
      <AnimatePresence>
        {showPublishModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 flex items-center justify-center z-[60] p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-lg shadow-2xl w-full max-w-md overflow-hidden"
            >
              <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                <h3 className="text-lg font-bold">Publish Retrospective</h3>
                <button onClick={() => setShowPublishModal(false)}><X size={20} /></button>
              </div>
              <div className="p-6 space-y-6">
                <div className="space-y-3">
                  <div className="text-xs font-bold text-gray-500 uppercase">Destinations</div>
                  {[
                    { id: 'slack', label: 'Slack (#inc-0012345)', icon: Slack, checked: true },
                    { id: 'snow', label: 'ServiceNow (INC0012345)', icon: Database, checked: true },
                    { id: 'nr', label: 'New Relic Archive', icon: Activity, checked: true },
                    { id: 'confluence', label: 'Confluence', icon: FileText, checked: false },
                  ].map(dest => (
                    <label key={dest.id} className="flex items-center gap-3 p-3 border border-gray-200 rounded-md cursor-pointer hover:bg-gray-50">
                      <input type="checkbox" defaultChecked={dest.checked} className="w-4 h-4 text-blue-600" />
                      <dest.icon size={18} className="text-gray-400" />
                      <span className="text-sm font-medium flex-1">{dest.label}</span>
                    </label>
                  ))}
                </div>
                
                <div className="space-y-3">
                  <div className="text-xs font-bold text-gray-500 uppercase">Automation</div>
                  <label className="flex items-center gap-3">
                    <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600" />
                    <span className="text-sm">Create JIRA tickets for action items</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <input type="checkbox" className="w-4 h-4 text-blue-600" />
                    <span className="text-sm">Notify stakeholders via email</span>
                  </label>
                </div>
              </div>
              <div className="p-6 bg-gray-50 flex gap-3">
                <button 
                  onClick={() => setShowPublishModal(false)}
                  className="flex-1 py-2 border border-gray-300 rounded font-bold text-sm hover:bg-white"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => {
                    setShowPublishModal(false);
                    onBack();
                  }}
                  className="flex-1 py-2 bg-blue-600 text-white rounded font-bold text-sm hover:bg-blue-700"
                >
                  Confirm & Publish
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const IssuesLanding = ({ onSelectIssue }: { onSelectIssue: (issue: any) => void }) => {
  const issues = [
    { id: '123456789', title: 'API Gateway Timeout', priority: 'P1', state: 'CLOSED', opened_at: '2026-04-03T10:00:00Z', closed_at: '2026-04-03T10:42:00Z', service: 'OrderAPI' },
    { id: '987654321', title: 'DB Connection Leak', priority: 'P2', state: 'ACTIVATED', opened_at: '2026-04-03T12:00:00Z', service: 'AuthSvc' },
  ];

  return (
    <div className="flex-1 flex flex-col bg-[#f0f2f4] overflow-hidden">
      <div className="bg-white border-b border-gray-200 p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Issues & Activity</h1>
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Filter by ID or names" 
              className="w-full border border-gray-300 rounded py-1.5 pl-9 pr-4 text-sm outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
          <div className="flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1.5 rounded text-sm font-medium border border-blue-100">
            Issue state = Active <X size={14} className="cursor-pointer" />
          </div>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-6">
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 border-b border-gray-200 text-gray-500 font-bold uppercase text-[10px]">
              <tr>
                <th className="px-6 py-3">Issue</th>
                <th className="px-6 py-3">State</th>
                <th className="px-6 py-3">Priority</th>
                <th className="px-6 py-3">Service</th>
                <th className="px-6 py-3">Opened</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {issues.map(issue => (
                <tr 
                  key={issue.id} 
                  onClick={() => onSelectIssue(issue)}
                  className="hover:bg-blue-50 cursor-pointer transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="font-bold text-blue-600">#{issue.id}</div>
                    <div className="text-gray-900">{issue.title}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2 py-0.5 rounded text-[10px] font-bold uppercase",
                      issue.state === 'CLOSED' ? "bg-gray-100 text-gray-600" : "bg-red-100 text-red-600"
                    )}>
                      {issue.state}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-700">{issue.priority}</td>
                  <td className="px-6 py-4 text-gray-600">{issue.service}</td>
                  <td className="px-6 py-4 text-gray-500">{new Date(issue.opened_at).toLocaleTimeString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const IssueDetailView = ({ issue, onBack, onEditRetro }: { issue: any, onBack: () => void, onEditRetro: (r: any) => void }) => {
  const [activeTab, setActiveTab] = useState('overview');
  
  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'activity', label: 'Activity' },
    { id: 'postmortems', label: 'Postmortems' },
    { id: 'retrospective', label: 'Retrospective', badge: 'AI' },
  ];

  return (
    <div className="flex-1 flex flex-col bg-[#f0f2f4] overflow-hidden">
      <div className="bg-white border-b border-gray-200 px-6 pt-6">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={onBack} className="p-1 hover:bg-gray-100 rounded text-gray-500">
            <ArrowLeft size={20} />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-blue-600 font-bold">#{issue.id}</span>
              <h1 className="text-xl font-bold text-gray-900">{issue.title}</h1>
            </div>
            <div className="text-xs text-gray-500">Opened {new Date(issue.opened_at).toLocaleString()}</div>
          </div>
        </div>
        
        <div className="flex gap-8">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "pb-3 text-sm font-medium transition-colors relative",
                activeTab === tab.id ? "text-blue-600" : "text-gray-500 hover:text-gray-700"
              )}
            >
              {tab.label}
              {tab.badge && (
                <span className="ml-1.5 bg-indigo-100 text-indigo-600 text-[9px] px-1 py-0.5 rounded font-bold uppercase">
                  {tab.badge}
                </span>
              )}
              {activeTab === tab.id && (
                <motion.div 
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" 
                />
              )}
            </button>
          ))}
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-6">
        {activeTab === 'retrospective' ? (
          <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: Related Incidents */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2">
                    <Database size={16} className="text-blue-500" />
                    Related SNOW Incidents
                  </h3>
                  <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-bold">3 TOTAL</span>
                </div>
                <div className="divide-y divide-gray-100">
                  {[
                    { id: 'INC0012345', title: 'API Gateway Timeout', status: 'Closed', priority: 'P1', date: 'Apr 3, 2026' },
                    { id: 'INC0012340', title: 'OrderAPI Latency Spike', status: 'Closed', priority: 'P2', date: 'Apr 2, 2026' },
                    { id: 'INC0012338', title: 'Payment Gateway 5xx Errors', status: 'Closed', priority: 'P1', date: 'Apr 2, 2026' },
                  ].map((inc) => (
                    <div key={inc.id} className="p-4 hover:bg-gray-50 cursor-pointer transition-colors group">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-blue-600">{inc.id}</span>
                        <span className="text-[10px] text-gray-400">{inc.date}</span>
                      </div>
                      <div className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition-colors">{inc.title}</div>
                      <div className="mt-2 flex items-center gap-3">
                        <span className="text-[10px] px-1.5 py-0.5 bg-gray-100 text-gray-600 rounded font-bold uppercase">{inc.status}</span>
                        <span className="text-[10px] px-1.5 py-0.5 bg-red-50 text-red-600 rounded font-bold uppercase">{inc.priority}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 bg-gray-50 border-t border-gray-100 text-center">
                  <button className="text-xs text-blue-600 font-bold hover:underline">View all in ServiceNow ↗</button>
                </div>
              </div>

              <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4 space-y-3">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Technical Context</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Primary Entity</span>
                    <span className="font-mono text-blue-600">OrderAPI-Production</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Account ID</span>
                    <span className="font-mono">10581561</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Region</span>
                    <span className="font-mono">us-east-1</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Retrospective Preview */}
            <div className="lg:col-span-8">
              <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-200 flex items-center justify-between bg-gray-50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-600 rounded flex items-center justify-center text-white">
                      <Cpu size={20} />
                    </div>
                    <div>
                      <h2 className="font-bold text-gray-900">AI-Generated Retrospective</h2>
                      <div className="text-xs text-gray-500">Quality Score: <span className="text-green-600 font-bold">95%</span></div>
                    </div>
                  </div>
                  <button 
                    onClick={() => onEditRetro(MOCK_RETRO)}
                    className="bg-white border border-gray-300 px-4 py-2 rounded text-sm font-bold flex items-center gap-2 hover:bg-gray-50"
                  >
                    <FileText size={16} />
                    Full Editor
                  </button>
                </div>
                
                <div className="p-8 space-y-10">
                  {MOCK_RETRO.sections.slice(0, 3).map(section => (
                    <div key={section.id} className="space-y-3">
                      <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                        <h3 className="font-bold text-gray-900">{section.title}</h3>
                        <div className="flex gap-1">
                          {section.sources.map(s => <SourceBadge key={s} type={s} />)}
                        </div>
                      </div>
                      <div className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                        {section.content || (section.type === 'timeline' ? "Timeline data available in full editor." : "")}
                      </div>
                    </div>
                  ))}
                  <div className="pt-4 flex justify-center">
                    <button 
                      onClick={() => onEditRetro(MOCK_RETRO)}
                      className="text-blue-600 font-bold text-sm hover:underline"
                    >
                      View all 7 sections in Full Editor →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-64 text-gray-400">
            <Activity size={48} className="mb-4 opacity-20" />
            <p>Standard {activeTab} content for Issue #{issue.id}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState('issues');
  const [selectedIssue, setSelectedIssue] = useState<any>(null);
  const [showSlack, setShowSlack] = useState(false);
  const [editingRetro, setEditingRetro] = useState<Retrospective | null>(null);

  // Simulate SNOW incident closure after 3 seconds
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setShowSlack(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex h-screen bg-[#f0f2f4] overflow-hidden font-sans">
      <Sidebar activeTab={activeTab} setActiveTab={(t) => {
        setActiveTab(t);
        setSelectedIssue(null);
        setEditingRetro(null);
      }} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar />
        
        {editingRetro ? (
          <EditorView 
            retro={editingRetro} 
            onBack={() => setEditingRetro(null)} 
          />
        ) : activeTab === 'issues' && selectedIssue ? (
          <IssueDetailView 
            issue={selectedIssue} 
            onBack={() => setSelectedIssue(null)}
            onEditRetro={setEditingRetro}
          />
        ) : activeTab === 'issues' ? (
          <IssuesLanding onSelectIssue={setSelectedIssue} />
        ) : activeTab === 'retrospectives' ? (
          <RetrospectivesLanding onEdit={(r) => setEditingRetro(r)} />
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400">
            <div className="text-center">
              <Activity size={64} className="mx-auto mb-4 opacity-10" />
              <h2 className="text-xl font-bold opacity-50 uppercase tracking-widest">{activeTab}</h2>
            </div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {showSlack && !editingRetro && !selectedIssue && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
          >
            <SlackNotification onEdit={() => {
              setEditingRetro(MOCK_RETRO);
              setShowSlack(false);
            }} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
