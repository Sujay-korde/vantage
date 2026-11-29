import React, { useState, useMemo } from 'react';
import {
  Rocket,
  Plus,
  Calendar,
  Sparkles,
  ExternalLink,
  Trash2,
  Search,
  CheckCircle2,
  Users,
  FileText,
  AlertTriangle,
  ChevronRight,
  ChevronDown,
  ShieldCheck,
  X,
  Trophy,
  Code2,
  GraduationCap,
  Wrench,
  Clock,
  FileEdit
} from 'lucide-react';
import type { OpportunityItem, OpportunityType, OpportunityPlatform, OpportunityStage } from '../types';

interface LaunchpadViewProps {
  opportunities: OpportunityItem[];
  addOpportunity: (opp: Omit<OpportunityItem, 'id' | 'createdAt'>) => void;
  updateOpportunity: (id: string, updates: Partial<OpportunityItem>) => void;
  deleteOpportunity: (id: string) => void;
  cycleOpportunityStage: (id: string) => void;
  smartParseSnippet: (text: string) => Partial<OpportunityItem>;
}

const STAGES: { key: OpportunityStage; label: string }[] = [
  { key: 'registered', label: 'Registered' },
  { key: 'round_1', label: 'Round 1 / PPT' },
  { key: 'shortlisted', label: 'Shortlisted' },
  { key: 'finale', label: 'Finale / Hack Day' },
  { key: 'completed', label: 'Completed' }
];

const getQuickDate = (daysAhead: number): string => {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  return d.toISOString().split('T')[0];
};

const getEndOfMonth = (): string => {
  const d = new Date();
  const lastDay = new Date(d.getFullYear(), d.getMonth() + 1, 0);
  return lastDay.toISOString().split('T')[0];
};

export const LaunchpadView: React.FC<LaunchpadViewProps> = ({
  opportunities,
  addOpportunity,
  updateOpportunity,
  deleteOpportunity,
  cycleOpportunityStage,
  smartParseSnippet
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<OpportunityType | 'all'>('all');
  const [selectedStage, setSelectedStage] = useState<OpportunityStage | 'all'>('all');
  const [showCompleted, setShowCompleted] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isSmartPasteOpen, setIsSmartPasteOpen] = useState(false);
  const [smartPasteText, setSmartPasteText] = useState('');

  // Form State for Add Modal
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState<OpportunityType>('hackathon');
  const [formPlatform, setFormPlatform] = useState<OpportunityPlatform>('unstop');
  const [formStage, setFormStage] = useState<OpportunityStage>('registered');
  const [formStageLabel, setFormStageLabel] = useState('');
  const [formDeadlineDate, setFormDeadlineDate] = useState(() => getQuickDate(5));
  const [formDeadlineTime, setFormDeadlineTime] = useState('23:59');
  const [formDeadlineLabel, setFormDeadlineLabel] = useState('');
  const [formEventDate, setFormEventDate] = useState('');
  const [formEventStartTime, setFormEventStartTime] = useState('');
  const [formEventEndTime, setFormEventEndTime] = useState('');
  const [formEventTimingLabel, setFormEventTimingLabel] = useState('');
  const [formTeamName, setFormTeamName] = useState('');
  const [formSubmissionUrl, setFormSubmissionUrl] = useState('');
  const [formPortalUrl, setFormPortalUrl] = useState('');
  const [formNotes, setFormNotes] = useState('');
  const [formPriority, setFormPriority] = useState<'high' | 'normal' | 'low'>('high');

  // Form State for Edit Modal
  const [editingOpp, setEditingOpp] = useState<OpportunityItem | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editCategory, setEditCategory] = useState<OpportunityType>('hackathon');
  const [editPlatform, setEditPlatform] = useState<OpportunityPlatform>('unstop');
  const [editStage, setEditStage] = useState<OpportunityStage>('registered');
  const [editStageLabel, setEditStageLabel] = useState('');
  const [editDeadlineDate, setEditDeadlineDate] = useState('');
  const [editDeadlineTime, setEditDeadlineTime] = useState('');
  const [editDeadlineLabel, setEditDeadlineLabel] = useState('');
  const [editEventDate, setEditEventDate] = useState('');
  const [editEventStartTime, setEditEventStartTime] = useState('');
  const [editEventEndTime, setEditEventEndTime] = useState('');
  const [editEventTimingLabel, setEditEventTimingLabel] = useState('');
  const [editTeamName, setEditTeamName] = useState('');
  const [editSubmissionUrl, setEditSubmissionUrl] = useState('');
  const [editPortalUrl, setEditPortalUrl] = useState('');
  const [editNotes, setEditNotes] = useState('');
  const [editPriority, setEditPriority] = useState<'high' | 'normal' | 'low'>('high');

  const todayStr = useMemo(() => new Date().toISOString().split('T')[0], []);

  // Compute days left for any ISO date
  const getDaysLeft = (dateStr: string) => {
    const target = new Date(dateStr).getTime();
    const today = new Date(todayStr).getTime();
    return Math.round((target - today) / 86400000);
  };

  // Metrics computation
  const metrics = useMemo(() => {
    const total = opportunities.length;
    const active = opportunities.filter(o => o.stage !== 'completed').length;
    const urgent = opportunities.filter(o => {
      if (o.stage === 'completed') return false;
      const days = getDaysLeft(o.deadlineDate);
      return days >= 0 && days <= 7;
    }).length;
    const hackathons = opportunities.filter(o => o.category === 'hackathon').length;
    const competitions = opportunities.filter(o => o.category === 'competition').length;
    const academics = opportunities.filter(o => o.category === 'academic').length;
    const workshops = opportunities.filter(o => o.category === 'workshop').length;
    return { total, active, urgent, hackathons, competitions, academics, workshops };
  }, [opportunities, todayStr]);

  // Filtered list
  const filteredOpportunities = useMemo(() => {
    return opportunities
      .filter(opp => {
        if (selectedCategory !== 'all' && opp.category !== selectedCategory) return false;
        if (selectedStage !== 'all' && opp.stage !== selectedStage) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = opp.title.toLowerCase().includes(q);
          const matchPlatform = opp.platform.toLowerCase().includes(q);
          const matchTeam = (opp.teamName || '').toLowerCase().includes(q);
          const matchNotes = (opp.notes || '').toLowerCase().includes(q);
          return matchTitle || matchPlatform || matchTeam || matchNotes;
        }
        return true;
      })
      .sort((a, b) => {
        if (a.stage === 'completed' && b.stage !== 'completed') return 1;
        if (a.stage !== 'completed' && b.stage === 'completed') return -1;
        return a.deadlineDate.localeCompare(b.deadlineDate);
      });
  }, [opportunities, selectedCategory, selectedStage, searchQuery]);

  // Group opportunities into Due This Month, Upcoming & Beyond, Overdue, and Completed
  const { dueThisMonth, upcomingLater, overdue, completedList } = useMemo(() => {
    const now = new Date();
    const currentYearMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

    const dueMonth: OpportunityItem[] = [];
    const later: OpportunityItem[] = [];
    const past: OpportunityItem[] = [];
    const done: OpportunityItem[] = [];

    filteredOpportunities.forEach(opp => {
      if (opp.stage === 'completed') {
        done.push(opp);
        return;
      }
      const days = getDaysLeft(opp.deadlineDate);
      if (days < 0) {
        past.push(opp);
      } else if (opp.deadlineDate.startsWith(currentYearMonth) || days <= 30) {
        dueMonth.push(opp);
      } else {
        later.push(opp);
      }
    });

    return { dueThisMonth: dueMonth, upcomingLater: later, overdue: past, completedList: done };
  }, [filteredOpportunities, todayStr]);

  const handleCreateOpportunity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) return;

    addOpportunity({
      title: formTitle.trim(),
      category: formCategory,
      platform: formPlatform,
      stage: formStage,
      stageLabel: formStageLabel.trim() || undefined,
      deadlineDate: formDeadlineDate,
      deadlineTime: formDeadlineTime.trim() || undefined,
      deadlineLabel: formDeadlineLabel.trim() || undefined,
      eventDate: formEventDate || undefined,
      eventStartTime: formEventStartTime || undefined,
      eventEndTime: formEventEndTime || undefined,
      eventTimingLabel: formEventTimingLabel.trim() || (formEventStartTime ? `${formEventStartTime}${formEventEndTime ? ` – ${formEventEndTime}` : ''}` : undefined),
      teamName: formTeamName.trim() || undefined,
      submissionUrl: formSubmissionUrl.trim() || undefined,
      portalUrl: formPortalUrl.trim() || undefined,
      notes: formNotes.trim() || undefined,
      priority: formPriority
    });

    // Reset and close
    setFormTitle('');
    setFormNotes('');
    setFormSubmissionUrl('');
    setFormPortalUrl('');
    setFormTeamName('');
    setFormDeadlineTime('23:59');
    setFormEventDate('');
    setFormEventStartTime('');
    setFormEventEndTime('');
    setFormEventTimingLabel('');
    setIsAddModalOpen(false);
  };

  const openEditModal = (opp: OpportunityItem) => {
    setEditingOpp(opp);
    setEditTitle(opp.title || '');
    setEditCategory(opp.category || 'hackathon');
    setEditPlatform(opp.platform || 'unstop');
    setEditStage(opp.stage || 'registered');
    setEditStageLabel(opp.stageLabel || '');
    setEditDeadlineDate(opp.deadlineDate || '');
    setEditDeadlineTime(opp.deadlineTime || '23:59');
    setEditDeadlineLabel(opp.deadlineLabel || '');
    setEditEventDate(opp.eventDate || '');
    setEditEventStartTime(opp.eventStartTime || '');
    setEditEventEndTime(opp.eventEndTime || '');
    setEditEventTimingLabel(opp.eventTimingLabel || '');
    setEditTeamName(opp.teamName || '');
    setEditSubmissionUrl(opp.submissionUrl || '');
    setEditPortalUrl(opp.portalUrl || '');
    setEditNotes(opp.notes || '');
    setEditPriority(opp.priority || 'high');
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingOpp || !editTitle.trim()) return;

    updateOpportunity(editingOpp.id, {
      title: editTitle.trim(),
      category: editCategory,
      platform: editPlatform,
      stage: editStage,
      stageLabel: editStageLabel.trim() || undefined,
      deadlineDate: editDeadlineDate,
      deadlineTime: editDeadlineTime.trim() || undefined,
      deadlineLabel: editDeadlineLabel.trim() || undefined,
      eventDate: editEventDate || undefined,
      eventStartTime: editEventStartTime || undefined,
      eventEndTime: editEventEndTime || undefined,
      eventTimingLabel: editEventTimingLabel.trim() || (editEventStartTime ? `${editEventStartTime}${editEventEndTime ? ` – ${editEventEndTime}` : ''}` : undefined),
      teamName: editTeamName.trim() || undefined,
      submissionUrl: editSubmissionUrl.trim() || undefined,
      portalUrl: editPortalUrl.trim() || undefined,
      notes: editNotes.trim() || undefined,
      priority: editPriority
    });

    setEditingOpp(null);
  };

  const handleApplySmartPaste = () => {
    if (!smartPasteText.trim()) return;
    const parsed = smartParseSnippet(smartPasteText);

    if (parsed.title) setFormTitle(parsed.title);
    if (parsed.platform) setFormPlatform(parsed.platform);
    if (parsed.category) setFormCategory(parsed.category);
    if (parsed.deadlineDate) setFormDeadlineDate(parsed.deadlineDate);
    if (parsed.deadlineTime) setFormDeadlineTime(parsed.deadlineTime);
    if (parsed.eventTimingLabel) setFormEventTimingLabel(parsed.eventTimingLabel);
    if (parsed.priority) setFormPriority(parsed.priority);
    setFormNotes(`Extracted from snippet:\n${smartPasteText.slice(0, 200)}...`);

    setIsSmartPasteOpen(false);
    setIsAddModalOpen(true);
    setSmartPasteText('');
  };

  const getCategoryIcon = (category: OpportunityType) => {
    switch (category) {
      case 'hackathon':
        return <Trophy className="h-3.5 w-3.5 text-orange-400" />;
      case 'competition':
        return <Code2 className="h-3.5 w-3.5 text-sky-400" />;
      case 'academic':
        return <GraduationCap className="h-3.5 w-3.5 text-amber-400" />;
      case 'workshop':
        return <Wrench className="h-3.5 w-3.5 text-indigo-400" />;
      default:
        return <Rocket className="h-3.5 w-3.5 text-emerald-400" />;
    }
  };

  const getPlatformBadge = (platform: OpportunityPlatform) => {
    const formatted = platform === 'google_form' ? 'Google Form' :
      platform === 'hackerearth' ? 'HackerEarth' :
        platform.charAt(0).toUpperCase() + platform.slice(1);

    return (
      <span className="rounded-md border border-white/[0.08] bg-[#1a1a20] px-2 py-0.5 text-[10px] font-mono text-zinc-300">
        {formatted}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="card-chai p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-400">
            <Rocket className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-semibold tracking-wide uppercase text-orange-400">
                Launchpad // Opportunity & Schedule Command
              </span>
              <span className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 text-[10px] font-mono text-emerald-300 flex items-center gap-1">
                <ShieldCheck className="h-3 w-3" />
                <span>Custom Deadlines & Timings • 100% Local</span>
              </span>
            </div>
            <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
              Track custom deadlines, workshop hours, contest slots, and lab exams. Pick and manage dates freely with zero hardcoded locks.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 self-end sm:self-center">
          <button
            onClick={() => setIsSmartPasteOpen(true)}
            className="flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#18181c] hover:bg-[#202026] text-zinc-300 hover:text-white px-3 py-2 text-xs font-medium transition-all"
            title="Paste confirmation snippet from WhatsApp or email"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            <span>Smart Paste</span>
          </button>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white px-3.5 py-2 text-xs font-semibold shadow-xs transition-all"
          >
            <Plus className="h-4 w-4" />
            <span>New Opportunity</span>
          </button>
        </div>
      </div>

      {/* Metric Dials Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="card-chai p-4">
          <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">Active Pipeline</span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono text-white">{metrics.active}</span>
            <span className="text-xs text-zinc-400">/ {metrics.total} Registered</span>
          </div>
        </div>

        <div className="card-chai p-4">
          <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">Due This Week</span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className={`text-2xl font-bold font-mono ${metrics.urgent > 0 ? 'text-rose-400' : 'text-emerald-400'}`}>
              {metrics.urgent}
            </span>
            <span className="text-xs text-zinc-400">Critical Deadlines</span>
          </div>
        </div>

        <div className="card-chai p-4">
          <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">Workshops & Events</span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono text-indigo-400">{metrics.workshops}</span>
            <span className="text-xs text-zinc-400">Active Sessions</span>
          </div>
        </div>

        <div className="card-chai p-4">
          <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">College & Vivas</span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono text-amber-400">{metrics.academics}</span>
            <span className="text-xs text-zinc-400">Lab Milestones</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="card-chai p-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3.5">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { key: 'all', label: 'All Opportunities' },
              { key: 'workshop', label: 'Workshops & Events' },
              { key: 'competition', label: 'Contests / Kaggle' },
              { key: 'hackathon', label: 'Hackathons' },
              { key: 'academic', label: 'College Vivas & Labs' }
            ] as const
          ).map(tab => (
            <button
              key={tab.key}
              onClick={() => setSelectedCategory(tab.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${selectedCategory === tab.key
                ? 'bg-orange-500 text-white font-semibold shadow-xs'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04]'
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Stage Filter & Search Input */}
        <div className="flex items-center gap-2.5 w-full md:w-auto">
          <select
            value={selectedStage}
            onChange={e => setSelectedStage(e.target.value as OpportunityStage | 'all')}
            className="rounded-lg border border-white/[0.08] bg-[#141417] px-3 py-1.5 text-xs text-zinc-300 focus:outline-hidden font-mono"
          >
            <option value="all">All Stages</option>
            {STAGES.map(s => (
              <option key={s.key} value={s.key}>{s.label}</option>
            ))}
          </select>

          <div className="relative flex-1 md:w-60">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search title, platform, team..."
              className="w-full rounded-lg border border-white/[0.08] bg-[#141417] pl-8 pr-3 py-1.5 text-xs text-zinc-200 placeholder-zinc-500 focus:border-orange-500/40 focus:outline-hidden transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Opportunity Cards Grid with Priority Month Sections */}
      {(() => {
        const renderCard = (opp: OpportunityItem) => {
          const daysLeft = getDaysLeft(opp.deadlineDate);
          const isOverdue = daysLeft < 0;
          const isUrgent = daysLeft >= 0 && daysLeft <= 3;
          const isSoon = daysLeft > 3 && daysLeft <= 7;
          const isCompleted = opp.stage === 'completed';

          return (
            <div
              key={opp.id}
              className={`card-chai p-5 rounded-2xl flex flex-col justify-between transition-all duration-200 hover:border-white/[0.18] hover:shadow-xl hover:translate-y-[-2px] group relative ${
                isCompleted ? 'opacity-65' : ''
              }`}
            >
              <div>
                {/* Card Top: Platform + Category on Left, Countdown on Right */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="flex items-center gap-1 text-[11px] font-mono text-zinc-300">
                      {getCategoryIcon(opp.category)}
                    </span>
                    {getPlatformBadge(opp.platform)}
                    {opp.teamName && (
                      <span className="flex items-center gap-1 rounded-md border border-white/[0.06] bg-white/[0.02] px-1.5 py-0.5 text-[10px] font-mono text-zinc-400 truncate max-w-[110px]">
                        <Users className="h-2.5 w-2.5 text-zinc-500" />
                        <span className="truncate">{opp.teamName}</span>
                      </span>
                    )}
                  </div>

                  {/* Countdown Urgency Badge */}
                  <div className="shrink-0">
                    {isCompleted ? (
                      <span className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 text-[10px] font-mono text-emerald-300 font-medium">
                        ✓ Completed
                      </span>
                    ) : isOverdue ? (
                      <span className="rounded-full bg-zinc-800 border border-zinc-700 px-2 py-0.5 text-[10px] font-mono text-zinc-400">
                        Closed
                      </span>
                    ) : isUrgent ? (
                      <span className="rounded-full bg-rose-500/15 border border-rose-500/30 px-2.5 py-0.5 text-[10px] font-mono text-rose-300 font-bold animate-pulse flex items-center gap-1">
                        <AlertTriangle className="h-2.5 w-2.5" />
                        <span>{daysLeft === 0 ? 'Due Today!' : `In ${daysLeft}d!`}</span>
                      </span>
                    ) : isSoon ? (
                      <span className="rounded-full bg-amber-500/15 border border-amber-500/30 px-2.5 py-0.5 text-[10px] font-mono text-amber-300 font-medium">
                        In {daysLeft} Days
                      </span>
                    ) : (
                      <span className="rounded-full bg-white/[0.04] border border-white/[0.08] px-2 py-0.5 text-[10px] font-mono text-zinc-300">
                        In {daysLeft} Days
                      </span>
                    )}
                  </div>
                </div>

                {/* Title */}
                <h3 className={`mt-3 text-base font-bold tracking-tight leading-snug group-hover:text-orange-300 transition-colors ${
                  isCompleted ? 'line-through text-zinc-400' : 'text-white'
                }`}>
                  {opp.title}
                </h3>

                {/* Active Round & Deadline */}
                <div className="mt-3 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase text-zinc-500">Round:</span>
                    <div className="flex items-center gap-1.5 rounded-md bg-orange-500/10 border border-orange-500/25 px-2 py-0.5 text-xs font-medium text-orange-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-orange-400 shrink-0" />
                      <select
                        value={opp.stage}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) => {
                          e.stopPropagation();
                          updateOpportunity(opp.id, { stage: e.target.value as OpportunityStage });
                        }}
                        className="bg-transparent font-medium text-orange-200 focus:outline-hidden cursor-pointer text-xs pr-1"
                        title="Click to update round/stage"
                      >
                        {STAGES.map(s => (
                          <option key={s.key} value={s.key} className="bg-[#18181c] text-zinc-200">
                            {opp.stage === s.key && opp.stageLabel ? opp.stageLabel : s.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Target Deadline with Time */}
                  <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-400 flex-wrap">
                    <Calendar className="h-3.5 w-3.5 text-zinc-500 shrink-0" />
                    <span>Target: {opp.deadlineDate}</span>
                    {opp.deadlineTime && (
                      <span className="text-orange-400/90 font-medium bg-orange-500/10 px-1.5 py-0.2 rounded border border-orange-500/20">
                        @{opp.deadlineTime}
                      </span>
                    )}
                    {opp.deadlineLabel && (
                      <span className="text-zinc-500 text-[11px] truncate">• {opp.deadlineLabel}</span>
                    )}
                  </div>

                  {/* Event Timing Banner (Especially for workshops, contests, exams) */}
                  {(opp.eventDate || opp.eventStartTime || opp.eventTimingLabel) && (
                    <div className="flex items-center gap-1.5 text-xs font-mono text-amber-300/95 bg-amber-500/10 border border-amber-500/25 px-2 py-1 rounded-md flex-wrap mt-1">
                      <Clock className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                      <span className="font-semibold text-amber-400">Session:</span>
                      <span>
                        {opp.eventDate ? `${opp.eventDate}` : ''}
                        {opp.eventTimingLabel 
                          ? ` • ${opp.eventTimingLabel}`
                          : opp.eventStartTime 
                          ? ` • ${opp.eventStartTime}${opp.eventEndTime ? ` – ${opp.eventEndTime}` : ''}`
                          : ''}
                      </span>
                    </div>
                  )}

                  {opp.notes && (
                    <p className="text-xs text-zinc-400 line-clamp-2 mt-1 leading-relaxed">
                      {opp.notes}
                    </p>
                  )}
                </div>
              </div>

              {/* Card Footer: Portal Link, Deck, Edit, Next, Delete */}
              <div className="mt-4 pt-3.5 border-t border-white/[0.06] flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  {opp.portalUrl ? (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(opp.portalUrl, '_blank', 'noopener,noreferrer');
                      }}
                      className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-[#202028] hover:bg-orange-500 text-zinc-200 hover:text-white transition-all border border-white/[0.08] shadow-xs"
                      title="Open registration/submission portal"
                    >
                      <ExternalLink className="h-3 w-3" />
                      <span>Portal</span>
                    </button>
                  ) : (
                    <span className="text-[10px] font-mono text-zinc-600">Local Only</span>
                  )}

                  {opp.submissionUrl && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(opp.submissionUrl, '_blank', 'noopener,noreferrer');
                      }}
                      className="flex items-center gap-1 text-xs px-2 py-1.5 rounded-lg text-zinc-400 hover:text-zinc-200 transition-colors"
                      title="Open deck or repo"
                    >
                      <FileText className="h-3 w-3" />
                      <span>Deck</span>
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {/* EDIT BUTTON */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openEditModal(opp);
                    }}
                    className="flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-orange-500/20 text-zinc-300 hover:text-orange-300 transition-all border border-white/[0.06] hover:border-orange-500/30"
                    title="Edit event date, deadline & timings"
                  >
                    <FileEdit className="h-3.5 w-3.5" />
                    <span>Edit</span>
                  </button>

                  {/* ADVANCE STAGE BUTTON */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      cycleOpportunityStage(opp.id);
                    }}
                    className="flex items-center gap-1 text-xs font-medium px-2 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 hover:text-white transition-all border border-white/[0.06]"
                    title="Advance to next round"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-3 w-3" />
                  </button>

                  {/* DELETE BUTTON */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteOpportunity(opp.id);
                    }}
                    className="p-1.5 text-zinc-600 hover:text-rose-400 transition-colors rounded-md"
                    title="Delete opportunity"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        };

        return (
          <div className="space-y-8">
            {/* Priority Section: Due This Month */}
            {dueThisMonth.length > 0 && (
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.06] mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="h-2.5 w-2.5 rounded-full bg-rose-500 animate-pulse" />
                    <h3 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
                      <span>Due This Month</span>
                      <span className="rounded-full bg-rose-500/10 border border-rose-500/20 px-2 py-0.5 text-[10px] font-mono text-rose-300">
                        Priority ({dueThisMonth.length})
                      </span>
                    </h3>
                  </div>
                  <span className="text-xs text-zinc-500 font-mono">Immediate Deadlines</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {dueThisMonth.map(renderCard)}
                </div>
              </div>
            )}

            {/* Section 2: Upcoming Pipeline */}
            {upcomingLater.length > 0 && (
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.06] mb-4">
                  <div className="flex items-center gap-2.5">
                    <Calendar className="h-4 w-4 text-orange-400" />
                    <h3 className="text-sm font-bold tracking-tight text-white flex items-center gap-2">
                      <span>Upcoming & Beyond</span>
                      <span className="rounded-full bg-white/[0.06] border border-white/[0.08] px-2 py-0.5 text-[10px] font-mono text-zinc-400">
                        {upcomingLater.length}
                      </span>
                    </h3>
                  </div>
                  <span className="text-xs text-zinc-500 font-mono">Future Rounds & Events</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {upcomingLater.map(renderCard)}
                </div>
              </div>
            )}

            {/* Section 3: Past Due / Closed */}
            {overdue.length > 0 && (
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.06] mb-4">
                  <div className="flex items-center gap-2.5">
                    <AlertTriangle className="h-4 w-4 text-zinc-500" />
                    <h3 className="text-sm font-bold tracking-tight text-zinc-400 flex items-center gap-2">
                      <span>Past Due / Closed</span>
                      <span className="rounded-full bg-zinc-800 border border-zinc-700 px-2 py-0.5 text-[10px] font-mono text-zinc-400">
                        {overdue.length}
                      </span>
                    </h3>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {overdue.map(renderCard)}
                </div>
              </div>
            )}

            {/* Section 4: Completed & Archived */}
            {completedList.length > 0 && (
              <div className="pt-2">
                <button
                  onClick={() => setShowCompleted(!showCompleted)}
                  className="flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-zinc-200 transition-colors pb-3 border-b border-white/[0.06] w-full"
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span>Completed & Archived ({completedList.length})</span>
                  <ChevronDown className={`h-4 w-4 transition-transform ml-auto ${showCompleted ? 'rotate-180' : ''}`} />
                </button>
                {showCompleted && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-4">
                    {completedList.map(renderCard)}
                  </div>
                )}
              </div>
            )}

            {filteredOpportunities.length === 0 && (
              <div className="card-chai p-12 text-center">
                <Rocket className="h-8 w-8 text-zinc-600 mx-auto mb-3" />
                <h4 className="text-sm font-semibold text-zinc-300">No applications match your filter</h4>
                <p className="text-xs text-zinc-500 mt-1 max-w-sm mx-auto">
                  Add your upcoming workshops, hackathons, Kaggle contests, or college exam dates using the button above.
                </p>
              </div>
            )}
          </div>
        );
      })()}

      {/* Modal 1: New Opportunity Form */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
          <div className="card-chai w-full max-w-xl p-6 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2.5 mb-5 pb-3.5 border-b border-white/[0.06]">
              <Rocket className="h-5 w-5 text-orange-400" />
              <div>
                <h3 className="text-sm font-bold text-white">Add Opportunity or Workshop</h3>
                <p className="text-xs text-zinc-500">Pick deadlines, session hours, platforms, and teams locally.</p>
              </div>
            </div>

            <form onSubmit={handleCreateOpportunity} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Event / Opportunity Title *
                </label>
                <input
                  type="text"
                  required
                  value={formTitle}
                  onChange={e => setFormTitle(e.target.value)}
                  placeholder="e.g. AWS GenAI Workshop / Smart India Hackathon / Codeforces Contest"
                  className="w-full rounded-lg border border-white/[0.08] bg-[#141417] px-3.5 py-2 text-xs text-white placeholder-zinc-500 focus:border-orange-500/40 focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Category
                  </label>
                  <select
                    value={formCategory}
                    onChange={e => setFormCategory(e.target.value as OpportunityType)}
                    className="w-full rounded-lg border border-white/[0.08] bg-[#141417] px-3 py-2 text-xs text-zinc-200 focus:outline-hidden font-mono"
                  >
                    <option value="workshop">Workshop / Conference</option>
                    <option value="competition">Contest / Competition</option>
                    <option value="hackathon">Hackathon</option>
                    <option value="academic">College Lab / Viva</option>
                    <option value="internship">Internship / OA</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Platform / Organization
                  </label>
                  <select
                    value={formPlatform}
                    onChange={e => setFormPlatform(e.target.value as OpportunityPlatform)}
                    className="w-full rounded-lg border border-white/[0.08] bg-[#141417] px-3 py-2 text-xs text-zinc-200 focus:outline-hidden font-mono"
                  >
                    <option value="google_form">Google Form / Workshop Link</option>
                    <option value="unstop">Unstop</option>
                    <option value="devfolio">Devfolio</option>
                    <option value="kaggle">Kaggle</option>
                    <option value="college">VIT Pune / College</option>
                    <option value="hackerearth">HackerEarth</option>
                    <option value="other">Other / Direct Portal</option>
                  </select>
                </div>
              </div>

              {/* Deadline Date & Time with Quick Picker */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-medium text-zinc-300">
                    Registration / Critical Deadline *
                  </label>
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] text-zinc-500 font-mono">Quick Pick:</span>
                    {[
                      { label: 'Today', days: 0 },
                      { label: 'Tomorrow', days: 1 },
                      { label: '+3d', days: 3 },
                      { label: '+1w', days: 7 },
                      { label: 'Month End', days: -1 }
                    ].map(p => (
                      <button
                        key={p.label}
                        type="button"
                        onClick={() => setFormDeadlineDate(p.days === -1 ? getEndOfMonth() : getQuickDate(p.days))}
                        className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-white/[0.04] hover:bg-orange-500/20 text-zinc-400 hover:text-orange-300 border border-white/[0.06] transition-colors"
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div className="sm:col-span-1">
                    <input
                      type="date"
                      required
                      value={formDeadlineDate}
                      onChange={e => setFormDeadlineDate(e.target.value)}
                      className="w-full rounded-lg border border-white/[0.08] bg-[#141417] px-3 py-2 text-xs text-zinc-200 focus:outline-hidden font-mono"
                    />
                  </div>
                  <div>
                    <input
                      type="time"
                      value={formDeadlineTime}
                      onChange={e => setFormDeadlineTime(e.target.value)}
                      className="w-full rounded-lg border border-white/[0.08] bg-[#141417] px-3 py-2 text-xs text-zinc-200 focus:outline-hidden font-mono"
                      title="Deadline Time"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      value={formDeadlineLabel}
                      onChange={e => setFormDeadlineLabel(e.target.value)}
                      placeholder="Label e.g. Reg Closes"
                      className="w-full rounded-lg border border-white/[0.08] bg-[#141417] px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-hidden"
                    />
                  </div>
                </div>
              </div>

              {/* Event / Session Timings (Crucial for Workshops, Contests & Vivas) */}
              <div className="rounded-xl border border-white/[0.08] bg-[#101013] p-3.5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-amber-400" />
                    <div>
                      <h4 className="text-xs font-semibold text-white">Event / Session Timings</h4>
                      <p className="text-[11px] text-zinc-500">Workshop hours, contest slots, or exam timing</p>
                    </div>
                  </div>

                  {/* Timing Presets */}
                  <div className="hidden sm:flex items-center gap-1">
                    {[
                      { label: 'Morning (10-1)', start: '10:00', end: '13:00', text: '10:00 AM – 01:00 PM' },
                      { label: 'Afternoon (2-5)', start: '14:00', end: '17:00', text: '02:00 PM – 05:00 PM' },
                      { label: 'Contest (8-10)', start: '20:00', end: '22:15', text: '08:00 PM – 10:15 PM' },
                      { label: 'Full Day (9-5)', start: '09:00', end: '17:00', text: '09:00 AM – 05:00 PM' }
                    ].map(t => (
                      <button
                        key={t.label}
                        type="button"
                        onClick={() => {
                          setFormEventStartTime(t.start);
                          setFormEventEndTime(t.end);
                          setFormEventTimingLabel(t.text);
                        }}
                        className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-white/[0.04] hover:bg-amber-500/20 text-zinc-400 hover:text-amber-300 border border-white/[0.06] transition-colors"
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-medium text-zinc-400 mb-1">
                      Event / Session Date
                    </label>
                    <input
                      type="date"
                      value={formEventDate}
                      onChange={e => setFormEventDate(e.target.value)}
                      className="w-full rounded-lg border border-white/[0.08] bg-[#141417] px-3 py-1.5 text-xs text-zinc-200 focus:outline-hidden font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-zinc-400 mb-1">
                      Start Time
                    </label>
                    <input
                      type="time"
                      value={formEventStartTime}
                      onChange={e => {
                        setFormEventStartTime(e.target.value);
                        if (!formEventTimingLabel) setFormEventTimingLabel(e.target.value);
                      }}
                      className="w-full rounded-lg border border-white/[0.08] bg-[#141417] px-3 py-1.5 text-xs text-zinc-200 focus:outline-hidden font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-zinc-400 mb-1">
                      Timing Label / End Time
                    </label>
                    <input
                      type="text"
                      value={formEventTimingLabel}
                      onChange={e => setFormEventTimingLabel(e.target.value)}
                      placeholder="e.g. 10:00 AM – 04:00 PM"
                      className="w-full rounded-lg border border-white/[0.08] bg-[#141417] px-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-hidden font-mono"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Current Stage
                  </label>
                  <select
                    value={formStage}
                    onChange={e => setFormStage(e.target.value as OpportunityStage)}
                    className="w-full rounded-lg border border-white/[0.08] bg-[#141417] px-3 py-2 text-xs text-zinc-200 focus:outline-hidden font-mono"
                  >
                    {STAGES.map(s => (
                      <option key={s.key} value={s.key}>{s.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Stage Sub-label (Optional)
                  </label>
                  <input
                    type="text"
                    value={formStageLabel}
                    onChange={e => setFormStageLabel(e.target.value)}
                    placeholder="e.g. PPT Round / Entry Pass"
                    className="w-full rounded-lg border border-white/[0.08] bg-[#141417] px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Priority Level
                  </label>
                  <select
                    value={formPriority}
                    onChange={e => setFormPriority(e.target.value as 'high' | 'normal' | 'low')}
                    className="w-full rounded-lg border border-white/[0.08] bg-[#141417] px-3 py-2 text-xs text-zinc-200 focus:outline-hidden font-mono"
                  >
                    <option value="high">High Priority</option>
                    <option value="normal">Normal</option>
                    <option value="low">Low Priority</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Portal / Registration URL
                  </label>
                  <input
                    type="url"
                    value={formPortalUrl}
                    onChange={e => setFormPortalUrl(e.target.value)}
                    placeholder="https://forms.gle/... or unstop.com/..."
                    className="w-full rounded-lg border border-white/[0.08] bg-[#141417] px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Submission / Deck / Notes Link
                  </label>
                  <input
                    type="url"
                    value={formSubmissionUrl}
                    onChange={e => setFormSubmissionUrl(e.target.value)}
                    placeholder="https://canva.com/... or github.com/..."
                    className="w-full rounded-lg border border-white/[0.08] bg-[#141417] px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Notes, Key Timings & Deliverables
                </label>
                <textarea
                  rows={2}
                  value={formNotes}
                  onChange={e => setFormNotes(e.target.value)}
                  placeholder="e.g. Venue: Audi 2, speaker details, laptop required..."
                  className="w-full rounded-lg border border-white/[0.08] bg-[#141417] px-3.5 py-2 text-xs text-white placeholder-zinc-500 focus:outline-hidden"
                />
              </div>

              <div className="pt-3 border-t border-white/[0.06] flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-medium text-zinc-400 hover:text-white hover:bg-white/[0.04] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold shadow-xs transition-all"
                >
                  Save Opportunity
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal 2: EDIT OPPORTUNITY & MANAGE DEADLINES (Zero Hardcoding!) */}
      {editingOpp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
          <div className="card-chai w-full max-w-xl p-6 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setEditingOpp(null)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2.5 mb-5 pb-3.5 border-b border-white/[0.06]">
              <FileEdit className="h-5 w-5 text-orange-400" />
              <div>
                <h3 className="text-sm font-bold text-white">Manage & Edit Event Details</h3>
                <p className="text-xs text-zinc-500">Pick custom deadlines, change timings, or advance status.</p>
              </div>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Event / Opportunity Title *
                </label>
                <input
                  type="text"
                  required
                  value={editTitle}
                  onChange={e => setEditTitle(e.target.value)}
                  className="w-full rounded-lg border border-white/[0.08] bg-[#141417] px-3.5 py-2 text-xs text-white focus:border-orange-500/40 focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Category
                  </label>
                  <select
                    value={editCategory}
                    onChange={e => setEditCategory(e.target.value as OpportunityType)}
                    className="w-full rounded-lg border border-white/[0.08] bg-[#141417] px-3 py-2 text-xs text-zinc-200 focus:outline-hidden font-mono"
                  >
                    <option value="workshop">Workshop / Conference</option>
                    <option value="competition">Contest / Competition</option>
                    <option value="hackathon">Hackathon</option>
                    <option value="academic">College Lab / Viva</option>
                    <option value="internship">Internship / OA</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Platform / Organization
                  </label>
                  <select
                    value={editPlatform}
                    onChange={e => setEditPlatform(e.target.value as OpportunityPlatform)}
                    className="w-full rounded-lg border border-white/[0.08] bg-[#141417] px-3 py-2 text-xs text-zinc-200 focus:outline-hidden font-mono"
                  >
                    <option value="google_form">Google Form / Workshop Link</option>
                    <option value="unstop">Unstop</option>
                    <option value="devfolio">Devfolio</option>
                    <option value="kaggle">Kaggle</option>
                    <option value="college">VIT Pune / College</option>
                    <option value="hackerearth">HackerEarth</option>
                    <option value="other">Other / Direct Portal</option>
                  </select>
                </div>
              </div>

              {/* Deadline Date & Time with Quick Picker */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-medium text-zinc-300">
                    Next Critical Deadline Date & Time *
                  </label>
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] text-zinc-500 font-mono">Quick Pick:</span>
                    {[
                      { label: 'Today', days: 0 },
                      { label: 'Tomorrow', days: 1 },
                      { label: '+3d', days: 3 },
                      { label: '+1w', days: 7 },
                      { label: 'Month End', days: -1 }
                    ].map(p => (
                      <button
                        key={p.label}
                        type="button"
                        onClick={() => setEditDeadlineDate(p.days === -1 ? getEndOfMonth() : getQuickDate(p.days))}
                        className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-white/[0.04] hover:bg-orange-500/20 text-zinc-400 hover:text-orange-300 border border-white/[0.06] transition-colors"
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div>
                    <input
                      type="date"
                      required
                      value={editDeadlineDate}
                      onChange={e => setEditDeadlineDate(e.target.value)}
                      className="w-full rounded-lg border border-white/[0.08] bg-[#141417] px-3 py-2 text-xs text-zinc-200 focus:outline-hidden font-mono"
                    />
                  </div>
                  <div>
                    <input
                      type="time"
                      value={editDeadlineTime}
                      onChange={e => setEditDeadlineTime(e.target.value)}
                      className="w-full rounded-lg border border-white/[0.08] bg-[#141417] px-3 py-2 text-xs text-zinc-200 focus:outline-hidden font-mono"
                      title="Deadline Time"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      value={editDeadlineLabel}
                      onChange={e => setEditDeadlineLabel(e.target.value)}
                      placeholder="Label e.g. Reg Closes"
                      className="w-full rounded-lg border border-white/[0.08] bg-[#141417] px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-hidden"
                    />
                  </div>
                </div>
              </div>

              {/* Event / Session Timings Section */}
              <div className="rounded-xl border border-white/[0.08] bg-[#101013] p-3.5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-amber-400" />
                    <div>
                      <h4 className="text-xs font-semibold text-white">Event / Session Timings</h4>
                      <p className="text-[11px] text-zinc-500">Workshop hours, contest slots, or exam timing</p>
                    </div>
                  </div>

                  {/* Timing Presets */}
                  <div className="hidden sm:flex items-center gap-1">
                    {[
                      { label: 'Morning (10-1)', start: '10:00', end: '13:00', text: '10:00 AM – 01:00 PM' },
                      { label: 'Afternoon (2-5)', start: '14:00', end: '17:00', text: '02:00 PM – 05:00 PM' },
                      { label: 'Contest (8-10)', start: '20:00', end: '22:15', text: '08:00 PM – 10:15 PM' },
                      { label: 'Full Day (9-5)', start: '09:00', end: '17:00', text: '09:00 AM – 05:00 PM' }
                    ].map(t => (
                      <button
                        key={t.label}
                        type="button"
                        onClick={() => {
                          setEditEventStartTime(t.start);
                          setEditEventEndTime(t.end);
                          setEditEventTimingLabel(t.text);
                        }}
                        className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-white/[0.04] hover:bg-amber-500/20 text-zinc-400 hover:text-amber-300 border border-white/[0.06] transition-colors"
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-medium text-zinc-400 mb-1">
                      Event / Session Date
                    </label>
                    <input
                      type="date"
                      value={editEventDate}
                      onChange={e => setEditEventDate(e.target.value)}
                      className="w-full rounded-lg border border-white/[0.08] bg-[#141417] px-3 py-1.5 text-xs text-zinc-200 focus:outline-hidden font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-zinc-400 mb-1">
                      Start Time
                    </label>
                    <input
                      type="time"
                      value={editEventStartTime}
                      onChange={e => {
                        setEditEventStartTime(e.target.value);
                        if (!editEventTimingLabel) setEditEventTimingLabel(e.target.value);
                      }}
                      className="w-full rounded-lg border border-white/[0.08] bg-[#141417] px-3 py-1.5 text-xs text-zinc-200 focus:outline-hidden font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-zinc-400 mb-1">
                      Timing Label / End Time
                    </label>
                    <input
                      type="text"
                      value={editEventTimingLabel}
                      onChange={e => setEditEventTimingLabel(e.target.value)}
                      placeholder="e.g. 10:00 AM – 04:00 PM"
                      className="w-full rounded-lg border border-white/[0.08] bg-[#141417] px-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-hidden font-mono"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Current Stage
                  </label>
                  <select
                    value={editStage}
                    onChange={e => setEditStage(e.target.value as OpportunityStage)}
                    className="w-full rounded-lg border border-white/[0.08] bg-[#141417] px-3 py-2 text-xs text-zinc-200 focus:outline-hidden font-mono"
                  >
                    {STAGES.map(s => (
                      <option key={s.key} value={s.key}>{s.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Priority Level
                  </label>
                  <select
                    value={editPriority}
                    onChange={e => setEditPriority(e.target.value as 'high' | 'normal' | 'low')}
                    className="w-full rounded-lg border border-white/[0.08] bg-[#141417] px-3 py-2 text-xs text-zinc-200 focus:outline-hidden font-mono"
                  >
                    <option value="high">High Priority</option>
                    <option value="normal">Normal</option>
                    <option value="low">Low Priority</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Portal / Registration URL
                  </label>
                  <input
                    type="url"
                    value={editPortalUrl}
                    onChange={e => setEditPortalUrl(e.target.value)}
                    placeholder="https://forms.gle/... or unstop.com/..."
                    className="w-full rounded-lg border border-white/[0.08] bg-[#141417] px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Submission / Deck / Notes Link
                  </label>
                  <input
                    type="url"
                    value={editSubmissionUrl}
                    onChange={e => setEditSubmissionUrl(e.target.value)}
                    placeholder="https://canva.com/... or github.com/..."
                    className="w-full rounded-lg border border-white/[0.08] bg-[#141417] px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Notes, Key Timings & Deliverables
                </label>
                <textarea
                  rows={2}
                  value={editNotes}
                  onChange={e => setEditNotes(e.target.value)}
                  placeholder="e.g. Venue: Audi 2, speaker details, laptop required..."
                  className="w-full rounded-lg border border-white/[0.08] bg-[#141417] px-3.5 py-2 text-xs text-white placeholder-zinc-500 focus:outline-hidden"
                />
              </div>

              <div className="pt-3 border-t border-white/[0.06] flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setEditingOpp(null)}
                  className="px-4 py-2 rounded-lg text-xs font-medium text-zinc-400 hover:text-white hover:bg-white/[0.04] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold shadow-xs transition-all"
                >
                  Update & Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal 3: Smart Paste Snippet Parser */}
      {isSmartPasteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
          <div className="card-chai w-full max-w-lg p-6 relative">
            <button
              onClick={() => setIsSmartPasteOpen(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-white/[0.06]">
              <Sparkles className="h-5 w-5 text-amber-400" />
              <div>
                <h3 className="text-sm font-bold text-white">Smart Paste (Zero Tracking)</h3>
                <p className="text-xs text-zinc-400">
                  Paste an email confirmation, WhatsApp announcement, or event text snippet.
                </p>
              </div>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed mb-3">
              Your browser will automatically detect the title, platform (Devfolio, Unstop, Kaggle, College), and deadline dates with local regex. Zero data ever touches any external server.
            </p>

            <textarea
              rows={5}
              value={smartPasteText}
              onChange={e => setSmartPasteText(e.target.value)}
              placeholder="Paste here... e.g.:&#10;'Congratulations! You are registered for HackVIT 2026 on Devfolio. Please submit your 5-slide idea deck by 2026-12-05 11:59 PM.'"
              className="w-full rounded-lg border border-white/[0.08] bg-[#141417] p-3 text-xs text-white placeholder-zinc-500 focus:border-orange-500/40 focus:outline-hidden font-mono"
            />

            <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setIsSmartPasteOpen(false)}
                className="px-4 py-2 rounded-lg text-xs font-medium text-zinc-400 hover:text-white hover:bg-white/[0.04] transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleApplySmartPaste}
                disabled={!smartPasteText.trim()}
                className="px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 disabled:opacity-40 text-white text-xs font-semibold shadow-xs transition-all flex items-center gap-1.5"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Parse & Review</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
