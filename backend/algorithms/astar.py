
import heapq
import math


def heuristic(node, destination, coordinates):
    x1, y1 = coordinates[node]
    x2, y2 = coordinates[destination]

    return math.sqrt(
        (x2 - x1) ** 2 + (y2 - y1) ** 2
    )


def astar(graph, coordinates, start, destination):
    queue = [
        (heuristic(start, destination, coordinates),
         0, start)
    ]

    distances = {start: 0}
    previous = {}
    visited = []

    while queue:
        f_score, current_distance, current = (
            heapq.heappop(queue)
        )

        if current_distance > distances.get(
            current, float("inf")
        ):
            continue

        visited.append(current)

        if current == destination:
            break

        for neighbor, weight in graph.get(current, []):
            new_distance = current_distance + weight

            if new_distance < distances.get(
                neighbor, float("inf")
            ):
                distances[neighbor] = new_distance
                previous[neighbor] = current

                estimated_total = (
                    new_distance
                    + heuristic(
                        neighbor,
                        destination,
                        coordinates
                    )
                )

                heapq.heappush(
                    queue,
                    (estimated_total, new_distance, neighbor)
                )

    if destination not in distances:
        return None

    path = []
    current = destination

    while current != start:
        path.append(current)
        current = previous[current]

    path.append(start)
    path.reverse()

    return {
        "path": path,
        "distance": distances[destination],
        "visited_nodes": visited
    }
