#include "algoverse/algorithms.hpp"
#include "algoverse/structures.hpp"
#include "algoverse/search_engine.hpp"
#include <cassert>

int main() {
  algoverse::DynamicArray<int> values; values.push_back(4); values.push_back(8); assert(values[1] == 8);
  algoverse::SinglyLinkedList<int> list; list.push_front(7); list.push_front(3); assert(list.contains(7)); assert(list.remove(3));
  algoverse::Queue<int> queue; queue.enqueue(2); queue.enqueue(5); assert(queue.dequeue()==2);
  algoverse::CircularQueue<int> circular(2); circular.enqueue(1); circular.enqueue(4); assert(circular.full()); assert(circular.dequeue()==1);
  algoverse::MinHeap heap; heap.push(9); heap.push(2); heap.push(5); assert(heap.pop()==2);
  algoverse::BinarySearchTree tree; tree.insert(8); tree.insert(3); tree.insert(11); assert(tree.contains(3));
  algoverse::SegmentTree sums({2,4,6,8}); assert(sums.range_sum(1,3)==18);
  algoverse::DisjointSetUnion sets(4); sets.unite(0, 1); assert(sets.connected(0, 1));
  algoverse::Graph graph(4); graph[0]={{1,2},{2,5}}; graph[1]={{3,1}}; graph[2]={{3,1}};
  assert(algoverse::breadth_first_search(graph,0).size()==4); assert(algoverse::dijkstra(graph,0)[3]==3); assert(algoverse::binary_search({1,3,5,8},5)==2);
  algoverse::SearchIndex index; index.add_document({42,"Graph Lab","Dijkstra graph algorithms"}); assert(index.exact_search("dijkstra").front()==42); assert(index.can_autocomplete("gra"));
  return 0;
}
