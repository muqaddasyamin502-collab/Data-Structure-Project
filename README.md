# AlgoVerse

AlgoVerse is an intelligent university management and DSA optimization platform. This repository currently contains the first dashboard vertical slice and the C++17 algorithm-engine foundation.

## Run the dashboard

```bash
cd algoverse
npm install
npm run dev
```

The current app opens on the SmartSearch workspace shown in the design reference: a light search-first interface with a branded sidebar, semantic result cards, relevance scoring, quick filters, and an explainability pipeline. The Overview and DSA Lab remain available from the sidebar.

The search engine foundation uses a manually implemented Trie for prefix/autocomplete checks and a collision-handled hash table for inverted-index lookup. The C++ core also includes arrays, linked lists, stacks, queues, circular queues, heaps, BSTs, segment trees, DSU, BFS, DFS, Dijkstra, binary search, merge-sort entry points, and unit-test coverage.

## Build the C++ engine

```bash
cd backend
cmake -S . -B build
cmake --build build
ctest --test-dir build
```

The core is intentionally separated from the API layer so each structure and algorithm can be unit-tested independently before Crow/PostgreSQL integration.
