
"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const CampusMap = dynamic(
  () => import("../components/CampusMap"),
  { ssr: false }
);

type RouteResult = {
  algorithm: string;
  start: string;
  destination: string;
  route: string[];
  distance_meters: number;
  visited_nodes: string[];
};

const API_URL = "http://127.0.0.1:8000";

export default function Home() {
  const [locations, setLocations] = useState<string[]>([]);
  const [start, setStart] = useState("Main Gate");
  const [destination, setDestination] = useState("Computer Lab");
  const [algorithm, setAlgorithm] = useState("astar");

  const [result, setResult] = useState<RouteResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadLocations() {
      try {
        const response = await fetch(`${API_URL}/locations`);

        if (!response.ok) {
          throw new Error("Could not load campus locations");
        }

        const data: string[] = await response.json();
        setLocations(data);
      } catch {
        setError(
          "Backend not connected. Start FastAPI on port 8000."
        );
      }
    }

    loadLocations();
  }, []);

  async function findRoute() {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch(`${API_URL}/route`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          start,
          destination,
          algorithm,
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to calculate route");
      }

      const data: RouteResult = await response.json();
      setResult(data);
    } catch {
      setError(
        "Route calculation failed. Check your FastAPI backend."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      id="dashboard"
      className="min-h-screen bg-[#080f1f] text-white"
    >
      {/* HEADER */}
      <header className="sticky top-0 z-[1000] border-b border-white/10 bg-[#101b31]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <a
            href="#dashboard"
            className="text-2xl font-extrabold tracking-tight"
          >
            Path<span className="text-cyan-400">Wise</span>
            <span className="ml-2 text-xs font-medium text-slate-400">
              CAMPUS INTELLIGENCE
            </span>
          </a>

          <nav className="flex flex-wrap gap-6 text-sm font-medium text-slate-300">
            <a
              href="#dashboard"
              className="transition hover:text-cyan-400"
            >
              Dashboard
            </a>

            <a
              href="#route-finder"
              className="transition hover:text-cyan-400"
            >
              Route Finder
            </a>

            <a
              href="#algorithm-lab"
              className="transition hover:text-cyan-400"
            >
              Algorithm Lab
            </a>

            <a
              href="#campus-map"
              className="transition hover:text-cyan-400"
            >
              Campus Map
            </a>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-10">
        {/* HERO */}
        <section className="mb-9">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Smart Campus Navigation System
          </p>

          <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">
            Explore every{" "}
            <span className="text-cyan-400">path.</span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">
            Discover efficient campus routes using Dijkstra
            and A* search algorithms. Visualize paths,
            compare algorithms, and explore campus locations.
          </p>
        </section>

        {/* STATS */}
        <section className="mb-7 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#121e35] p-6">
            <p className="text-xs text-slate-400">
              Campus Locations
            </p>
            <p className="mt-2 text-3xl font-bold">
              {locations.length || 4}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#121e35] p-6">
            <p className="text-xs text-slate-400">
              Algorithms
            </p>
            <p className="mt-2 text-3xl font-bold">02</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#121e35] p-6">
            <p className="text-xs text-slate-400">
              Route Engine
            </p>
            <p className="mt-2 font-semibold text-cyan-400">
              Python + FastAPI
            </p>
          </div>
        </section>

        {/* ROUTE FINDER + OVERVIEW */}
        <section
          id="route-finder"
          className="grid scroll-mt-28 gap-5 lg:grid-cols-[0.85fr_1.15fr]"
        >
          {/* FORM */}
          <div className="rounded-2xl border border-white/10 bg-[#121e35] p-6">
            <h2 className="text-xl font-bold">
              Route Finder
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Select your route and algorithm.
            </p>

            <div className="mt-7 space-y-5">
              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Starting Location
                </label>

                <select
                  value={start}
                  onChange={(event) =>
                    setStart(event.target.value)
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#0b1528] px-4 py-3 text-white outline-none focus:border-cyan-400"
                >
                  {(locations.length
                    ? locations
                    : [
                        "Main Gate",
                        "Library",
                        "Canteen",
                        "Computer Lab",
                      ]
                  ).map((location) => (
                    <option key={location} value={location}>
                      {location}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Destination
                </label>

                <select
                  value={destination}
                  onChange={(event) =>
                    setDestination(event.target.value)
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#0b1528] px-4 py-3 text-white outline-none focus:border-cyan-400"
                >
                  {(locations.length
                    ? locations
                    : [
                        "Main Gate",
                        "Library",
                        "Canteen",
                        "Computer Lab",
                      ]
                  ).map((location) => (
                    <option key={location} value={location}>
                      {location}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Algorithm
                </label>

                <select
                  value={algorithm}
                  onChange={(event) =>
                    setAlgorithm(event.target.value)
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#0b1528] px-4 py-3 text-white outline-none focus:border-cyan-400"
                >
                  <option value="dijkstra">
                    Dijkstra&apos;s Algorithm
                  </option>
                  <option value="astar">
                    A* Search Algorithm
                  </option>
                </select>
              </div>

              <button
                type="button"
                onClick={findRoute}
                disabled={loading || start === destination}
                className="w-full rounded-xl bg-cyan-400 px-5 py-3 font-bold text-[#06101f] transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading
                  ? "Calculating Route..."
                  : "Find Shortest Route →"}
              </button>

              {start === destination && (
                <p className="text-sm text-amber-300">
                  Choose two different locations.
                </p>
              )}

              {error && (
                <p className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
                  {error}
                </p>
              )}
            </div>
          </div>

          {/* RESULT */}
          <div className="rounded-2xl border border-white/10 bg-[#121e35] p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl font-bold">
                Route Overview
              </h2>
              <span className="text-xs text-cyan-400">
                {result ? "Live Result" : "Awaiting Route"}
              </span>
            </div>

            {result ? (
              <div className="mt-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-[#0b1528] p-5">
                    <p className="text-xs text-slate-400">
                      Total Distance
                    </p>
                    <p className="mt-2 text-3xl font-bold text-cyan-400">
                      {result.distance_meters}
                      <span className="ml-1 text-sm">m</span>
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#0b1528] p-5">
                    <p className="text-xs text-slate-400">
                      Nodes Explored
                    </p>
                    <p className="mt-2 text-3xl font-bold">
                      {result.visited_nodes.length}
                    </p>
                  </div>
                </div>

                <h3 className="mt-7 font-semibold">
                  Your Shortest Path
                </h3>

                <div className="mt-4 space-y-3">
                  {result.route.map((location, index) => (
                    <div
                      key={`${location}-${index}`}
                      className="flex items-center gap-4 rounded-xl bg-[#0b1528] p-4"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-400/10 text-sm font-bold text-cyan-400">
                        {index + 1}
                      </span>
                      <span className="font-medium">
                        {location}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="mt-5 rounded-xl bg-cyan-400/5 p-4 text-sm text-cyan-300">
                  Route calculated using{" "}
                  {result.algorithm === "astar"
                    ? "A* Search"
                    : "Dijkstra"}.
                </p>
              </div>
            ) : (
              <div className="mt-8 rounded-xl border border-dashed border-white/15 p-10 text-center text-slate-400">
                Choose your locations and click
                &quot;Find Shortest Route&quot; to see results.
              </div>
            )}
          </div>
        </section>

        {/* CAMPUS MAP */}
        <section
          id="campus-map"
          className="mt-7 scroll-mt-28 rounded-2xl border border-white/10 bg-[#121e35] p-6"
        >
          <div className="mb-5">
            <h2 className="text-xl font-bold">
              Interactive Campus Map
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Explore demo locations and visualize your
              calculated shortest route.
            </p>
          </div>

          <CampusMap route={result?.route ?? []} />

          <p className="mt-4 text-xs text-amber-300">
            Demo map only. Coordinates and straight-line
            connections do not represent real campus walkways.
          </p>
        </section>

        {/* ALGORITHM LAB */}
        <section
          id="algorithm-lab"
          className="mt-7 scroll-mt-28 rounded-2xl border border-white/10 bg-[#121e35] p-6"
        >
          <h2 className="text-xl font-bold">
            Algorithm Lab
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Explore the algorithms powering PathWise.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl bg-[#0b1528] p-5">
              <h3 className="font-bold text-cyan-400">
                Dijkstra&apos;s Algorithm
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                Finds shortest paths in a graph with
                non-negative edge weights.
              </p>
            </div>

            <div className="rounded-xl bg-[#0b1528] p-5">
              <h3 className="font-bold text-cyan-400">
                A* Search
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                Uses a heuristic to guide the search
                toward the destination.
              </p>
            </div>
          </div>

          {result && (
            <p className="mt-5 text-sm text-slate-300">
              Latest algorithm:{" "}
              <span className="font-semibold text-cyan-400">
                {result.algorithm.toUpperCase()}
              </span>
              {" · "}
              Explored {result.visited_nodes.length} nodes.
            </p>
          )}
        </section>

        {/* FOOTER */}
        <footer className="mt-10 border-t border-white/10 py-6 text-center text-xs text-slate-500">
          PathWise — Smart Campus Navigation &
          Algorithm Visualization System
        </footer>
      </div>
    </main>
  );
}
