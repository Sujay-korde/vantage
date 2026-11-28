import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { BentoHome } from './components/BentoHome';
import { SheetsView } from './components/SheetsView';
import { RevisionView } from './components/RevisionView';
import { LaunchpadView } from './components/LaunchpadView';
import { NotesView } from './components/NotesView';
import { useVantageStore } from './hooks/useVantageStore';

export function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'sheets' | 'revision' | 'launchpad' | 'notes'>('home');

  const {
    problems,
    tasks,
    deadlines,
    revisions,
    stats,
    opportunities,
    cycleProblemStatus,
    toggleTask,
    addTask,
    deleteTask,
    saveProblemNotes,
    retestRevision,
    addOpportunity,
    updateOpportunity,
    deleteOpportunity,
    cycleOpportunityStage,
    smartParseSnippet,
    metrics
  } = useVantageStore();

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 flex flex-col font-sans selection:bg-emerald-500/20 selection:text-emerald-300">
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        xp={stats.xp}
        tier={stats.tier}
        streak={stats.streak}
        shields={stats.resilienceShields}
        solvedCount={metrics.solvedCount}
        totalCount={metrics.totalProblems}
      />

      {/* Main Content Workspace */}
      <main className="flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 py-6">
        {activeTab === 'home' && (
          <BentoHome
            tasks={tasks}
            deadlines={deadlines}
            revisions={revisions}
            problems={problems}
            stats={stats}
            opportunities={opportunities}
            onNavigateToLaunchpad={() => setActiveTab('launchpad')}
            toggleTask={toggleTask}
            addTask={addTask}
            deleteTask={deleteTask}
            metrics={metrics}
            onNavigateToSheets={() => setActiveTab('sheets')}
            onNavigateToRevision={() => setActiveTab('revision')}
            retestRevision={retestRevision}
          />
        )}

        {activeTab === 'sheets' && (
          <SheetsView
            problems={problems}
            cycleProblemStatus={cycleProblemStatus}
            saveProblemNotes={saveProblemNotes}
          />
        )}

        {activeTab === 'revision' && (
          <RevisionView
            revisions={revisions}
            problems={problems}
            retestRevision={retestRevision}
            onNavigateToSheets={() => setActiveTab('sheets')}
          />
        )}

        {activeTab === 'launchpad' && (
          <LaunchpadView
            opportunities={opportunities}
            addOpportunity={addOpportunity}
            updateOpportunity={updateOpportunity}
            deleteOpportunity={deleteOpportunity}
            cycleOpportunityStage={cycleOpportunityStage}
            smartParseSnippet={smartParseSnippet}
          />
        )}

        {activeTab === 'notes' && <NotesView />}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-900 bg-[#09090b] py-6 text-center text-xs font-mono text-zinc-500 flex items-center justify-center gap-2">
        <img src="/vantage-icon.png" alt="Vantage" className="h-4 w-auto opacity-75" />
        <span className="font-brand font-semibold text-zinc-300">Vantage</span>
        <span>// SDE PLACEMENT SYSTEM • VIT PUNE CSE-AIML • 90-DAY MARATHON</span>
      </footer>
    </div>
  );
}

export default App;
