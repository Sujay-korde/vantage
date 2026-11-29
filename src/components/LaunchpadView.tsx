import React, { useState, useMemo } from 'react';
import {
  Plus,
  Calendar,
  Sparkles,
  ExternalLink,
  Trash2,
  Search,
  CheckCircle2,
  FileText,
  ChevronRight,
  ChevronDown,
  X,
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

  // Group opportunities into Active, Upcoming, Overdue, and Completed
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

  return (
    <div className="space-y-6">
      {/* Clean, Elegant Header */}
      <div className="card-chai p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-white/[0.06] border border-white/[0.08] px-2.5 py-0.5 text-[11px] font-mono text-zinc-400">
              Schedule & Events
            </span>
            <span className="text-xs text-zinc-500">
              {opportunities.filter(o => o.stage !== 'completed').length} active
            </span>
          </div>
          <h2 className="text-xl font-bold tracking-tight text-white mt-2">
            Launchpad
          </h2>
          <p className="text-xs text-zinc-400 mt-1 max-w-lg leading-relaxed">
            Manage upcoming hackathons, contests, workshops, and college exams.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-stretch sm:self-auto justify-end">
          <button
            onClick={() => setIsSmartPasteOpen(true)}
            className="flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#18181c] hover:bg-[#202026] text-zinc-300 hover:text-white px-3.5 py-2 text-xs font-medium transition-all"
          >
            <Sparkles className="h-3.5 w-3.5 text-zinc-400" />
            <span>Smart Paste</span>
          </button>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white px-3.5 py-2 text-xs font-semibold shadow-xs transition-all"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>New Event</span>
          </button>
        </div>
      </div>

      {/* Clean Filter Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1">
          {(
            [
              { key: 'all', label: 'All' },
              { key: 'workshop', label: 'Workshops' },
              { key: 'competition', label: 'Contests' },
              { key: 'hackathon', label: 'Hackathons' },
              { key: 'academic', label: 'College Vivas' }
            ] as const
          ).map(tab => (
            <button
              key={tab.key}
              onClick={() => setSelectedCategory(tab.key)}
              className={`px-3 py-1.5 rounded-md text-xs transition-colors ${
                selectedCategory === tab.key
                  ? 'bg-[#222228] text-white font-medium border border-white/[0.1]'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.03]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Stage & Search */}
        <div className="flex items-center gap-2">
          <select
            value={selectedStage}
            onChange={e => setSelectedStage(e.target.value as OpportunityStage | 'all')}
            className="rounded-md border border-white/[0.08] bg-[#141417] px-2.5 py-1.5 text-xs text-zinc-300 focus:outline-hidden font-mono"
          >
            <option value="all">All Stages</option>
            {STAGES.map(s => (
              <option key={s.key} value={s.key}>{s.label}</option>
            ))}
          </select>

          <div className="relative w-full sm:w-60">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search events..."
              className="w-full rounded-md border border-white/[0.08] bg-[#141417] pl-8 pr-2.5 py-1.5 text-xs text-zinc-200 placeholder-zinc-500 focus:border-white/[0.2] focus:outline-hidden transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      {(() => {
        const renderCard = (opp: OpportunityItem) => {
          const daysLeft = getDaysLeft(opp.deadlineDate);
          const isOverdue = daysLeft < 0;
          const isDueSoon = daysLeft >= 0 && daysLeft <= 3;
          const isCompleted = opp.stage === 'completed';

          return (
            <div
              key={opp.id}
              className={`card-chai p-5 rounded-xl flex flex-col justify-between transition-all duration-150 hover:border-white/[0.14] group ${
                isCompleted ? 'opacity-50' : ''
              }`}
            >
              <div className="space-y-3">
                {/* Header: Platform & Days Left */}
                <div className="flex items-center justify-between text-xs text-zinc-400">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-zinc-300 capitalize">
                      {opp.platform === 'google_form' ? 'Google Form' : opp.platform}
                    </span>
                    <span className="text-zinc-600">•</span>
                    <span className="text-zinc-500 capitalize">{opp.category}</span>
                    {opp.teamName && (
                      <>
                        <span className="text-zinc-600">•</span>
                        <span className="text-zinc-500 truncate max-w-[110px]">{opp.teamName}</span>
                      </>
                    )}
                  </div>

                  <span className={`font-mono text-[11px] ${
                    isCompleted 
                      ? 'text-zinc-500' 
                      : isOverdue 
                      ? 'text-zinc-500' 
                      : isDueSoon 
                      ? 'text-rose-400 font-medium' 
                      : 'text-zinc-400'
                  }`}>
                    {isCompleted ? 'Done' : isOverdue ? 'Passed' : daysLeft === 0 ? 'Today' : `${daysLeft}d left`}
                  </span>
                </div>

                {/* Title */}
                <h3 className={`text-base font-semibold tracking-tight text-white leading-snug ${
                  isCompleted ? 'line-through text-zinc-500' : ''
                }`}>
                  {opp.title}
                </h3>

                {/* Stage Selector (Subtle, sleek, no loud "ROUND:" label or neon orange box) */}
                <div className="pt-0.5">
                  <div className="inline-flex items-center gap-1.5 rounded-md bg-white/[0.03] border border-white/[0.08] px-2.5 py-1 text-xs text-zinc-300">
                    <span className={`h-1.5 w-1.5 rounded-full ${isCompleted ? 'bg-zinc-500' : 'bg-emerald-400'}`} />
                    <select
                      value={opp.stage}
                      onChange={(e) => {
                        e.stopPropagation();
                        updateOpportunity(opp.id, { stage: e.target.value as OpportunityStage });
                      }}
                      className="bg-transparent font-medium text-zinc-300 hover:text-white focus:outline-hidden cursor-pointer text-xs pr-1"
                    >
                      {STAGES.map(s => (
                        <option key={s.key} value={s.key} className="bg-[#18181c] text-zinc-200">
                          {opp.stage === s.key && opp.stageLabel ? opp.stageLabel : s.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Date & Timing Information (Clean, no 'Target:' prefix) */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                    <Calendar className="h-3.5 w-3.5 text-zinc-500 shrink-0" />
                    <span>{opp.deadlineDate}</span>
                    {opp.deadlineTime && <span className="text-zinc-500">@{opp.deadlineTime}</span>}
                  </div>

                  {(opp.eventDate || opp.eventTimingLabel || opp.eventStartTime) && (
                    <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                      <Clock className="h-3.5 w-3.5 text-zinc-500 shrink-0" />
                      <span>
                        {opp.eventDate ? `${opp.eventDate} ` : ''}
                        {opp.eventTimingLabel || (opp.eventStartTime ? `${opp.eventStartTime} – ${opp.eventEndTime}` : '')}
                      </span>
                    </div>
                  )}

                  {opp.notes && (
                    <p className="text-xs text-zinc-500 line-clamp-2 pt-1 leading-relaxed">
                      {opp.notes}
                    </p>
                  )}
                </div>
              </div>

              {/* Actions: Clean & Understated (NO "Local Only" anywhere!) */}
              <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {opp.portalUrl && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(opp.portalUrl, '_blank', 'noopener,noreferrer');
                      }}
                      className="flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-md bg-white/[0.06] hover:bg-white/[0.1] text-zinc-200 transition-colors border border-white/[0.08]"
                    >
                      <ExternalLink className="h-3 w-3 text-zinc-400" />
                      <span>Portal</span>
                    </button>
                  )}
                  {opp.submissionUrl && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(opp.submissionUrl, '_blank', 'noopener,noreferrer');
                      }}
                      className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-md text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04] transition-colors"
                    >
                      <FileText className="h-3 w-3" />
                      <span>Deck</span>
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-1 ml-auto">
                  <button
                    onClick={() => openEditModal(opp)}
                    className="p-1.5 text-zinc-400 hover:text-white hover:bg-white/[0.06] rounded-md transition-colors"
                    title="Edit event and timings"
                  >
                    <FileEdit className="h-3.5 w-3.5" />
                  </button>

                  <button
                    onClick={() => cycleOpportunityStage(opp.id)}
                    className="flex items-center gap-1 text-xs px-2 py-1 text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.04] rounded-md transition-colors"
                    title="Advance stage"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-3 w-3" />
                  </button>

                  <button
                    onClick={() => deleteOpportunity(opp.id)}
                    className="p-1.5 text-zinc-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-md transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        };

        return (
          <div className="space-y-7">
            {/* Active Deadlines */}
            {dueThisMonth.length > 0 && (
              <div>
                <div className="flex items-center justify-between pb-2.5 border-b border-white/[0.06] mb-4">
                  <h3 className="text-sm font-semibold text-zinc-200">
                    Active Deadlines ({dueThisMonth.length})
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {dueThisMonth.map(renderCard)}
                </div>
              </div>
            )}

            {/* Upcoming & Beyond */}
            {upcomingLater.length > 0 && (
              <div>
                <div className="flex items-center justify-between pb-2.5 border-b border-white/[0.06] mb-4">
                  <h3 className="text-sm font-semibold text-zinc-200">
                    Upcoming ({upcomingLater.length})
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {upcomingLater.map(renderCard)}
                </div>
              </div>
            )}

            {/* Past Due / Closed */}
            {overdue.length > 0 && (
              <div>
                <div className="flex items-center justify-between pb-2.5 border-b border-white/[0.06] mb-4">
                  <h3 className="text-sm font-semibold text-zinc-400">
                    Past Due ({overdue.length})
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {overdue.map(renderCard)}
                </div>
              </div>
            )}

            {/* Completed */}
            {completedList.length > 0 && (
              <div className="pt-2">
                <button
                  onClick={() => setShowCompleted(!showCompleted)}
                  className="flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-zinc-200 transition-colors pb-2.5 border-b border-white/[0.06] w-full"
                >
                  <CheckCircle2 className="h-4 w-4 text-zinc-500" />
                  <span>Completed & Archived ({completedList.length})</span>
                  <ChevronDown className={`h-4 w-4 transition-transform ml-auto ${showCompleted ? 'rotate-180' : ''}`} />
                </button>
                {showCompleted && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                    {completedList.map(renderCard)}
                  </div>
                )}
              </div>
            )}

            {filteredOpportunities.length === 0 && (
              <div className="card-chai p-12 text-center rounded-xl">
                <h4 className="text-sm font-semibold text-zinc-300">No events found</h4>
                <p className="text-xs text-zinc-500 mt-1 max-w-sm mx-auto">
                  Add your upcoming workshops, hackathons, contests, or exam dates using the button above.
                </p>
              </div>
            )}
          </div>
        );
      })()}

      {/* Modal 1: New Event Form */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
          <div className="card-chai w-full max-w-lg p-6 relative max-h-[90vh] overflow-y-auto rounded-xl">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-5 pb-3 border-b border-white/[0.06]">
              <h3 className="text-base font-semibold text-white">Add Event</h3>
              <p className="text-xs text-zinc-400 mt-0.5">Track registration deadlines and session hours.</p>
            </div>

            <form onSubmit={handleCreateOpportunity} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={formTitle}
                  onChange={e => setFormTitle(e.target.value)}
                  placeholder="e.g. AWS GenAI Workshop / Codeforces Contest"
                  className="w-full rounded-md border border-white/[0.08] bg-[#141417] px-3 py-2 text-xs text-white placeholder-zinc-500 focus:border-white/[0.2] focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Category
                  </label>
                  <select
                    value={formCategory}
                    onChange={e => setFormCategory(e.target.value as OpportunityType)}
                    className="w-full rounded-md border border-white/[0.08] bg-[#141417] px-2.5 py-2 text-xs text-zinc-200 focus:outline-hidden font-mono"
                  >
                    <option value="workshop">Workshop</option>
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
                    className="w-full rounded-md border border-white/[0.08] bg-[#141417] px-2.5 py-2 text-xs text-zinc-200 focus:outline-hidden font-mono"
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
                    Deadline Date & Time *
                  </label>
                  <div className="flex items-center gap-1">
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
                        className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-white/[0.04] hover:bg-white/[0.08] text-zinc-400 hover:text-zinc-200 border border-white/[0.06] transition-colors"
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div className="sm:col-span-1">
                    <input
                      type="date"
                      required
                      value={formDeadlineDate}
                      onChange={e => setFormDeadlineDate(e.target.value)}
                      className="w-full rounded-md border border-white/[0.08] bg-[#141417] px-2.5 py-1.5 text-xs text-zinc-200 focus:outline-hidden font-mono"
                    />
                  </div>
                  <div>
                    <input
                      type="time"
                      value={formDeadlineTime}
                      onChange={e => setFormDeadlineTime(e.target.value)}
                      className="w-full rounded-md border border-white/[0.08] bg-[#141417] px-2.5 py-1.5 text-xs text-zinc-200 focus:outline-hidden font-mono"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      value={formDeadlineLabel}
                      onChange={e => setFormDeadlineLabel(e.target.value)}
                      placeholder="e.g. Reg Closes"
                      className="w-full rounded-md border border-white/[0.08] bg-[#141417] px-2.5 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-hidden"
                    />
                  </div>
                </div>
              </div>

              {/* Event / Session Timings */}
              <div className="rounded-lg border border-white/[0.08] bg-[#101013] p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-zinc-300">Session Hours (Optional)</span>
                  <div className="flex items-center gap-1">
                    {[
                      { label: 'Morning (10-1)', start: '10:00', end: '13:00', text: '10:00 AM – 01:00 PM' },
                      { label: 'Afternoon (2-5)', start: '14:00', end: '17:00', text: '02:00 PM – 05:00 PM' },
                      { label: 'Contest (8-10)', start: '20:00', end: '22:15', text: '08:00 PM – 10:15 PM' }
                    ].map(t => (
                      <button
                        key={t.label}
                        type="button"
                        onClick={() => {
                          setFormEventStartTime(t.start);
                          setFormEventEndTime(t.end);
                          setFormEventTimingLabel(t.text);
                        }}
                        className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-white/[0.04] hover:bg-white/[0.08] text-zinc-400 hover:text-zinc-200 border border-white/[0.06] transition-colors"
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div>
                    <input
                      type="date"
                      value={formEventDate}
                      onChange={e => setFormEventDate(e.target.value)}
                      placeholder="Event date"
                      className="w-full rounded-md border border-white/[0.08] bg-[#141417] px-2.5 py-1.5 text-xs text-zinc-200 focus:outline-hidden font-mono"
                    />
                  </div>
                  <div>
                    <input
                      type="time"
                      value={formEventStartTime}
                      onChange={e => setFormEventStartTime(e.target.value)}
                      className="w-full rounded-md border border-white/[0.08] bg-[#141417] px-2.5 py-1.5 text-xs text-zinc-200 focus:outline-hidden font-mono"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      value={formEventTimingLabel}
                      onChange={e => setFormEventTimingLabel(e.target.value)}
                      placeholder="e.g. 10:00 AM – 04:00 PM"
                      className="w-full rounded-md border border-white/[0.08] bg-[#141417] px-2.5 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-hidden font-mono"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Stage
                  </label>
                  <select
                    value={formStage}
                    onChange={e => setFormStage(e.target.value as OpportunityStage)}
                    className="w-full rounded-md border border-white/[0.08] bg-[#141417] px-2.5 py-2 text-xs text-zinc-200 focus:outline-hidden font-mono"
                  >
                    {STAGES.map(s => (
                      <option key={s.key} value={s.key}>{s.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Portal Link (Optional)
                  </label>
                  <input
                    type="url"
                    value={formPortalUrl}
                    onChange={e => setFormPortalUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full rounded-md border border-white/[0.08] bg-[#141417] px-2.5 py-2 text-xs text-white placeholder-zinc-500 focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Notes
                </label>
                <textarea
                  rows={2}
                  value={formNotes}
                  onChange={e => setFormNotes(e.target.value)}
                  placeholder="Notes, requirements, venue..."
                  className="w-full rounded-md border border-white/[0.08] bg-[#141417] p-2.5 text-xs text-white placeholder-zinc-500 focus:outline-hidden"
                />
              </div>

              <div className="pt-2 border-t border-white/[0.06] flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-3 py-1.5 rounded-md text-xs font-medium text-zinc-400 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-md bg-white text-black hover:bg-zinc-200 text-xs font-semibold transition-all"
                >
                  Save Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal 2: Edit Event Form */}
      {editingOpp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
          <div className="card-chai w-full max-w-lg p-6 relative max-h-[90vh] overflow-y-auto rounded-xl">
            <button
              onClick={() => setEditingOpp(null)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-5 pb-3 border-b border-white/[0.06]">
              <h3 className="text-base font-semibold text-white">Edit Event</h3>
              <p className="text-xs text-zinc-400 mt-0.5">Modify deadline date, session timing, or details.</p>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={editTitle}
                  onChange={e => setEditTitle(e.target.value)}
                  className="w-full rounded-md border border-white/[0.08] bg-[#141417] px-3 py-2 text-xs text-white focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Category
                  </label>
                  <select
                    value={editCategory}
                    onChange={e => setEditCategory(e.target.value as OpportunityType)}
                    className="w-full rounded-md border border-white/[0.08] bg-[#141417] px-2.5 py-2 text-xs text-zinc-200 focus:outline-hidden font-mono"
                  >
                    <option value="workshop">Workshop</option>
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
                    className="w-full rounded-md border border-white/[0.08] bg-[#141417] px-2.5 py-2 text-xs text-zinc-200 focus:outline-hidden font-mono"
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
                    Deadline Date & Time *
                  </label>
                  <div className="flex items-center gap-1">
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
                        className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-white/[0.04] hover:bg-white/[0.08] text-zinc-400 hover:text-zinc-200 border border-white/[0.06] transition-colors"
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div>
                    <input
                      type="date"
                      required
                      value={editDeadlineDate}
                      onChange={e => setEditDeadlineDate(e.target.value)}
                      className="w-full rounded-md border border-white/[0.08] bg-[#141417] px-2.5 py-1.5 text-xs text-zinc-200 focus:outline-hidden font-mono"
                    />
                  </div>
                  <div>
                    <input
                      type="time"
                      value={editDeadlineTime}
                      onChange={e => setEditDeadlineTime(e.target.value)}
                      className="w-full rounded-md border border-white/[0.08] bg-[#141417] px-2.5 py-1.5 text-xs text-zinc-200 focus:outline-hidden font-mono"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      value={editDeadlineLabel}
                      onChange={e => setEditDeadlineLabel(e.target.value)}
                      placeholder="e.g. Reg Closes"
                      className="w-full rounded-md border border-white/[0.08] bg-[#141417] px-2.5 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-hidden"
                    />
                  </div>
                </div>
              </div>

              {/* Event / Session Timings */}
              <div className="rounded-lg border border-white/[0.08] bg-[#101013] p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-zinc-300">Session Hours (Optional)</span>
                  <div className="flex items-center gap-1">
                    {[
                      { label: 'Morning (10-1)', start: '10:00', end: '13:00', text: '10:00 AM – 01:00 PM' },
                      { label: 'Afternoon (2-5)', start: '14:00', end: '17:00', text: '02:00 PM – 05:00 PM' },
                      { label: 'Contest (8-10)', start: '20:00', end: '22:15', text: '08:00 PM – 10:15 PM' }
                    ].map(t => (
                      <button
                        key={t.label}
                        type="button"
                        onClick={() => {
                          setEditEventStartTime(t.start);
                          setEditEventEndTime(t.end);
                          setEditEventTimingLabel(t.text);
                        }}
                        className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-white/[0.04] hover:bg-white/[0.08] text-zinc-400 hover:text-zinc-200 border border-white/[0.06] transition-colors"
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div>
                    <input
                      type="date"
                      value={editEventDate}
                      onChange={e => setEditEventDate(e.target.value)}
                      placeholder="Event date"
                      className="w-full rounded-md border border-white/[0.08] bg-[#141417] px-2.5 py-1.5 text-xs text-zinc-200 focus:outline-hidden font-mono"
                    />
                  </div>
                  <div>
                    <input
                      type="time"
                      value={editEventStartTime}
                      onChange={e => setEditEventStartTime(e.target.value)}
                      className="w-full rounded-md border border-white/[0.08] bg-[#141417] px-2.5 py-1.5 text-xs text-zinc-200 focus:outline-hidden font-mono"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      value={editEventTimingLabel}
                      onChange={e => setEditEventTimingLabel(e.target.value)}
                      placeholder="e.g. 10:00 AM – 04:00 PM"
                      className="w-full rounded-md border border-white/[0.08] bg-[#141417] px-2.5 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-hidden font-mono"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Stage
                  </label>
                  <select
                    value={editStage}
                    onChange={e => setEditStage(e.target.value as OpportunityStage)}
                    className="w-full rounded-md border border-white/[0.08] bg-[#141417] px-2.5 py-2 text-xs text-zinc-200 focus:outline-hidden font-mono"
                  >
                    {STAGES.map(s => (
                      <option key={s.key} value={s.key}>{s.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                    Portal Link (Optional)
                  </label>
                  <input
                    type="url"
                    value={editPortalUrl}
                    onChange={e => setEditPortalUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full rounded-md border border-white/[0.08] bg-[#141417] px-2.5 py-2 text-xs text-white placeholder-zinc-500 focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                  Notes
                </label>
                <textarea
                  rows={2}
                  value={editNotes}
                  onChange={e => setEditNotes(e.target.value)}
                  placeholder="Notes, requirements, venue..."
                  className="w-full rounded-md border border-white/[0.08] bg-[#141417] p-2.5 text-xs text-white placeholder-zinc-500 focus:outline-hidden"
                />
              </div>

              <div className="pt-2 border-t border-white/[0.06] flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingOpp(null)}
                  className="px-3 py-1.5 rounded-md text-xs font-medium text-zinc-400 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-md bg-white text-black hover:bg-zinc-200 text-xs font-semibold transition-all"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal 3: Smart Paste */}
      {isSmartPasteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
          <div className="card-chai w-full max-w-lg p-6 relative rounded-xl">
            <button
              onClick={() => setIsSmartPasteOpen(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-4 pb-3 border-b border-white/[0.06]">
              <h3 className="text-base font-semibold text-white">Smart Paste</h3>
              <p className="text-xs text-zinc-400 mt-0.5">
                Paste an announcement or registration email.
              </p>
            </div>

            <textarea
              rows={5}
              value={smartPasteText}
              onChange={e => setSmartPasteText(e.target.value)}
              placeholder="Paste event text here..."
              className="w-full rounded-md border border-white/[0.08] bg-[#141417] p-3 text-xs text-white placeholder-zinc-500 focus:outline-hidden font-mono"
            />

            <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setIsSmartPasteOpen(false)}
                className="px-3 py-1.5 rounded-md text-xs font-medium text-zinc-400 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleApplySmartPaste}
                disabled={!smartPasteText.trim()}
                className="px-4 py-1.5 rounded-md bg-white text-black hover:bg-zinc-200 disabled:opacity-40 text-xs font-semibold transition-all flex items-center gap-1.5"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Parse</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
