import json
import re

with open('vantage/src/data/initialData.ts', 'r', encoding='utf-8') as f:
    content = f.read()

# Extract problems JSON
prob_match = re.search(r'export const INITIAL_PROBLEMS: Problem\[\] = (\[.*?\]);', content, re.DOTALL)
cat_match = re.search(r'export const STEP_CATEGORIES: StepCategory\[\] = (\[.*?\]);', content, re.DOTALL)

if not prob_match or not cat_match:
    print("Could not find problems or categories in initialData.ts")
    exit(1)

categories = json.loads(cat_match.group(1))
problems = json.loads(prob_match.group(1))

print(f"Loaded {len(categories)} categories and {len(problems)} problems.")

# Well-known lists
amazon_keywords = [
    '2sum', '3sum', '4sum', 'merge interval', 'largest number', 'sort color', 'sort array',
    'rotated sorted', 'binary search', 'koko', 'ship packages', 'mountain', 'kth smallest',
    'jump game', 'gas station', 'candy', 'boats to save', 'token', 'dota2', 'least number',
    'combination sum', 'permutations', 'phone number', 'parentheses', 'n-queens', 'word search', 'sudoku',
    'knapsack', 'subset sum', 'partition equal', 'target sum', 'coin change',
    'climbing', 'house robber', 'longest common', 'longest palindromic', 'edit distance', 'burst balloon', 'matrix chain', 'stock', '01 matrix', 'word break', 'decode ways', 'unique paths', 'dungeon'
]

striver_keywords = [
    'sort color', 'merge interval', 'largest number', 'parity', 'pancake',
    'binary search', 'first and last', 'koko', 'ship packages', 'single element', 'search in rotated', 'find minimum',
    'jump game', 'gas station', 'candy', 'non-overlapping', 'fractional knapsack',
    'subsets', 'combination sum', 'permutations', 'n-queens', 'palindrome partitioning',
    '0 - 1 knapsack', 'subset sum', 'count subsets', 'partitions with', 'coin change', 'target sum',
    'climbing', 'frog jump', 'house robber', 'minimum path', 'longest common', 'longest increasing', 'edit distance', 'burst balloon', 'matrix chain'
]

lc150_keywords = [
    'sort colors', 'merge intervals', 'largest number', 'sort array',
    'binary search', 'search a 2d', 'search in rotated', 'find minimum in rotated', 'find peak', 'find first and last',
    'jump game', 'gas station', 'candy', 'boats',
    'combinations', 'combination sum', 'permutations', 'letter combinations', 'generate parentheses', 'n-queens', 'word search',
    'coin change', 'partition equal', 'climbing stairs', 'house robber', 'longest increasing', 'edit distance', 'word break', 'unique paths'
]

top50_count = 0
for idx, p in enumerate(problems):
    title_lower = p['title'].lower()
    tags = ['mazhar']
    
    # Check Amazon
    if any(k in title_lower for k in amazon_keywords):
        tags.append('amazon')
        
    # Check Striver
    if any(k in title_lower for k in striver_keywords):
        tags.append('striver')
        
    # Check LeetCode 150
    if any(k in title_lower for k in lc150_keywords):
        tags.append('lc150')
        
    # Mark Top 50
    if p.get('isOverallTop50'):
        tags.append('top50')
        top50_count += 1
    elif top50_count < 50 and ('amazon' in tags or 'striver' in tags):
        p['isOverallTop50'] = True
        tags.append('top50')
        top50_count += 1
        
    p['tags'] = tags

print(f"Tagged problems. Top 50: {top50_count}")
print(f"Amazon tagged: {sum(1 for p in problems if 'amazon' in p['tags'])}")
print(f"Striver tagged: {sum(1 for p in problems if 'striver' in p['tags'])}")
print(f"LeetCode 150 tagged: {sum(1 for p in problems if 'lc150' in p['tags'])}")

# Update initialData.ts
ts_content = f"""import type {{ StepCategory, Problem, Deadline, DailyTask }} from '../types';

export const STEP_CATEGORIES: StepCategory[] = {json.dumps(categories, indent=2)};

export const INITIAL_PROBLEMS: Problem[] = {json.dumps(problems, indent=2)};

export const INITIAL_DEADLINES: Deadline[] = [
  {{
    id: 'd-1',
    title: 'DAA & ML Practical Lab Exams',
    date: '2026-12-04',
    badge: 'In 6 Days',
    type: 'academic',
    daysLeft: 6
  }},
  {{
    id: 'd-2',
    title: 'CNT & Cloud Viva Voce Clearance',
    date: '2026-12-09',
    badge: 'In 11 Days',
    type: 'academic',
    daysLeft: 11
  }},
  {{
    id: 'd-3',
    title: 'Phase 2: 8+ Hour SDE Lockdown Switch',
    date: '2026-12-12',
    badge: 'In 14 Days',
    type: 'transition',
    daysLeft: 14
  }},
  {{
    id: 'd-4',
    title: 'Amazon & Tier-1 Placement OA Window',
    date: '2027-02-18',
    badge: 'In 82 Days',
    type: 'target',
    daysLeft: 82
  }}
];

export const INITIAL_TASKS: DailyTask[] = [
  {{
    id: 't-1',
    title: 'DAA Lab Exam: Master Theorem & Recurrence Trees review',
    category: 'academic_bridge',
    completed: true,
    priority: 'high',
    createdAt: '2026-11-28'
  }},
  {{
    id: 't-2',
    title: 'LeetCode 704: Binary Search in C++ STL',
    category: 'dsa_quota',
    completed: true,
    priority: 'high',
    createdAt: '2026-11-28'
  }},
  {{
    id: 't-3',
    title: 'LeetCode 875: Koko Eating Bananas (BS on Answer Space)',
    category: 'dsa_quota',
    completed: false,
    priority: 'high',
    createdAt: '2026-11-28'
  }},
  {{
    id: 't-4',
    title: 'Night Pre-Solve: LC 416 (Partition Equal Subset Sum / 0-1 Knapsack)',
    category: 'dsa_quota',
    completed: false,
    priority: 'normal',
    createdAt: '2026-11-28'
  }}
];
"""

with open('vantage/src/data/initialData.ts', 'w', encoding='utf-8') as f:
    f.write(ts_content)

print("Successfully written enhanced initialData.ts")
