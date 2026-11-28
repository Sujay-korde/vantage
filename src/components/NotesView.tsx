import React, { useState } from 'react';
import { BookOpen, Plus, Check } from 'lucide-react';

interface NoteItem {
  id: string;
  title: string;
  category: 'patterns' | 'core_cs' | 'academic';
  snippet: string;
  updatedAt: string;
}

const INITIAL_VAULT_NOTES: NoteItem[] = [
  {
    id: 'note-1',
    title: 'Binary Search on Answer Space (Min of Max / Max of Min)',
    category: 'patterns',
    snippet: `### The Recognition Trigger
When the problem statement asks to:
- "Maximize the minimum distance" (Aggressive Cows)
- "Minimize the maximum allocation" (Book Allocation, Painter's Partition, Split Array)
- "Find minimum speed to finish in H hours" (Koko Eating Bananas)

### The Blueprint
\`\`\`cpp
int low = min_possible, high = max_possible, ans = -1;
while (low <= high) {
    int mid = low + (high - low) / 2;
    if (isValid(mid)) {
        ans = mid;
        // if minimizing, try smaller:
        high = mid - 1;
    } else {
        low = mid + 1;
    }
}
return ans;
\`\`\``,
    updatedAt: '2026-11-25'
  },
  {
    id: 'note-2',
    title: "Kahn's Topological Sort Algorithm for Directed Cycle Detection",
    category: 'patterns',
    snippet: `### Intuition
In a Directed Acyclic Graph (DAG), there is always at least one vertex with in-degree 0.

### Steps
1. Compute in-degree for all vertices.
2. Push all nodes with in-degree == 0 into BFS queue.
3. While queue is not empty:
   - Pop node u, increment visited count.
   - For every neighbor v of u:
     - in-degree[v]--;
     - if (in-degree[v] == 0) push v to queue.
4. If visited_count == total_vertices -> DAG (No cycle). Otherwise, cycle detected!`,
    updatedAt: '2026-11-26'
  },
  {
    id: 'note-3',
    title: 'Academic Bridge: DAA Master Theorem Cheat Sheet for Lab/Viva',
    category: 'academic',
    snippet: `### Form: T(n) = a*T(n/b) + f(n), where a >= 1, b > 1
Compare f(n) with n^(log_b(a)):

1. **Case 1 (Heavy Leaves)**:
   f(n) = O(n^(log_b(a) - epsilon))
   => T(n) = Theta(n^(log_b(a)))

2. **Case 2 (Balanced)**:
   f(n) = Theta(n^(log_b(a)) * log^k(n))
   => T(n) = Theta(n^(log_b(a)) * log^(k+1)(n))

3. **Case 3 (Heavy Root)**:
   f(n) = Omega(n^(log_b(a) + epsilon)) AND regularity condition a*f(n/b) <= c*f(n)
   => T(n) = Theta(f(n))`,
    updatedAt: '2026-11-28'
  }
];

export const NotesView: React.FC = () => {
  const [notes, setNotes] = useState<NoteItem[]>(INITIAL_VAULT_NOTES);
  const [selectedNote, setSelectedNote] = useState<NoteItem>(INITIAL_VAULT_NOTES[0]);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(selectedNote.title);
  const [editContent, setEditContent] = useState(selectedNote.snippet);

  const handleSelect = (n: NoteItem) => {
    setSelectedNote(n);
    setEditTitle(n.title);
    setEditContent(n.snippet);
    setIsEditing(false);
  };

  const handleSave = () => {
    setNotes(prev =>
      prev.map(item =>
        item.id === selectedNote.id
          ? { ...item, title: editTitle, snippet: editContent, updatedAt: new Date().toISOString().split('T')[0] }
          : item
      )
    );
    setSelectedNote(curr => ({
      ...curr,
      title: editTitle,
      snippet: editContent,
      updatedAt: new Date().toISOString().split('T')[0]
    }));
    setIsEditing(false);
  };

  const handleCreateNew = () => {
    const newNote: NoteItem = {
      id: `note-${Date.now()}`,
      title: 'New Pattern Blueprint',
      category: 'patterns',
      snippet: '### Pattern Name\nDescribe intuition, constraints, and standard C++ code template here...',
      updatedAt: new Date().toISOString().split('T')[0]
    };
    setNotes([newNote, ...notes]);
    handleSelect(newNote);
    setIsEditing(true);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
      {/* Sidebar List (4 cols) */}
      <div className="rounded-xl border border-zinc-800/80 bg-[#121215] p-4 shadow-xs md:col-span-4 space-y-3">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-emerald-400" />
            <h3 className="font-mono text-sm font-semibold tracking-tight text-zinc-100">
              CONCEPT VAULT
            </h3>
          </div>
          <button
            onClick={handleCreateNew}
            className="flex items-center gap-1 rounded bg-zinc-800 hover:bg-zinc-700 px-2 py-1 text-xs font-mono text-zinc-200 transition-colors"
          >
            <Plus className="h-3 w-3" />
            <span>New</span>
          </button>
        </div>

        <div className="space-y-1.5 max-h-[500px] overflow-y-auto pr-1">
          {notes.map(item => (
            <button
              key={item.id}
              onClick={() => handleSelect(item)}
              className={`w-full text-left rounded-lg p-3 border transition-all ${
                selectedNote.id === item.id
                  ? 'border-emerald-800/70 bg-emerald-950/20 text-zinc-100'
                  : 'border-zinc-800/60 bg-zinc-900/30 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
              }`}
            >
              <h4 className="text-xs font-semibold leading-snug line-clamp-1">{item.title}</h4>
              <div className="mt-1 flex items-center justify-between text-[10px] font-mono text-zinc-500">
                <span className="capitalize">{item.category.replace('_', ' ')}</span>
                <span>{item.updatedAt}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Editor / Reader Area (8 cols) */}
      <div className="rounded-xl border border-zinc-800/80 bg-[#121215] p-5 shadow-xs md:col-span-8 flex flex-col justify-between min-h-[550px]">
        <div>
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <div className="flex-1 mr-4">
              {isEditing ? (
                <input
                  type="text"
                  value={editTitle}
                  onChange={e => setEditTitle(e.target.value)}
                  className="w-full rounded border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-sm font-mono font-bold text-zinc-100 focus:outline-hidden"
                />
              ) : (
                <h2 className="text-sm font-bold font-mono text-zinc-100 leading-snug">
                  {selectedNote.title}
                </h2>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {isEditing ? (
                <button
                  onClick={handleSave}
                  className="flex items-center gap-1 rounded-md bg-emerald-600 hover:bg-emerald-500 px-3 py-1 text-xs font-mono text-white transition-colors"
                >
                  <Check className="h-3 w-3" />
                  <span>Save</span>
                </button>
              ) : (
                <button
                  onClick={() => setIsEditing(true)}
                  className="rounded-md border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 px-3 py-1 text-xs font-mono text-zinc-300 transition-colors"
                >
                  Edit Note
                </button>
              )}
            </div>
          </div>

          <div className="mt-4">
            {isEditing ? (
              <textarea
                rows={18}
                value={editContent}
                onChange={e => setEditContent(e.target.value)}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-900/90 p-4 font-mono text-xs text-zinc-200 leading-relaxed focus:border-zinc-700 focus:outline-hidden"
              />
            ) : (
              <div className="prose prose-invert max-w-none text-xs text-zinc-300 leading-relaxed font-sans space-y-3 whitespace-pre-wrap font-mono">
                {selectedNote.snippet}
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 pt-3 border-t border-zinc-800/80 text-[11px] font-mono text-zinc-500 flex items-center justify-between">
          <span>Synced locally to Vantage engine</span>
          <span>Last modified: {selectedNote.updatedAt}</span>
        </div>
      </div>
    </div>
  );
};
