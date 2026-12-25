#pragma once

#include <array>
#include <cctype>
#include <string>
#include <utility>
#include <vector>

namespace algoverse {

struct SearchDocument { int id; std::string title; std::string body; };

class Trie {
  struct Node { std::array<Node*, 26> next{}; bool terminal{false}; Node() { next.fill(nullptr); } };
  Node* root_{new Node()};
  static int index(char value) { return std::tolower(static_cast<unsigned char>(value)) - 'a'; }
  void destroy(Node* node) { for (auto* child : node->next) if (child) destroy(child); delete node; }
 public:
  ~Trie() { destroy(root_); }
  void insert(const std::string& word) { Node* node=root_; for(char c:word){int i=index(c);if(i<0||i>=26)continue;if(!node->next[i])node->next[i]=new Node();node=node->next[i];}node->terminal=true; }
  bool contains(const std::string& word) const { const Node* node=root_; for(char c:word){int i=index(c);if(i<0||i>=26)continue;if(!node->next[i])return false;node=node->next[i];}return node->terminal; }
  bool has_prefix(const std::string& prefix) const { const Node* node=root_; for(char c:prefix){int i=index(c);if(i<0||i>=26)continue;if(!node->next[i])return false;node=node->next[i];}return true; }
};

class HashTable {
  struct Entry { std::string key; std::vector<int> ids; Entry* next{nullptr}; Entry(std::string k, int id):key(std::move(k)),ids{ id }{} };
  static constexpr size_t bucket_count=211; std::array<Entry*,bucket_count> buckets_{};
  size_t hash(const std::string& key) const { size_t value=0; for(unsigned char c:key)value=(value*31+c)%bucket_count; return value; }
 public:
  HashTable() { buckets_.fill(nullptr); }
  ~HashTable() { for(auto* head:buckets_)while(head){auto* old=head;head=head->next;delete old;} }
  void add(const std::string& key, int id) { const auto slot=hash(key); for(auto* e=buckets_[slot];e;e=e->next)if(e->key==key){e->ids.push_back(id);return;}auto* entry=new Entry(key,id);entry->next=buckets_[slot];buckets_[slot]=entry; }
  std::vector<int> find(const std::string& key) const { const auto slot=hash(key); for(auto* e=buckets_[slot];e;e=e->next)if(e->key==key)return e->ids; return {}; }
};

class SearchIndex {
  Trie prefix_index_; HashTable inverted_index_; std::vector<SearchDocument> documents_;
  static std::vector<std::string> tokens(const std::string& text) { std::vector<std::string> result; std::string word; for(char c:text){if(std::isalpha(static_cast<unsigned char>(c)))word+=static_cast<char>(std::tolower(static_cast<unsigned char>(c)));else if(!word.empty()){result.push_back(word);word.clear();}}if(!word.empty())result.push_back(word);return result; }
 public:
  void add_document(SearchDocument document) { documents_.push_back(document); for(const auto& token:tokens(document.title+" "+document.body)){prefix_index_.insert(token);inverted_index_.add(token,document.id);} }
  std::vector<int> exact_search(const std::string& query) const { return inverted_index_.find(query); }
  bool can_autocomplete(const std::string& prefix) const { return prefix_index_.has_prefix(prefix); }
  size_t size() const { return documents_.size(); }
};

} // namespace algoverse
