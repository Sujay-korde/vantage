import type { StepCategory, Problem, Deadline, DailyTask, OpportunityItem } from '../types';

export const STEP_CATEGORIES: StepCategory[] = [
  {
    "id": "step-basics",
    "title": "01. Basics & Hashing Techniques",
    "description": "Language Basics, C++ STL / Java Collections, Math & Hashing Foundations (Hash Map / Hash Set)",
    "folderUrl": "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-problems-detailed-video-solutions/",
    "subtopics": [
      "C++ STL & Collections",
      "Basic Hashing & Frequency",
      "Math & Recursion Intro"
    ]
  },
  {
    "id": "topic-sorting",
    "title": "02. Sorting Techniques",
    "description": "Selection, Bubble, Insertion, Merge Sort, Quick Sort & Inversion Count",
    "folderUrl": "https://github.com/MAZHARMIK/Interview_DS_Algo/tree/master/Arrays",
    "subtopics": [
      "Elementary Sorts",
      "Divide & Conquer Sorts",
      "Sorting Inversions & Stability"
    ]
  },
  {
    "id": "step-arrays",
    "title": "03. Arrays & Hashing (Easy to Hard)",
    "description": "Subarray Sums, Kadane's, Dutch National Flag, 2Sum/3Sum/4Sum, Majority Element & Matrix Rotations",
    "folderUrl": "https://github.com/MAZHARMIK/Interview_DS_Algo/tree/master/Arrays",
    "subtopics": [
      "Array Fundamentals",
      "Kadane's & Subarrays",
      "2-Pointer & Multi-Sum",
      "Matrix Operations"
    ]
  },
  {
    "id": "topic-searching",
    "title": "04. Binary Search & Search Space",
    "description": "Binary Search in 1D, 2D, Rotated Arrays, and BS on Answer Space (Koko, Capacity, Allocation)",
    "folderUrl": "https://github.com/MAZHARMIK/Interview_DS_Algo/tree/master/Arrays/Binary%20Search",
    "subtopics": [
      "1D Array Search",
      "Rotated & Matrix Search",
      "Binary Search on Answer Space"
    ]
  },
  {
    "id": "step-strings",
    "title": "05. Strings & Pattern Matching",
    "description": "Anagrams, Palindromes, Isomorphic Strings, Roman/Integer, Substrings & String Hashing",
    "folderUrl": "https://github.com/MAZHARMIK/Interview_DS_Algo/tree/master/Strings",
    "subtopics": [
      "Basic String Logic",
      "Anagrams & Frequency Maps",
      "Medium String Manipulation"
    ]
  },
  {
    "id": "step-linkedlist",
    "title": "06. Linked List & Fast/Slow Pointers",
    "description": "Singly & Doubly LL, Reversal, Middle of LL, Cycle Detection, Flattening & LRU Cache",
    "folderUrl": "https://github.com/MAZHARMIK/Interview_DS_Algo/tree/master/Linked%20List",
    "subtopics": [
      "Single & Doubly LL",
      "Fast & Slow Pointers",
      "Reversal & Merge Operations",
      "Hard Linked List Logic"
    ]
  },
  {
    "id": "topic-backtracking",
    "title": "07. Recursion & Backtracking",
    "description": "Combinations, Permutations, Subsets, Subsequences & State Trees",
    "folderUrl": "https://github.com/MAZHARMIK/Interview_DS_Algo/tree/master/Backtracking",
    "subtopics": [
      "Subsets & Subsequences",
      "Combinations & Permutations",
      "Backtracking State Trees"
    ]
  },
  {
    "id": "step-bitmanipulation",
    "title": "08. Bit Manipulation & Math",
    "description": "Bitwise AND/OR/XOR tricks, Power Sets, Single Number, Counting Bits & Two Non-Repeating Numbers",
    "folderUrl": "https://github.com/MAZHARMIK/Interview_DS_Algo/tree/master/Bit_Magic",
    "subtopics": [
      "Basic Bitwise Operations",
      "XOR Properties",
      "Advanced Bit Hacks"
    ]
  },
  {
    "id": "step-stackqueue",
    "title": "09. Stack & Queue (Monotonic Patterns)",
    "description": "Monotonic Stack, Next Greater Element, Trapping Rain Water, Largest Rectangle in Histogram & Queue Design",
    "folderUrl": "https://github.com/MAZHARMIK/Interview_DS_Algo/tree/master/Stack",
    "subtopics": [
      "Standard Stack & Queue",
      "Monotonic Stack Patterns",
      "Min/Max Stack & Queue Design"
    ]
  },
  {
    "id": "step-slidingwindow",
    "title": "10. Sliding Window & Two Pointers",
    "description": "Constant/Dynamic Sliding Window, Longest Substring Without Repeating, Fruit Into Baskets, Subarrays with K Condition",
    "folderUrl": "https://github.com/MAZHARMIK/Interview_DS_Algo/tree/master/Sliding_Window",
    "subtopics": [
      "Fixed Size Window",
      "Variable Size Window",
      "Two Pointer Collisions"
    ]
  },
  {
    "id": "step-heaps",
    "title": "11. Heaps & Priority Queue",
    "description": "Min/Max Heap, Kth Largest Element, Top K Frequent, Merge K Sorted Lists & Median from Data Stream",
    "folderUrl": "https://github.com/MAZHARMIK/Interview_DS_Algo/tree/master/Heap",
    "subtopics": [
      "Heap Fundamentals",
      "Top-K & Min/Max Patterns",
      "Two-Heap Dynamic Medians"
    ]
  },
  {
    "id": "topic-greedy",
    "title": "12. Greedy Algorithms",
    "description": "Optimal Local Decisions, Jump Game, Assign Cookies, Job Sequencing & Interval Scheduling",
    "folderUrl": "https://github.com/MAZHARMIK/Interview_DS_Algo/tree/master/Greedy",
    "subtopics": [
      "Easy Greedy Strategies",
      "Interval & Activity Selection",
      "Hard Greedy Optimization"
    ]
  },
  {
    "id": "step-binarytrees",
    "title": "13. Binary Trees (Traversals & Views)",
    "description": "Pre/In/Post/Level Order Traversals, Height/Diameter, LCA, Tree Views (Top/Bottom/Left/Right) & Path Sums",
    "folderUrl": "https://github.com/MAZHARMIK/Interview_DS_Algo/tree/master/Tree",
    "subtopics": [
      "DFS & BFS Traversals",
      "Tree Geometry & Diameter",
      "LCA & Tree Path Sums",
      "Tree Views & Serialization"
    ]
  },
  {
    "id": "step-bst",
    "title": "14. Binary Search Trees (BST)",
    "description": "BST Properties, Search, Insert, Delete, Kth Smallest, Valid BST, BST from Preorder & Two Sum in BST",
    "folderUrl": "https://github.com/MAZHARMIK/Interview_DS_Algo/tree/master/Tree",
    "subtopics": [
      "BST Search & Modification",
      "BST Validation & Traversal",
      "BST Construction & Conversion"
    ]
  },
  {
    "id": "step-graphs",
    "title": "15. Graphs (BFS, DFS, Shortest Paths & DSU)",
    "description": "Connected Components, Cycle Detection, Topological Sort (Kahn's), Dijkstra, Bellman-Ford, Prim's/Kruskal's & Disjoint Set Union",
    "folderUrl": "https://github.com/MAZHARMIK/Interview_DS_Algo/tree/master/Graph",
    "subtopics": [
      "BFS/DFS & Components",
      "Cycle Detection & Bipartite",
      "Topo Sort & DAGs",
      "Shortest Path & MST",
      "Disjoint Set Union (DSU)"
    ]
  },
  {
    "id": "topic-knapsack",
    "title": "16. Knapsack Series (DP Patterns)",
    "description": "0/1 Knapsack, Unbounded Knapsack, Subset Sum, Equal Partition & Target Sum",
    "folderUrl": "https://github.com/MAZHARMIK/Interview_DS_Algo/tree/master/DP/Knapsack%20Series",
    "subtopics": [
      "0/1 Knapsack Fundamentals",
      "Subset Sum Variations",
      "Target Sum & Partitioning"
    ]
  },
  {
    "id": "topic-dp",
    "title": "17. Dynamic Programming (Advanced)",
    "description": "1D DP (Climbing Stairs/Frog), 2D Grid DP, DP on Strings (LCS/Edit Distance), DP on Stocks, LIS & Partition/MCM",
    "folderUrl": "https://github.com/MAZHARMIK/Interview_DS_Algo/tree/master/DP",
    "subtopics": [
      "1D DP & State Transitions",
      "2D Grid DP",
      "DP on Strings",
      "DP on Stocks",
      "Longest Increasing Subsequence (LIS)",
      "Matrix Chain Multiplication (MCM)"
    ]
  },
  {
    "id": "step-tries",
    "title": "18. Tries (Prefix Trees)",
    "description": "Trie Insertion, Search, StartsWith, Word Break, Count Distinct Substrings & Maximum XOR of Two Numbers",
    "folderUrl": "https://github.com/MAZHARMIK/Interview_DS_Algo/tree/master/Trie",
    "subtopics": [
      "Trie Construction & Search",
      "Prefix Matching & Auto-complete",
      "Bitwise Trie (Max XOR)"
    ]
  }
];

export const INITIAL_PROBLEMS: Problem[] = [
  {
    "id": "prob-1",
    "title": "4Sum II",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/4sum-ii/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/4Sum%20II",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "top50"
    ]
  },
  {
    "id": "prob-2",
    "title": "4Sum",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/4sum/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/4Sum(kSum).cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "top50"
    ]
  },
  {
    "id": "prob-3",
    "title": "Adjacent Increasing Subarrays Detection II",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/adjacent-increasing-subarrays-detection-ii/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Adjacent%20Increasing%20Subarrays%20Detection%20II.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-4",
    "title": "Arithmetic Subarrays",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/arithmetic-subarrays/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Arithmetic%20Subarrays.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-5",
    "title": "Array Nesting",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/array-nesting/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Array%20Nesting.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-6",
    "title": "Array Pair Sum Divisibility Problem",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/array-pair-sum-divisibility-problem/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Array%20Pair%20Sum%20Divisibility%20Problem.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "top50"
    ]
  },
  {
    "id": "prob-7",
    "title": "Beautiful_Arrangement_II",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/beautifularrangementii/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Beautiful_Arrangement_II.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-8",
    "title": "Best Sightseeing Pair",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/best-sightseeing-pair/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Best%20Sightseeing%20Pair.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-9",
    "title": "Can Place Flowers",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/can-place-flowers/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Can%20Place%20Flowers.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-10",
    "title": "Contains Duplicate II",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/contains-duplicate-ii/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Contains%20Duplicate%20II.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-11",
    "title": "Count Number of Maximum Bitwise-OR Subsets",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/count-number-of-maximum-bitwise-or-subsets/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Count%20Number%20of%20Maximum%20Bitwise-OR%20Subsets.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "striver",
      "top50"
    ]
  },
  {
    "id": "prob-12",
    "title": "Count Number of Teams",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/count-number-of-teams/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Count%20Number%20of%20Teams.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-13",
    "title": "Count of Smaller Numbers After Self",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/count-of-smaller-numbers-after-self/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Count%20of%20Smaller%20Numbers%20After%20Self.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-14",
    "title": "Divide Players Into Teams of Equal Skill",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/divide-players-into-teams-of-equal-skill/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Divide%20Players%20Into%20Teams%20of%20Equal%20Skill.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-15",
    "title": "Earliest Finish Time for Land and Water Rides I and II",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/earliest-finish-time-for-land-and-water-rides-i-and-ii/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Earliest%20Finish%20Time%20for%20Land%20and%20Water%20Rides%20I%20and%20II.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-16",
    "title": "Element Appearing More Than 25% In Sorted Array",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/element-appearing-more-than-25-in-sorted-array/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Element%20Appearing%20More%20Than%2025%25%20In%20Sorted%20Array.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-17",
    "title": "Factorials of large numbers",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/factorials-of-large-numbers/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Factorials%20of%20large%20numbers.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-18",
    "title": "Fair Candy Swap",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/fair-candy-swap/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Fair%20Candy%20Swap.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "lc150",
      "top50"
    ]
  },
  {
    "id": "prob-19",
    "title": "Find All Duplicates in an Array",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/find-all-duplicates-in-an-array/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Find%20All%20Duplicates%20in%20an%20Array.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-20",
    "title": "Find All Groups of Farmland",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/find-all-groups-of-farmland/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Find%20All%20Groups%20of%20Farmland.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-21",
    "title": "Find N Unique Integers Sum up to Zero",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/find-n-unique-integers-sum-up-to-zero/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Find%20N%20Unique%20Integers%20Sum%20up%20to%20Zero",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "top50"
    ]
  },
  {
    "id": "prob-22",
    "title": "Find Original Array From Doubled Array",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/find-original-array-from-doubled-array/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Find%20Original%20Array%20From%20Doubled%20Array.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-23",
    "title": "Find Triangular Sum of an Array",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/find-triangular-sum-of-an-array/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Find%20Triangular%20Sum%20of%20an%20Array.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "top50"
    ]
  },
  {
    "id": "prob-24",
    "title": "Find if Array Can Be Sorted",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/find-if-array-can-be-sorted/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Find%20if%20Array%20Can%20Be%20Sorted.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-25",
    "title": "Find the Duplicate Number",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/find-the-duplicate-number/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Find%20the%20Duplicate%20Number.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-26",
    "title": "Find the Maximum Length of Valid Subsequence I",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/find-the-maximum-length-of-valid-subsequence-i/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Find%20the%20Maximum%20Length%20of%20Valid%20Subsequence%20I.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-27",
    "title": "Find the Number of Ways to Place People I",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/find-the-number-of-ways-to-place-people-i/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Find%20the%20Number%20of%20Ways%20to%20Place%20People%20I.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-28",
    "title": "Find the Number of Ways to Place People II",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/find-the-number-of-ways-to-place-people-ii/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Find%20the%20Number%20of%20Ways%20to%20Place%20People%20II.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-29",
    "title": "Find the Prefix Common Array of Two Arrays",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/find-the-prefix-common-array-of-two-arrays/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Find%20the%20Prefix%20Common%20Array%20of%20Two%20Arrays.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-30",
    "title": "Find the Student that Will Replace the Chalk",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/find-the-student-that-will-replace-the-chalk/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Find%20the%20Student%20that%20Will%20Replace%20the%20Chalk.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-31",
    "title": "First Missing Positive",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/first-missing-positive/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/First%20Missing%20Positive.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-32",
    "title": "Group Anagrams",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/group-anagrams/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Group%20Anagrams.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-33",
    "title": "Group the People Given the Group Size They Belong To",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/group-the-people-given-the-group-size-they-belong-to/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Group%20the%20People%20Given%20the%20Group%20Size%20They%20Belong%20To.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-34",
    "title": "Jump Game III",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/jump-game-iii/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Jump%20Game%20III.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "lc150",
      "top50"
    ]
  },
  {
    "id": "prob-35",
    "title": "Jump Game IV",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/jump-game-iv/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Jump%20Game%20IV.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "lc150",
      "top50"
    ]
  },
  {
    "id": "prob-36",
    "title": "K closest elements",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/k-closest-elements/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/K%20closest%20elements",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-37",
    "title": "Kids With the Greatest Number of Candies",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/kids-with-the-greatest-number-of-candies/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Kids%20With%20the%20Greatest%20Number%20of%20Candies.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-38",
    "title": "Largest Number",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/largest-number/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Largest%20Number.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "lc150",
      "top50"
    ]
  },
  {
    "id": "prob-39",
    "title": "Largest Perimeter Triangle",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/largest-perimeter-triangle/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Largest%20Perimeter%20Triangle.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-40",
    "title": "Longest Square Streak in an Array",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/longest-square-streak-in-an-array/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Longest%20Square%20Streak%20in%20an%20Array.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-41",
    "title": "Longest Subarray With Maximum Bitwise AND",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/longest-subarray-with-maximum-bitwise-and/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Longest%20Subarray%20With%20Maximum%20Bitwise%20AND.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-42",
    "title": "Longest subarray with sum divisible by K",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/longest-subarray-with-sum-divisible-by-k/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Longest%20subarray%20with%20sum%20divisible%20by%20K.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "top50"
    ]
  },
  {
    "id": "prob-43",
    "title": "Majority Element",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/majority-element/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Majority%20Element%20(Moore's%20Voting).cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-44",
    "title": "Majority Element II",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/majority-element-ii/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Majority%20Element%20II.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-45",
    "title": "Make Lexicographically Smallest Array by Swapping Elements",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/make-lexicographically-smallest-array-by-swapping-elements/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Make%20Lexicographically%20Smallest%20Array%20by%20Swapping%20Elements.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-46",
    "title": "Max Chunks To Make Sorted II",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/max-chunks-to-make-sorted-ii/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Max%20Chunks%20To%20Make%20Sorted%20II.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-47",
    "title": "Max Chunks To Make Sorted",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/max-chunks-to-make-sorted/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Max%20Chunks%20To%20Make%20Sorted.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "top50"
    ]
  },
  {
    "id": "prob-48",
    "title": "Max Consecutive Ones II",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/max-consecutive-ones-ii/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Max%20Consecutive%20Ones%20II.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-49",
    "title": "Max Sum of a Pair With Equal Sum of Digits",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/max-sum-of-a-pair-with-equal-sum-of-digits/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Max%20Sum%20of%20a%20Pair%20With%20Equal%20Sum%20of%20Digits.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "top50"
    ]
  },
  {
    "id": "prob-50",
    "title": "Maximize Area of Square Hole in Grid",
    "stepId": "topic-sorting",
    "stepTitle": "Sorting Techniques",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximize-area-of-square-hole-in-grid/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Maximize%20Area%20of%20Square%20Hole%20in%20Grid.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-51",
    "title": "Apply Operations to Maximize Frequency Score",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/apply-operations-to-maximize-frequency-score/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Apply%20Operations%20to%20Maximize%20Frequency%20Score.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-52",
    "title": "Avoid Flood in The City",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/avoid-flood-in-the-city/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Avoid%20Flood%20in%20The%20City.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-53",
    "title": "Binary Search",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Easy",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/binary-search/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Binary%20Search.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "lc150",
      "top50"
    ]
  },
  {
    "id": "prob-54",
    "title": "Capacity To Ship Packages Within D Days",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Capacity%20To%20Ship%20Packages%20Within%20D%20Days.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "top50"
    ]
  },
  {
    "id": "prob-55",
    "title": "Count the Number of Fair Pairs",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/count-the-number-of-fair-pairs/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Count%20the%20Number%20of%20Fair%20Pairs.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-56",
    "title": "Find First and Last Position of Element in Sorted Array",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Find%20First%20and%20Last%20Position%20of%20Element%20in%20Sorted%20Array.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "striver",
      "lc150",
      "top50"
    ]
  },
  {
    "id": "prob-57",
    "title": "Find K Closest Elements",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/find-k-closest-elements/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Find%20K%20Closest%20Elements.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "top50"
    ]
  },
  {
    "id": "prob-58",
    "title": "Find K-th Smallest Pair Distance",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/find-k-th-smallest-pair-distance/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Find%20K-th%20Smallest%20Pair%20Distance.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "top50"
    ]
  },
  {
    "id": "prob-59",
    "title": "Find Minimum in Rotated Sorted Array II",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array-ii/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Find%20Minimum%20in%20Rotated%20Sorted%20Array%20II.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "lc150",
      "top50"
    ]
  },
  {
    "id": "prob-60",
    "title": "Find Minimum in Rotated Sorted Array",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Find%20Minimum%20in%20Rotated%20Sorted%20Array.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "lc150",
      "top50"
    ]
  },
  {
    "id": "prob-61",
    "title": "Find Smallest Letter Greater Than Target",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/find-smallest-letter-greater-than-target/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Find%20Smallest%20Letter%20Greater%20Than%20Target.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-62",
    "title": "Find in Mountain Array",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/find-in-mountain-array/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Find%20in%20Mountain%20Array.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "top50"
    ]
  },
  {
    "id": "prob-63",
    "title": "Find the Rotation Count in Rotated Sorted array",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/find-the-rotation-count-in-rotated-sorted-array/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Find%20the%20Rotation%20Count%20in%20Rotated%20Sorted%20array.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "top50"
    ]
  },
  {
    "id": "prob-64",
    "title": "Find the Safest Path in a Grid",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/find-the-safest-path-in-a-grid/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Find%20the%20Safest%20Path%20in%20a%20Grid.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-65",
    "title": "Find the Smallest Divisor Given a Threshold",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Find%20the%20Smallest%20Divisor%20Given%20a%20Threshold",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-66",
    "title": "Guess Number Higher or Lower",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/guess-number-higher-or-lower/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Guess%20Number%20Higher%20or%20Lower.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-67",
    "title": "House Robber IV",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/house-robber-iv/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/House%20Robber%20IV.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "lc150",
      "top50"
    ]
  },
  {
    "id": "prob-68",
    "title": "Koko Eating Bananas",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/koko-eating-bananas/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Koko%20Eating%20Bananas.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "top50"
    ]
  },
  {
    "id": "prob-69",
    "title": "Kth Missing Positive Number",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/kth-missing-positive-number/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Kth%20Missing%20Positive%20Number.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-70",
    "title": "Kth Smallest Product of Two Sorted Arrays",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/kth-smallest-product-of-two-sorted-arrays/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Kth%20Smallest%20Product%20of%20Two%20Sorted%20Arrays.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "top50"
    ]
  },
  {
    "id": "prob-71",
    "title": "Last Day Where You Can Still Cross",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/last-day-where-you-can-still-cross/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Last%20Day%20Where%20You%20Can%20Still%20Cross.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-72",
    "title": "Magnetic Force Between Two Balls",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/magnetic-force-between-two-balls/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Magnetic%20Force%20Between%20Two%20Balls.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-73",
    "title": "Maximize the Distance Between Points on a Square",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximize-the-distance-between-points-on-a-square/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Maximize%20the%20Distance%20Between%20Points%20on%20a%20Square.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-74",
    "title": "Maximize the Minimum Game Score",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximize-the-minimum-game-score/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Maximize%20the%20Minimum%20Game%20Score.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-75",
    "title": "Maximize the Minimum Powered City",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximize-the-minimum-powered-city/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Maximize%20the%20Minimum%20Powered%20City.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-76",
    "title": "Maximum Candies Allocated to K Children",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximum-candies-allocated-to-k-children/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Maximum%20Candies%20Allocated%20to%20K%20Children.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-77",
    "title": "Maximum Fruits Harvested After at Most K Steps",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximum-fruits-harvested-after-at-most-k-steps/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Maximum%20Fruits%20Harvested%20After%20at%20Most%20K%20Steps.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-78",
    "title": "Maximum Number of Tasks You Can Assign",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximum-number-of-tasks-you-can-assign/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Maximum%20Number%20of%20Tasks%20You%20Can%20Assign.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-79",
    "title": "Maximum Running Time of N Computers",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximum-running-time-of-n-computers/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Maximum%20Running%20Time%20of%20N%20Computers.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-80",
    "title": "Maximum Value at a Given Index in a Bounded Array",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximum-value-at-a-given-index-in-a-bounded-array/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Maximum%20Value%20at%20a%20Given%20Index%20in%20a%20Bounded%20Array.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-81",
    "title": "Median of Two Sorted Arrays",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/median-of-two-sorted-arrays/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Median%20of%20Two%20Sorted%20Arrays.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-82",
    "title": "Minimize Maximum of Array",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/minimize-maximum-of-array/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Minimize%20Maximum%20of%20Array.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-83",
    "title": "Minimize the Maximum Adjacent Element Difference",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/minimize-the-maximum-adjacent-element-difference/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Minimize%20the%20Maximum%20Adjacent%20Element%20Difference.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-84",
    "title": "Minimize the Maximum Difference of Pairs",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/minimize-the-maximum-difference-of-pairs/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Minimize%20the%20Maximum%20Difference%20of%20Pairs.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-85",
    "title": "Minimum Cost to Make Array Equal",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/minimum-cost-to-make-array-equal/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Minimum%20Cost%20to%20Make%20Array%20Equal.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-86",
    "title": "Minimum Initial Energy to Finish Tasks",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/minimum-initial-energy-to-finish-tasks/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Minimum%20Initial%20Energy%20to%20Finish%20Tasks.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-87",
    "title": "Minimum Limit of Balls in a Bag",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/minimum-limit-of-balls-in-a-bag/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Minimum%20Limit%20of%20Balls%20in%20a%20Bag.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-88",
    "title": "Minimum Number of Days to Make m Bouquets",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Minimum%20Number%20of%20Days%20to%20Make%20m%20Bouquets.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-89",
    "title": "Minimum Number of Seconds to Make Mountain Height Zero",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/minimum-number-of-seconds-to-make-mountain-height-zero/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Minimum%20Number%20of%20Seconds%20to%20Make%20Mountain%20Height%20Zero.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "top50"
    ]
  },
  {
    "id": "prob-90",
    "title": "Minimum Speed to Arrive on Time",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/minimum-speed-to-arrive-on-time/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Minimum%20Speed%20to%20Arrive%20on%20Time.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-91",
    "title": "Minimum Time to Complete Trips",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/minimum-time-to-complete-trips/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Minimum%20Time%20to%20Complete%20Trips.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-92",
    "title": "Minimum Time to Repair Cars",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/minimum-time-to-repair-cars/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Minimum%20Time%20to%20Repair%20Cars.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-93",
    "title": "Missing Number In Arithmetic Progression",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/missing-number-in-arithmetic-progression/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Missing%20Number%20In%20Arithmetic%20Progression",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-94",
    "title": "Most Beautiful Item for Each Query",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/most-beautiful-item-for-each-query/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Most%20Beautiful%20Item%20for%20Each%20Query.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-95",
    "title": "Most Profit Assigning Work",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/most-profit-assigning-work/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Most%20Profit%20Assigning%20Work.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-96",
    "title": "Number of Flowers in Full Bloom",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/number-of-flowers-in-full-bloom/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Number%20of%20Flowers%20in%20Full%20Bloom.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-97",
    "title": "Number of Matching Subsequences",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/number-of-matching-subsequences/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Number%20of%20Matching%20Subsequences.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-98",
    "title": "Peak Index in a Mountain Array",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/peak-index-in-a-mountain-array/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Peak%20Index%20in%20a%20Mountain%20Array.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "top50"
    ]
  },
  {
    "id": "prob-99",
    "title": "Search a 2D Matrix",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/search-a-2d-matrix/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Search%20a%202D%20Matrix.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "lc150"
    ]
  },
  {
    "id": "prob-100",
    "title": "Search in Rotated Sorted Array II",
    "stepId": "topic-searching",
    "stepTitle": "Searching & Binary Search",
    "subtopic": "High-Frequency",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/search-in-rotated-sorted-array-ii/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Arrays/Binary%20Search/Search%20in%20Rotated%20Sorted%20Array%20II.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "lc150",
      "top50"
    ]
  },
  {
    "id": "prob-101",
    "title": "Bag of Tokens",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/bag-of-tokens/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Bag%20of%20Tokens.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "top50"
    ]
  },
  {
    "id": "prob-102",
    "title": "Boats to Save People",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/boats-to-save-people/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Boats%20to%20Save%20People.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "lc150",
      "top50"
    ]
  },
  {
    "id": "prob-103",
    "title": "Break a Palindrome",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/break-a-palindrome/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Break%20a%20Palindrome.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-104",
    "title": "Broken Calculator",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/broken-calculator/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Broken%20Calculator.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "top50"
    ]
  },
  {
    "id": "prob-105",
    "title": "Candy",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/candy/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Candy.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "lc150",
      "top50"
    ]
  },
  {
    "id": "prob-106",
    "title": "Cinema Seat Allocation",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/cinema-seat-allocation/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Cinema%20Seat%20Allocation.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-107",
    "title": "Destroying Asteroids",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/destroying-asteroids/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Destroying%20Asteroids.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-108",
    "title": "Dota2 Senate",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/dota2-senate/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Dota2%20Senate.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "top50"
    ]
  },
  {
    "id": "prob-109",
    "title": "Earliest Possible Day of Full Bloom",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/earliest-possible-day-of-full-bloom/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Earliest%20Possible%20Day%20of%20Full%20Bloom.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-110",
    "title": "Earliest Second to Mark Indices I",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/earliest-second-to-mark-indices-i/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Earliest%20Second%20to%20Mark%20Indices%20I.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-111",
    "title": "Eliminate Maximum Number of Monsters",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/eliminate-maximum-number-of-monsters/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Eliminate%20Maximum%20Number%20of%20Monsters.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-112",
    "title": "Find Polygon With the Largest Perimeter",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/find-polygon-with-the-largest-perimeter/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Find%20Polygon%20With%20the%20Largest%20Perimeter.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-113",
    "title": "Find the Lexicographically Smallest Valid Sequence",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/find-the-lexicographically-smallest-valid-sequence/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Find%20the%20Lexicographically%20Smallest%20Valid%20Sequence.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-114",
    "title": "Find the Maximum Sum of Node Values",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/find-the-maximum-sum-of-node-values/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Find%20the%20Maximum%20Sum%20of%20Node%20Values.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-115",
    "title": "Find the Most Competitive Subsequence",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/find-the-most-competitive-subsequence/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Find%20the%20Most%20Competitive%20Subsequence",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-116",
    "title": "Fractional Knapsack",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://www.geeksforgeeks.org/problems/fractional-knapsack/1",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Fractional%20Knapsack.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "top50"
    ]
  },
  {
    "id": "prob-117",
    "title": "Gas Station",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/gas-station/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Gas%20Station.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "lc150",
      "top50"
    ]
  },
  {
    "id": "prob-118",
    "title": "Greatest Sum Divisible by Three",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/greatest-sum-divisible-by-three/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Greatest%20Sum%20Divisible%20by%20Three.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-119",
    "title": "Least Number of Unique Integers after K Removals",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/least-number-of-unique-integers-after-k-removals/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Least%20Number%20of%20Unique%20Integers%20after%20K%20Removals.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "top50"
    ]
  },
  {
    "id": "prob-120",
    "title": "Lexicographically Smallest Generated String",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/lexicographically-smallest-generated-string/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Lexicographically%20Smallest%20Generated%20String.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-121",
    "title": "Lexicographically Smallest Palindromic Permutation Greater Than Target",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/lexicographically-smallest-palindromic-permutation-greater-than-target/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Lexicographically%20Smallest%20Palindromic%20Permutation%20Greater%20Than%20Target.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-122",
    "title": "Lexicographically Smallest Permutation Greater Than Target",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/lexicographically-smallest-permutation-greater-than-target/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Lexicographically%20Smallest%20Permutation%20Greater%20Than%20Target.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-123",
    "title": "Longest Binary Subsequence Less Than or Equal to K",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/longest-binary-subsequence-less-than-or-equal-to-k/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Longest%20Binary%20Subsequence%20Less%20Than%20or%20Equal%20to%20K.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-124",
    "title": "Longest Palindrome by Concatenating Two Letter Words",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/longest-palindrome-by-concatenating-two-letter-words/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Longest%20Palindrome%20by%20Concatenating%20Two%20Letter%20Words.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-125",
    "title": "Max Difference You Can Get From Changing an Integer",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/max-difference-you-can-get-from-changing-an-integer/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Max%20Difference%20You%20Can%20Get%20From%20Changing%20an%20Integer.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-126",
    "title": "Maximize Happiness of Selected Children",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximize-happiness-of-selected-children/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Maximize%20Happiness%20of%20Selected%20Children.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-127",
    "title": "Maximize Subarrays After Removing One Conflicting Pair",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximize-subarrays-after-removing-one-conflicting-pair/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Maximize%20Subarrays%20After%20Removing%20One%20Conflicting%20Pair.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-128",
    "title": "Maximize Sum of Squares of Digits",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximize-sum-of-squares-of-digits/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Maximize%20Sum%20of%20Squares%20of%20Digits.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-129",
    "title": "Maximum 69 Number",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximum-69-number/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Maximum%2069%20Number.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-130",
    "title": "Maximum Average Pass Ratio",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximum-average-pass-ratio/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Maximum%20Average%20Pass%20Ratio.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-131",
    "title": "Maximum Bags With Full Capacity of Rocks",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximum-bags-with-full-capacity-of-rocks/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Maximum%20Bags%20With%20Full%20Capacity%20of%20Rocks.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-132",
    "title": "Maximum Building Height",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximum-building-height/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Maximum%20Building%20Height.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-133",
    "title": "Maximum Distance in Arrays",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximum-distance-in-arrays/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Maximum%20Distance%20in%20Arrays.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-134",
    "title": "Maximum Element After Decreasing and Rearranging",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximum-element-after-decreasing-and-rearranging/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Maximum%20Element%20After%20Decreasing%20and%20Rearranging.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-135",
    "title": "Maximum Ice Cream Bars",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximum-ice-cream-bars/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Maximum%20Ice%20Cream%20Bars.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-136",
    "title": "Maximum Manhattan Distance After K Changes",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximum-manhattan-distance-after-k-changes/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Maximum%20Manhattan%20Distance%20After%20K%20Changes.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-137",
    "title": "Maximum Nesting Depth of Two Valid Parentheses Strings",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximum-nesting-depth-of-two-valid-parentheses-strings/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Maximum%20Nesting%20Depth%20of%20Two%20Valid%20Parentheses%20Strings.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "top50"
    ]
  },
  {
    "id": "prob-138",
    "title": "Maximum Number of Coins You Can Get",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximum-number-of-coins-you-can-get/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Maximum%20Number%20of%20Coins%20You%20Can%20Get.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-139",
    "title": "Maximum Number of Distinct Elements After Operations",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximum-number-of-distinct-elements-after-operations/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Maximum%20Number%20of%20Distinct%20Elements%20After%20Operations.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-140",
    "title": "Maximum Number of Integers to Choose From a Range I",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximum-number-of-integers-to-choose-from-a-range-i/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Maximum%20Number%20of%20Integers%20to%20Choose%20From%20a%20Range%20I.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-141",
    "title": "Maximum Number of Non-Overlapping Substrings",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximum-number-of-non-overlapping-substrings/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Maximum%20Number%20of%20Non-Overlapping%20Substrings.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "striver",
      "top50"
    ]
  },
  {
    "id": "prob-142",
    "title": "Maximum Number of Operations to Move Ones to the End",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximum-number-of-operations-to-move-ones-to-the-end/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Maximum%20Number%20of%20Operations%20to%20Move%20Ones%20to%20the%20End.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-143",
    "title": "Maximum Score of a Good Subarray",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximum-score-of-a-good-subarray/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Maximum%20Score%20of%20a%20Good%20Subarray.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-144",
    "title": "Maximum_Performance_of_a_Team",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximumperformanceofateam/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Maximum_Performance_of_a_Team.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-145",
    "title": "Min Swaps to Make Palindrome",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/min-swaps-to-make-palindrome/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Min%20Swaps%20to%20Make%20Palindrome%20(Distorted%20Palindrome)",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-146",
    "title": "Minimum Cost for Cutting Cake I - II",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/minimum-cost-for-cutting-cake-i---ii/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Minimum%20Cost%20for%20Cutting%20Cake%20I%20-%20II.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-147",
    "title": "Minimum Cost to Acquire Required Items",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/minimum-cost-to-acquire-required-items/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Minimum%20Cost%20to%20Acquire%20Required%20Items.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-148",
    "title": "Minimum Deletion Cost to Avoid Repeating Letters",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/minimum-deletion-cost-to-avoid-repeating-letters/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Minimum%20Deletion%20Cost%20to%20Avoid%20Repeating%20Letters.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-149",
    "title": "Minimum Deletions to Make Character Frequencies Unique",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/minimum-deletions-to-make-character-frequencies-unique/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Minimum%20Deletions%20to%20Make%20Character%20Frequencies%20Unique.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-150",
    "title": "Minimum Deletions to Make String K-Special",
    "stepId": "topic-greedy",
    "stepTitle": "Greedy Algorithms",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/minimum-deletions-to-make-string-k-special/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Greedy/Minimum%20Deletions%20to%20Make%20String%20K-Special.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-151",
    "title": "24 Game",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/24-game/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/24%20Game.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-152",
    "title": "All Unique Permutations of an array",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/all-unique-permutations-of-an-array/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/All%20Unique%20Permutations%20of%20an%20array.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "lc150",
      "top50"
    ]
  },
  {
    "id": "prob-153",
    "title": "Beautiful Arrangement",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/beautiful-arrangement/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Beautiful%20Arrangement",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-154",
    "title": "Combination Sum",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/combination-sum/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Combination%20Sum%20(Method-1)",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "lc150",
      "top50"
    ]
  },
  {
    "id": "prob-155",
    "title": "Combination Sum",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/combination-sum/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Combination%20Sum%20(Method-2)",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "lc150",
      "top50"
    ]
  },
  {
    "id": "prob-156",
    "title": "Combination Sum II",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/combination-sum-ii/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Combination%20Sum%20II.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "lc150",
      "top50"
    ]
  },
  {
    "id": "prob-157",
    "title": "Combination Sum III",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/combination-sum-iii/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Combination%20Sum%20III.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "lc150",
      "top50"
    ]
  },
  {
    "id": "prob-158",
    "title": "Combination Sum IV",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/combination-sum-iv/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Combination%20Sum%20IV.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "lc150",
      "top50"
    ]
  },
  {
    "id": "prob-159",
    "title": "Combinations",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/combinations/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Combinations.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "lc150",
      "top50"
    ]
  },
  {
    "id": "prob-160",
    "title": "Construct the Lexicographically Largest Valid Sequence",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/construct-the-lexicographically-largest-valid-sequence/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Construct%20the%20Lexicographically%20Largest%20Valid%20Sequence.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-161",
    "title": "Count Sorted Vowel Strings",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/count-sorted-vowel-strings/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Count%20Sorted%20Vowel%20Strings",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-162",
    "title": "Expression Add Operators",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/expression-add-operators/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Expression%20Add%20Operators.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-163",
    "title": "Fair Distribution of Cookies",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/fair-distribution-of-cookies/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Fair%20Distribution%20of%20Cookies.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-164",
    "title": "Find the Minimum Cost Array Permutation",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/find-the-minimum-cost-array-permutation/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Find%20the%20Minimum%20Cost%20Array%20Permutation.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-165",
    "title": "Generate Parentheses )",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/generate-parentheses/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Generate%20Parentheses%20(O(n*2%5En))",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "lc150",
      "top50"
    ]
  },
  {
    "id": "prob-166",
    "title": "Generate Parentheses",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/generate-parentheses/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Generate%20Parentheses.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "lc150",
      "top50"
    ]
  },
  {
    "id": "prob-167",
    "title": "Letter Case Permutation",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/letter-case-permutation/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Letter%20Case%20Permutation%20(2%20approaches)",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-168",
    "title": "Letter Combinations of a Phone Number",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/letter-combinations-of-a-phone-number/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Letter%20Combinations%20of%20a%20Phone%20Number.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "lc150",
      "top50"
    ]
  },
  {
    "id": "prob-169",
    "title": "Letter Tile Possibilities",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/letter-tile-possibilities/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Letter%20Tile%20Possibilities.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-170",
    "title": "Longest Subsequence Repeated k Times",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/longest-subsequence-repeated-k-times/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Longest%20Subsequence%20Repeated%20k%20Times.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-171",
    "title": "Matchsticks to Square",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/matchsticks-to-square/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Matchsticks%20to%20Square.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-172",
    "title": "Maximum Number of Achievable Transfer Requests",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximum-number-of-achievable-transfer-requests/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Maximum%20Number%20of%20Achievable%20Transfer%20Requests.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-173",
    "title": "Maximum Score Words Formed by Letters",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximum-score-words-formed-by-letters/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Maximum%20Score%20Words%20Formed%20by%20Letters.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-174",
    "title": "N-Queens",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/n-queens/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/N-Queens.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "lc150",
      "top50"
    ]
  },
  {
    "id": "prob-175",
    "title": "N-Queens_II",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/n-queensii/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/N-Queens_II.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "lc150",
      "top50"
    ]
  },
  {
    "id": "prob-176",
    "title": "Non-decreasing Subsequences",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/non-decreasing-subsequences/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Non-decreasing%20Subsequences.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-177",
    "title": "Palindrome Partitioning",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/palindrome-partitioning/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Palindrome%20Partitioning.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "striver"
    ]
  },
  {
    "id": "prob-178",
    "title": "Partition to K Equal Sum Subsets",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/partition-to-k-equal-sum-subsets/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Partition%20to%20K%20Equal%20Sum%20Subsets.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "striver"
    ]
  },
  {
    "id": "prob-179",
    "title": "Path with Maximum Gold",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/path-with-maximum-gold/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Path%20with%20Maximum%20Gold.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-180",
    "title": "Permutation with Case Change",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/permutation-with-case-change/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Permutation%20with%20Case%20Change%20(2%20approaches)",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-181",
    "title": "Permutation with Spaces",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/permutation-with-spaces/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Permutation%20with%20Spaces%20(2%20Approaches)",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-182",
    "title": "Permutations II",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/permutations-ii/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Permutations%20II.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "lc150"
    ]
  },
  {
    "id": "prob-183",
    "title": "Permutations",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/permutations/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Permutations.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "lc150"
    ]
  },
  {
    "id": "prob-184",
    "title": "Pyramid Transition Matrix",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/pyramid-transition-matrix/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Pyramid%20Transition%20Matrix.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-185",
    "title": "Remove Invalid Parentheses",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/remove-invalid-parentheses/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Remove%20Invalid%20Parentheses.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon"
    ]
  },
  {
    "id": "prob-186",
    "title": "Sequential Digits",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/sequential-digits/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Sequential%20Digits.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-187",
    "title": "Split a String Into the Max Number of Unique Substrings",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/split-a-string-into-the-max-number-of-unique-substrings/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Split%20a%20String%20Into%20the%20Max%20Number%20of%20Unique%20Substrings.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-188",
    "title": "Subsets II",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/subsets-ii/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Subsets%20II.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "striver"
    ]
  },
  {
    "id": "prob-189",
    "title": "Sudoku Solver",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/sudoku-solver/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Sudoku%20Solver.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "top50"
    ]
  },
  {
    "id": "prob-190",
    "title": "The Number of Beautiful Subsets",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/the-number-of-beautiful-subsets/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/The%20Number%20of%20Beautiful%20Subsets.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "striver"
    ]
  },
  {
    "id": "prob-191",
    "title": "The k-th Lexicographical String of All Happy Strings of Length n",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/the-k-th-lexicographical-string-of-all-happy-strings-of-length-n/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/The%20k-th%20Lexicographical%20String%20of%20All%20Happy%20Strings%20of%20Length%20n.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-192",
    "title": "Tug_Of_War",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/tugofwar/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Tug_Of_War.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-193",
    "title": "Unique Paths III",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/unique-paths-iii/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Unique%20Paths%20III.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "lc150"
    ]
  },
  {
    "id": "prob-194",
    "title": "Word Break II",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/word-break-ii/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Word%20Break%20II.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "lc150"
    ]
  },
  {
    "id": "prob-195",
    "title": "Word Search",
    "stepId": "topic-backtracking",
    "stepTitle": "Recursion & Backtracking",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/word-search/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/Backtracking/Word%20Search.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "lc150",
      "top50"
    ]
  },
  {
    "id": "prob-196",
    "title": "0 - 1 Knapsack Problem BottomUp",
    "stepId": "topic-knapsack",
    "stepTitle": "Knapsack Series",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://www.geeksforgeeks.org/problems/0---1-knapsack-problem-bottomup/1",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Knapsack%20Series/0%20-%201%20Knapsack%20Problem%20BottomUp.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver"
    ]
  },
  {
    "id": "prob-197",
    "title": "0 - 1 Knapsack Problem Recursive",
    "stepId": "topic-knapsack",
    "stepTitle": "Knapsack Series",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://www.geeksforgeeks.org/problems/0---1-knapsack-problem-recursive/1",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Knapsack%20Series/0%20-%201%20Knapsack%20Problem%20Recursive.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver"
    ]
  },
  {
    "id": "prob-198",
    "title": "0 - 1 Knapsack Problem Space Optimised",
    "stepId": "topic-knapsack",
    "stepTitle": "Knapsack Series",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://www.geeksforgeeks.org/problems/0---1-knapsack-problem-space-optimised/1",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Knapsack%20Series/0%20-%201%20Knapsack%20Problem%20Space%20Optimised.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver"
    ]
  },
  {
    "id": "prob-199",
    "title": "Count Subsets with Sum",
    "stepId": "topic-knapsack",
    "stepTitle": "Knapsack Series",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/count-subsets-with-sum/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Knapsack%20Series/Count%20Subsets%20with%20Sum.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "striver",
      "top50"
    ]
  },
  {
    "id": "prob-200",
    "title": "Fractional Knapsack",
    "stepId": "topic-knapsack",
    "stepTitle": "Knapsack Series",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://www.geeksforgeeks.org/problems/fractional-knapsack/1",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Knapsack%20Series/Fractional%20Knapsack.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "top50"
    ]
  },
  {
    "id": "prob-201",
    "title": "Maximum Number of Items From Sale I",
    "stepId": "topic-knapsack",
    "stepTitle": "Knapsack Series",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximum-number-of-items-from-sale-i/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Knapsack%20Series/Maximum%20Number%20of%20Items%20From%20Sale%20I.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-202",
    "title": "Partition Equal Subset Sum",
    "stepId": "topic-knapsack",
    "stepTitle": "Knapsack Series",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://www.geeksforgeeks.org/problems/partition-equal-subset-sum/1",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Knapsack%20Series/Partition%20Equal%20Subset%20Sum%20(Bottom%20UP%20&%20Memo).cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "lc150",
      "top50"
    ]
  },
  {
    "id": "prob-203",
    "title": "Partitions with Given Difference",
    "stepId": "topic-knapsack",
    "stepTitle": "Knapsack Series",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/partitions-with-given-difference/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Knapsack%20Series/Partitions%20with%20Given%20Difference.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "striver",
      "top50"
    ]
  },
  {
    "id": "prob-204",
    "title": "Subset Sum Problem",
    "stepId": "topic-knapsack",
    "stepTitle": "Knapsack Series",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://www.geeksforgeeks.org/problems/subset-sum-problem/1",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Knapsack%20Series/Subset%20Sum%20Problem.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "top50"
    ]
  },
  {
    "id": "prob-205",
    "title": "Target Sum",
    "stepId": "topic-knapsack",
    "stepTitle": "Knapsack Series",
    "subtopic": "High-Frequency",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/target-sum/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Knapsack%20Series/Target%20Sum.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "top50"
    ]
  },
  {
    "id": "prob-dp-206",
    "title": "Climbing Stairs",
    "stepId": "topic-dp",
    "stepTitle": "Dynamic Programming",
    "subtopic": "Core Patterns",
    "difficulty": "Easy",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/climbing-stairs/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Climbing%20Stairs.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "lc150",
      "top50"
    ]
  },
  {
    "id": "prob-dp-207",
    "title": "House Robber",
    "stepId": "topic-dp",
    "stepTitle": "Dynamic Programming",
    "subtopic": "Core Patterns",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/house-robber/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/House%20Robber.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "lc150",
      "top50"
    ]
  },
  {
    "id": "prob-dp-208",
    "title": "House Robber III",
    "stepId": "topic-dp",
    "stepTitle": "Dynamic Programming",
    "subtopic": "Core Patterns",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/house-robber-iii/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/House%20Robber%20III.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "lc150",
      "top50"
    ]
  },
  {
    "id": "prob-dp-209",
    "title": "Longest Common Subsequence",
    "stepId": "topic-dp",
    "stepTitle": "Dynamic Programming",
    "subtopic": "Core Patterns",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/longest-common-subsequence/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Longest%20Common%20Subsequence.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "top50"
    ]
  },
  {
    "id": "prob-dp-210",
    "title": "Longest Palindromic Subsequence",
    "stepId": "topic-dp",
    "stepTitle": "Dynamic Programming",
    "subtopic": "Core Patterns",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/longest-palindromic-subsequence/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Longest%20Palindromic%20Subsequence.cpp",
    "isOverallTop50": true,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "top50"
    ]
  },
  {
    "id": "prob-dp-211",
    "title": "Edit Distance",
    "stepId": "topic-dp",
    "stepTitle": "Dynamic Programming",
    "subtopic": "Core Patterns",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/edit-distance/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Edit%20Distance.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "lc150"
    ]
  },
  {
    "id": "prob-dp-212",
    "title": "Burst Balloons",
    "stepId": "topic-dp",
    "stepTitle": "Dynamic Programming",
    "subtopic": "Core Patterns",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/burst-balloons/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Burst%20Balloons.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver"
    ]
  },
  {
    "id": "prob-dp-213",
    "title": "Matrix Chain Multiplication",
    "stepId": "topic-dp",
    "stepTitle": "Dynamic Programming",
    "subtopic": "Core Patterns",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://www.geeksforgeeks.org/problems/matrix-chain-multiplication0303/1",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Matrix%20Chain%20Multiplication%20(3%20approaches)",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver"
    ]
  },
  {
    "id": "prob-dp-214",
    "title": "Best Time to Buy and Sell Stock with Cooldown",
    "stepId": "topic-dp",
    "stepTitle": "Dynamic Programming",
    "subtopic": "Core Patterns",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Best%20Time%20to%20Buy%20and%20Sell%20Stock%20with%20Cooldown.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon"
    ]
  },
  {
    "id": "prob-dp-215",
    "title": "01 Matrix",
    "stepId": "topic-dp",
    "stepTitle": "Dynamic Programming",
    "subtopic": "Core Patterns",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/01-matrix/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/01%20Matrix.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon"
    ]
  },
  {
    "id": "prob-dp-216",
    "title": "Coin Change II",
    "stepId": "topic-dp",
    "stepTitle": "Dynamic Programming",
    "subtopic": "Core Patterns",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/coin-change-ii/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Coin%20Change%20II.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "striver",
      "lc150"
    ]
  },
  {
    "id": "prob-dp-217",
    "title": "Coin_Change_",
    "stepId": "topic-dp",
    "stepTitle": "Dynamic Programming",
    "subtopic": "Core Patterns",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/coinchange/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Coin_Change_(3%20Approaches).cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-dp-218",
    "title": "Constrained Subsequence Sum",
    "stepId": "topic-dp",
    "stepTitle": "Dynamic Programming",
    "subtopic": "Core Patterns",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/constrained-subsequence-sum/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Constrained%20Subsequence%20Sum.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-dp-219",
    "title": "Distinct Subsequences",
    "stepId": "topic-dp",
    "stepTitle": "Dynamic Programming",
    "subtopic": "Core Patterns",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/distinct-subsequences/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Distinct%20Subsequences.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-dp-220",
    "title": "Minimum Path Sum",
    "stepId": "topic-dp",
    "stepTitle": "Dynamic Programming",
    "subtopic": "Core Patterns",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/minimum-path-sum/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Minimum%20Path%20Sum.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "striver"
    ]
  },
  {
    "id": "prob-dp-221",
    "title": "Minimum Falling Path Sum",
    "stepId": "topic-dp",
    "stepTitle": "Dynamic Programming",
    "subtopic": "Core Patterns",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/minimum-falling-path-sum/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Minimum%20Falling%20Path%20Sum.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-dp-222",
    "title": "Partition Array for Maximum Sum",
    "stepId": "topic-dp",
    "stepTitle": "Dynamic Programming",
    "subtopic": "Core Patterns",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/partition-array-for-maximum-sum/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Partition%20Array%20for%20Maximum%20Sum.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-dp-223",
    "title": "Word Break",
    "stepId": "topic-dp",
    "stepTitle": "Dynamic Programming",
    "subtopic": "Core Patterns",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/word-break/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Word%20Break.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "lc150"
    ]
  },
  {
    "id": "prob-dp-224",
    "title": "Decode Ways",
    "stepId": "topic-dp",
    "stepTitle": "Dynamic Programming",
    "subtopic": "Core Patterns",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/decode-ways/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Decode%20Ways.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon"
    ]
  },
  {
    "id": "prob-dp-225",
    "title": "Maximal Square",
    "stepId": "topic-dp",
    "stepTitle": "Dynamic Programming",
    "subtopic": "Core Patterns",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/maximal-square/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Maximal%20Square.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-dp-226",
    "title": "Unique Paths",
    "stepId": "topic-dp",
    "stepTitle": "Dynamic Programming",
    "subtopic": "Core Patterns",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/unique-paths/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Unique%20Paths.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "lc150"
    ]
  },
  {
    "id": "prob-dp-227",
    "title": "Unique Paths II",
    "stepId": "topic-dp",
    "stepTitle": "Dynamic Programming",
    "subtopic": "Core Patterns",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/unique-paths-ii/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Unique%20Paths%20II.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon",
      "lc150"
    ]
  },
  {
    "id": "prob-dp-228",
    "title": "Dungeon Game",
    "stepId": "topic-dp",
    "stepTitle": "Dynamic Programming",
    "subtopic": "Core Patterns",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/dungeon-game/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Dungeon%20Game.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "amazon"
    ]
  },
  {
    "id": "prob-dp-229",
    "title": "Regular Expression Matching",
    "stepId": "topic-dp",
    "stepTitle": "Dynamic Programming",
    "subtopic": "Core Patterns",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/regular-expression-matching/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Regular%20Expression%20Matching.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-dp-230",
    "title": "Wildcard Matching",
    "stepId": "topic-dp",
    "stepTitle": "Dynamic Programming",
    "subtopic": "Core Patterns",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/wildcard-matching/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Wildcard%20Matching.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-dp-231",
    "title": "Palindrome Partitioning II",
    "stepId": "topic-dp",
    "stepTitle": "Dynamic Programming",
    "subtopic": "Core Patterns",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/palindrome-partitioning-ii/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Palindrome%20Partitioning%20II.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar",
      "striver"
    ]
  },
  {
    "id": "prob-dp-232",
    "title": "Perfect Squares",
    "stepId": "topic-dp",
    "stepTitle": "Dynamic Programming",
    "subtopic": "Core Patterns",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/perfect-squares/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Perfect%20Squares.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-dp-233",
    "title": "Integer Break",
    "stepId": "topic-dp",
    "stepTitle": "Dynamic Programming",
    "subtopic": "Core Patterns",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/integer-break/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Integer%20Break.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-dp-234",
    "title": "Champagne Tower",
    "stepId": "topic-dp",
    "stepTitle": "Dynamic Programming",
    "subtopic": "Core Patterns",
    "difficulty": "Medium",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/champagne-tower/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Champagne%20Tower.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  },
  {
    "id": "prob-dp-235",
    "title": "Cherry Pickup II",
    "stepId": "topic-dp",
    "stepTitle": "Dynamic Programming",
    "subtopic": "Core Patterns",
    "difficulty": "Hard",
    "source": "Mazhar_Repo",
    "url": "https://leetcode.com/problems/cherry-pickup-ii/",
    "mazharPath": "https://github.com/MAZHARMIK/Interview_DS_Algo/blob/master/DP/Cherry%20Pickup%20II.cpp",
    "isOverallTop50": false,
    "status": "todo",
    "notes": "",
    "tags": [
      "mazhar"
    ]
  }
];

export const INITIAL_DEADLINES: Deadline[] = [
  {
    id: 'd-1',
    title: 'DAA & ML Practical Lab Exams',
    date: '2026-12-04',
    badge: 'In 6 Days',
    type: 'academic',
    daysLeft: 6
  },
  {
    id: 'd-2',
    title: 'CNT & Cloud Viva Voce Clearance',
    date: '2026-12-09',
    badge: 'In 11 Days',
    type: 'academic',
    daysLeft: 11
  },
  {
    id: 'd-3',
    title: 'Phase 2: 8+ Hour SDE Lockdown Switch',
    date: '2026-12-12',
    badge: 'In 14 Days',
    type: 'transition',
    daysLeft: 14
  },
  {
    id: 'd-4',
    title: 'Amazon & Tier-1 Placement OA Window',
    date: '2027-02-18',
    badge: 'In 82 Days',
    type: 'target',
    daysLeft: 82
  }
];

export const INITIAL_TASKS: DailyTask[] = [
  {
    id: 't-1',
    title: 'Pattern 1: LeetCode #1 (Two Sum) — Hash Map complement lookup ($O(N)$)',
    category: 'dsa_quota',
    completed: false,
    priority: 'high',
    createdAt: '2026-11-29'
  },
  {
    id: 't-2',
    title: 'Pattern 1: LeetCode #242 (Valid Anagram) — Frequency Array / Hash Map count',
    category: 'dsa_quota',
    completed: false,
    priority: 'high',
    createdAt: '2026-11-29'
  },
  {
    id: 't-3',
    title: 'Pattern 1 Baseline: LeetCode #217 (Contains Duplicate) — Hash Set lookup ($O(N)$)',
    category: 'dsa_quota',
    completed: false,
    priority: 'normal',
    createdAt: '2026-11-29'
  },
  {
    id: 't-4',
    title: 'Academic / DAA Lab: Master Theorem & Recurrence Trees Viva review',
    category: 'academic_bridge',
    completed: false,
    priority: 'high',
    createdAt: '2026-11-29'
  }
];

export const INITIAL_OPPORTUNITIES: OpportunityItem[] = [
  {
    id: 'opp-1',
    title: 'Smart India Hackathon (SIH 2026)',
    category: 'hackathon',
    platform: 'unstop',
    stage: 'round_1',
    stageLabel: 'Idea PPT Submission',
    deadlineDate: '2026-12-02',
    deadlineTime: '23:59',
    deadlineLabel: 'Idea Deck Upload',
    eventDate: '2026-12-18',
    eventTimingLabel: '36-Hour Hackathon Finale',
    teamName: 'Team NeuralForge (Lead)',
    submissionUrl: 'https://canva.com/design/sih-deck-neuralforge',
    portalUrl: 'https://unstop.com/hackathons/smart-india-hackathon',
    notes: 'Problem Statement: AI-driven crop disease detection with edge inference. 5 slides: Architecture, Dataset, Model, SLA, Impact.',
    priority: 'high',
    createdAt: '2026-11-20'
  },
  {
    id: 'opp-2',
    title: 'Kaggle: "Name That LLM" Competition',
    category: 'competition',
    platform: 'kaggle',
    stage: 'round_1',
    stageLabel: 'Baseline Model Submission',
    deadlineDate: '2026-12-10',
    deadlineTime: '23:59',
    deadlineLabel: 'Pipeline Finalization',
    eventDate: '2026-12-15',
    teamName: 'Solo Builder',
    submissionUrl: 'https://kaggle.com/competitions/name-that-llm',
    notes: 'TF-IDF + DeBERTa embeddings ensemble. Metric: Multi-class log loss. Baseline test score: 0.82.',
    priority: 'high',
    createdAt: '2026-11-22'
  },
  {
    id: 'opp-3',
    title: 'DAA & Machine Learning Lab Practical Viva',
    category: 'academic',
    platform: 'college',
    stage: 'finale',
    stageLabel: 'Viva Voce & Code Run',
    deadlineDate: '2026-12-04',
    deadlineTime: '14:00',
    deadlineLabel: 'Faculty Sign-Off & Lab Exam',
    eventDate: '2026-12-04',
    eventStartTime: '14:00',
    eventEndTime: '17:00',
    eventTimingLabel: '02:00 PM – 05:00 PM',
    notes: 'VIT Pune Dept CSE. Syllabus: Recurrence trees, Master theorem, 0-1 Knapsack in C++, Decision trees & SVM in scikit-learn.',
    priority: 'high',
    createdAt: '2026-11-24'
  },
  {
    id: 'opp-4',
    title: 'AWS Student Community Day & GenAI Workshop',
    category: 'workshop',
    platform: 'google_form',
    stage: 'registered',
    stageLabel: 'Entry Pass Confirmed',
    deadlineDate: '2026-12-11',
    deadlineTime: '23:59',
    deadlineLabel: 'Registration Closes',
    eventDate: '2026-12-13',
    eventStartTime: '10:00',
    eventEndTime: '16:00',
    eventTimingLabel: '10:00 AM – 04:00 PM',
    notes: 'Hands-on Amazon Bedrock & Serverless architecture deep-dive. Ticket booked.',
    priority: 'normal',
    createdAt: '2026-11-25'
  },
  {
    id: 'opp-5',
    title: 'Codeforces Round (Div. 2 / 3) Weekly Contest',
    category: 'competition',
    platform: 'other',
    stage: 'registered',
    stageLabel: 'Live OA Simulation',
    deadlineDate: '2026-11-29',
    deadlineTime: '20:00',
    deadlineLabel: 'Contest Start',
    eventDate: '2026-11-29',
    eventStartTime: '20:00',
    eventEndTime: '22:15',
    eventTimingLabel: '08:00 PM – 10:15 PM',
    notes: 'Target: Solve problems A, B, C under 60 mins without syntax penalties.',
    priority: 'normal',
    createdAt: '2026-11-27'
  }
];
