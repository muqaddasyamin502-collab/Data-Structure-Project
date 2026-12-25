#pragma once

#include <functional>
#include <limits>
#include <queue>
#include <utility>
#include <vector>

namespace algoverse {

struct WeightedEdge { int to; int weight; };
using Graph = std::vector<std::vector<WeightedEdge>>;

std::vector<int> breadth_first_search(const Graph& graph, int start);
std::vector<int> depth_first_search(const Graph& graph, int start);
std::vector<int> dijkstra(const Graph& graph, int start);
int binary_search(const std::vector<int>& sorted, int target);
void merge_sort(std::vector<int>& values);

} // namespace algoverse
