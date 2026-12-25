cmake_minimum_required(VERSION 3.20)
project(algoverse_engine LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_EXPORT_COMPILE_COMMANDS ON)

add_library(algoverse_core
  src/algorithms.cpp
  src/structures.cpp
)
target_include_directories(algoverse_core PUBLIC include)

add_executable(algoverse_api src/main.cpp)
target_link_libraries(algoverse_api PRIVATE algoverse_core)

enable_testing()
add_executable(algoverse_tests tests/core_tests.cpp)
target_link_libraries(algoverse_tests PRIVATE algoverse_core)
add_test(NAME core_tests COMMAND algoverse_tests)
