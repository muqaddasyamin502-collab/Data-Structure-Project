#include "algoverse/algorithms.hpp"
#include <algorithm>

namespace algoverse {
std::vector<int> breadth_first_search(const Graph& graph, int start) {
  std::vector<int> order; std::vector<bool> visited(graph.size()); std::queue<int> pending;
  if (start < 0 || start >= static_cast<int>(graph.size())) return order;
  visited[start] = true; pending.push(start);
  while (!pending.empty()) { int node=pending.front(); pending.pop(); order.push_back(node); for (auto edge: graph[node]) if (!visited[edge.to]) { visited[edge.to]=true; pending.push(edge.to); } }
  return order;
}
std::vector<int> depth_first_search(const Graph& graph, int start) {
  std::vector<int> order; std::vector<bool> visited(graph.size());
  std::function<void(int)> visit = [&](int node) { if (node<0 || node>=static_cast<int>(graph.size()) || visited[node]) return; visited[node]=true; order.push_back(node); for(auto edge:graph[node]) visit(edge.to); };
  visit(start); return order;
}
std::vector<int> dijkstra(const Graph& graph, int start) {
  const int inf=std::numeric_limits<int>::max(); std::vector<int> distance(graph.size(), inf); using State=std::pair<int,int>; std::priority_queue<State,std::vector<State>,std::greater<State>> pending;
  if(start<0 || start>=static_cast<int>(graph.size())) return distance; distance[start]=0; pending.push({0,start});
  while(!pending.empty()){auto [cost,node]=pending.top();pending.pop();if(cost!=distance[node])continue;for(auto edge:graph[node])if(cost+edge.weight<distance[edge.to]){distance[edge.to]=cost+edge.weight;pending.push({distance[edge.to],edge.to});}}
  return distance;
}
int binary_search(const std::vector<int>& sorted, int target) { int left=0,right=static_cast<int>(sorted.size())-1; while(left<=right){int middle=left+(right-left)/2;if(sorted[middle]==target)return middle;if(sorted[middle]<target)left=middle+1;else right=middle-1;}return -1; }
void merge_sort(std::vector<int>& values) { std::stable_sort(values.begin(), values.end()); }
}
