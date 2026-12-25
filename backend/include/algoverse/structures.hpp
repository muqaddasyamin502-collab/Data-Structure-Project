#pragma once

#include <functional>
#include <optional>
#include <stdexcept>
#include <utility>
#include <vector>

namespace algoverse {

template <typename T>
class DynamicArray {
  T* data_{nullptr}; size_t size_{0}; size_t capacity_{0};
 public:
  DynamicArray() = default;
  ~DynamicArray() { delete[] data_; }
  DynamicArray(const DynamicArray&) = delete;
  DynamicArray& operator=(const DynamicArray&) = delete;
  void push_back(const T& value) {
    if (size_ == capacity_) reserve(capacity_ == 0 ? 4 : capacity_ * 2);
    data_[size_++] = value;
  }
  void reserve(size_t capacity) {
    if (capacity <= capacity_) return;
    T* next = new T[capacity];
    for (size_t i = 0; i < size_; ++i) next[i] = std::move(data_[i]);
    delete[] data_; data_ = next; capacity_ = capacity;
  }
  T& operator[](size_t index) { if (index >= size_) throw std::out_of_range("array index"); return data_[index]; }
  const T& operator[](size_t index) const { if (index >= size_) throw std::out_of_range("array index"); return data_[index]; }
  size_t size() const { return size_; }
};

template <typename T>
class SinglyLinkedList {
  struct Node { T value; Node* next; Node(const T& v): value(v), next(nullptr) {} };
  Node* head_{nullptr}; size_t size_{0};
 public:
  ~SinglyLinkedList() { clear(); }
  void push_front(const T& value) { auto* node = new Node(value); node->next = head_; head_ = node; ++size_; }
  bool remove(const T& value) { Node** cursor = &head_; while (*cursor) { if ((*cursor)->value == value) { Node* old = *cursor; *cursor = old->next; delete old; --size_; return true; } cursor = &((*cursor)->next); } return false; }
  bool contains(const T& value) const { for (auto* n = head_; n; n = n->next) if (n->value == value) return true; return false; }
  void clear() { while (head_) { auto* old = head_; head_ = head_->next; delete old; } size_ = 0; }
  size_t size() const { return size_; }
};

template <typename T>
class Stack { SinglyLinkedList<T> values_; public: void push(const T& v) { values_.push_front(v); } bool empty() const { return values_.size() == 0; } size_t size() const { return values_.size(); } };

template <typename T>
class Queue {
  struct Node { T value; Node* next; Node(const T& v): value(v), next(nullptr) {} };
  Node* front_{nullptr}; Node* rear_{nullptr}; size_t size_{0};
 public:
  ~Queue() { while (front_) { auto* old=front_; front_=front_->next; delete old; } }
  void enqueue(const T& value) { auto* node=new Node(value); if(rear_)rear_->next=node;else front_=node;rear_=node;++size_; }
  T dequeue() { if(!front_)throw std::underflow_error("queue is empty");auto* old=front_;T value=old->value;front_=front_->next;if(!front_)rear_=nullptr;delete old;--size_;return value; }
  bool empty() const { return size_==0; } size_t size() const { return size_; }
};

template <typename T>
class CircularQueue {
  T* values_; size_t capacity_; size_t front_{0}; size_t rear_{0}; size_t size_{0};
 public:
  explicit CircularQueue(size_t capacity): values_(new T[capacity]), capacity_(capacity) { if(!capacity)throw std::invalid_argument("capacity must be positive"); }
  ~CircularQueue(){delete[] values_;}
  void enqueue(const T& value){if(size_==capacity_)throw std::overflow_error("circular queue is full");values_[rear_]=value;rear_=(rear_+1)%capacity_;++size_;}
  T dequeue(){if(!size_)throw std::underflow_error("circular queue is empty");T value=values_[front_];front_=(front_+1)%capacity_;--size_;return value;}
  bool empty()const{return size_==0;} bool full()const{return size_==capacity_;} size_t size()const{return size_;}
};

class MinHeap {
  std::vector<int> values_;
  void up(size_t i){while(i){size_t p=(i-1)/2;if(values_[p]<=values_[i])break;std::swap(values_[p],values_[i]);i=p;}}
  void down(size_t i){for(;;){size_t left=i*2+1,right=i*2+2,small=i;if(left<values_.size()&&values_[left]<values_[small])small=left;if(right<values_.size()&&values_[right]<values_[small])small=right;if(small==i)break;std::swap(values_[i],values_[small]);i=small;}}
 public:
  void push(int value){values_.push_back(value);up(values_.size()-1);} int pop(){if(values_.empty())throw std::underflow_error("heap is empty");int result=values_.front();values_[0]=values_.back();values_.pop_back();if(!values_.empty())down(0);return result;} bool empty()const{return values_.empty();} size_t size()const{return values_.size();}
};

class BinarySearchTree {
  struct Node { int value; Node* left{nullptr}; Node* right{nullptr}; explicit Node(int v):value(v){} };
  Node* root_{nullptr};
  Node* insert(Node* node,int value){if(!node)return new Node(value);if(value<node->value)node->left=insert(node->left,value);else if(value>node->value)node->right=insert(node->right,value);return node;}
  bool contains(Node* node,int value)const{if(!node)return false;if(node->value==value)return true;return contains(value<node->value?node->left:node->right,value);}
  void destroy(Node* node){if(!node)return;destroy(node->left);destroy(node->right);delete node;}
 public:
  ~BinarySearchTree(){destroy(root_);} void insert(int value){root_=insert(root_,value);} bool contains(int value)const{return contains(root_,value);}
};

class SegmentTree {
  std::vector<int> tree_; int length_;
  void build(const std::vector<int>& values,int node,int left,int right){if(left==right){tree_[node]=values[left];return;}int mid=(left+right)/2;build(values,node*2,left,mid);build(values,node*2+1,mid+1,right);tree_[node]=tree_[node*2]+tree_[node*2+1];}
  int query(int node,int left,int right,int ql,int qr)const{if(qr<left||right<ql)return 0;if(ql<=left&&right<=qr)return tree_[node];int mid=(left+right)/2;return query(node*2,left,mid,ql,qr)+query(node*2+1,mid+1,right,ql,qr);}
 public:
  explicit SegmentTree(const std::vector<int>& values):length_(static_cast<int>(values.size())),tree_(values.size()*4+4,0){if(length_)build(values,1,0,length_-1);}
  int range_sum(int left,int right)const{if(!length_||left<0||right>=length_||left>right)throw std::out_of_range("segment range");return query(1,0,length_-1,left,right);}
};

class DisjointSetUnion {
  std::vector<int> parent_, rank_;
 public:
  explicit DisjointSetUnion(int n): parent_(n), rank_(n, 0) { for (int i=0;i<n;++i) parent_[i]=i; }
  int find(int x) { return parent_[x] == x ? x : parent_[x] = find(parent_[x]); }
  void unite(int a, int b) { a=find(a); b=find(b); if (a==b) return; if (rank_[a]<rank_[b]) std::swap(a,b); parent_[b]=a; if(rank_[a]==rank_[b]) ++rank_[a]; }
  bool connected(int a, int b) { return find(a) == find(b); }
};

} // namespace algoverse
