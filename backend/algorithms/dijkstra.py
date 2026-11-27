
import heapq


def dijkstra(graph, start, destination):
    # Priority queue: (distance, location)
    queue = [(0, start)]

    # Shortest known distance
    distances = {start: 0}

    # Route reconstruct karne ke liye
    previous = {}

    visited = []

    while queue:
        current_distance, current = heapq.heappop(queue)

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

                heapq.heappush(
                    queue, (new_distance, neighbor)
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
