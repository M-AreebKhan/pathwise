
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from algorithms.dijkstra import dijkstra
from algorithms.astar import astar

.
app = FastAPI(
    title="PathWise API",
    description="Smart Campus Navigation Backend",
    version="1.0.0"
)

# Local frontend development ke liye
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)


# Sample campus graph (distances in meters)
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

# Sample coordinates in meters
coordinates = {
    "Main Gate": (0, 0),
    "Library": (100, 0),
    "Canteen": (0, 150),
    "Computer Lab": (220, 0)
}


class RouteRequest(BaseModel):
    start: str
    destination: str
    algorithm: str = "dijkstra"


@app.get("/")
def home():
    return {
        "message": "Welcome to PathWise API!",
        "status": "running"
    }


@app.get("/locations")
def get_locations():
    return {
        "locations": list(campus.keys())
    }


@app.post("/route")
def find_route(request: RouteRequest):

    if request.start not in campus:
        raise HTTPException(
            status_code=400,
            detail="Invalid start location"
        )

    if request.destination not in campus:
        raise HTTPException(
            status_code=400,
            detail="Invalid destination"
        )

    algorithm = request.algorithm.lower()

    if algorithm == "dijkstra":
        result = dijkstra(
            campus,
            request.start,
            request.destination
        )

    elif algorithm == "astar":
        result = astar(
            campus,
            coordinates,
            request.start,
            request.destination
        )

    else:
        raise HTTPException(
            status_code=400,
            detail="Use dijkstra or astar"
        )

    if result is None:
        raise HTTPException(
            status_code=404,
            detail="No route found"
        )

    return {
        "algorithm": algorithm,
        "start": request.start,
        "destination": request.destination,
        "route": result["path"],
        "distance_meters": result["distance"],
        "visited_nodes": result["visited_nodes"]
    }
