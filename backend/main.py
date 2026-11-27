
from algorithms.dijkstra import dijkstra
from algorithms.astar import astar

# Campus graph
campus = {
    "Main Gate": [
        ("Library", 100),
        ("Canteen", 150)
    ],
    "Library": [
        ("Main Gate", 100),
        ("Computer Lab", 120)
    ],
    "Canteen": [
        ("Main Gate", 150),
        ("Computer Lab", 80)
    ],
    "Computer Lab": [
        ("Library", 120),
        ("Canteen", 80)
    ]
}

# Sample coordinates (meters)
coordinates = {
    "Main Gate": (0, 0),
    "Library": (100, 0),
    "Canteen": (0, 150),
    "Computer Lab": (220, 0)
}

start = "Main Gate"
destination = "Computer Lab"

print("========== PATHWISE ==========")
print("Start:", start)
print("Destination:", destination)

print("\n--- DIJKSTRA ---")
result_d = dijkstra(campus, start, destination)

print("Route:", " -> ".join(result_d["path"]))
print("Distance:", result_d["distance"], "meters")
print("Visited:", result_d["visited_nodes"])

print("\n--- A STAR ---")
result_a = astar(
    campus, coordinates, start, destination
)

print("Route:", " -> ".join(result_a["path"]))
print("Distance:", result_a["distance"], "meters")
print("Visited:", result_a["visited_nodes"])

print("\n========== COMPARISON ==========")
print("Dijkstra Distance:", result_d["distance"])
print("A* Distance:", result_a["distance"])
print("Same shortest distance:",
      result_d["distance"] == result_a["distance"])

