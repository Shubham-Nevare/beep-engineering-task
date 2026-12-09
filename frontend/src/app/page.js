
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Sparkles,
  BriefcaseBusiness,
  MapPin,
  LoaderCircle,
  RotateCcw,
} from "lucide-react";

import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import CityFilter from "@/components/CityFilter";
import JobCard from "@/components/JobCard";
import EmptyState from "@/components/EmptyState";

export default function Home() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCity, setSelectedCity] = useState("All cities");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [visibleCount, setVisibleCount] = useState(12);

  useEffect(() => {
    async function loadJobs() {
      try {
        const response = await fetch("/jobs.json");

        if (!response.ok) {
          throw new Error("Unable to load jobs");
        }

        const data = await response.json();
        setJobs(data);
      } catch {
        setError("Unable to load jobs. Please refresh the page.");
      } finally {
        setLoading(false);
      }
    }

    loadJobs();
  }, []);

  const cities = useMemo(() => {
    return [...new Set(jobs.map((job) => job.city))].sort();
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    const query = search.trim().toLowerCase();

    return jobs.filter((job) => {
      const matchesSearch =
        job.title.toLowerCase().includes(query) ||
        job.company.toLowerCase().includes(query);

      const matchesCity =
        selectedCity === "All cities" ||
        job.city === selectedCity;

      return matchesSearch && matchesCity;
    });
  }, [jobs, search, selectedCity]);

  function handleSearch(value) {
    setSearch(value);
    setVisibleCount(12);
  }

  function handleCity(value) {
    setSelectedCity(value);
    setVisibleCount(12);
  }

  function resetFilters() {
    setSearch("");
    setSelectedCity("All cities");
    setVisibleCount(12);
  }

  return (
    <div className="min-h-screen bg-[#f4f7f6]">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10">

        {/* Hero Section */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#123047] via-[#164f63] to-[#0f766e] px-5 py-10 text-white shadow-xl shadow-[#123047]/10 sm:px-10 sm:py-14">
          <div className="pointer-events-none absolute -right-16 -top-28 h-80 w-80 rounded-full bg-[#99f6e4]/10 blur-[1px]" />
          <div className="pointer-events-none absolute -bottom-36 -left-20 h-72 w-72 rounded-full bg-[#f59e0b]/10 blur-3xl" />

          <div className="relative mx-auto max-w-4xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#c5eee7]/30 bg-white/10 px-3 py-2 text-xs font-medium text-[#dff8f3] shadow-sm shadow-[#082f49]/10">
              <Sparkles size={15} />
              Your career starts here
            </div>

            <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              Your first job.
              <br />
              Your next big step.
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#d6e9e6] sm:text-base">
              Discover fresher-friendly opportunities across
              India. Find the right role, explore new cities
              and take the first step towards your career.
            </p>

            <div className="mx-auto mt-7 max-w-3xl">
              <SearchBar
                search={search}
                setSearch={handleSearch}
              />
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-x-7 gap-y-3 text-sm text-[#d6e9e6]">
              <span className="flex items-center gap-2">
                <BriefcaseBusiness size={18} />
                {jobs.length} opportunities
              </span>

              <span className="flex items-center gap-2">
                <MapPin size={18} />
                {cities.length} locations
              </span>
            </div>
          </div>
        </section>

        {/* City Filters */}
        <section className="mt-8">
          <CityFilter
            cities={cities}
            selectedCity={selectedCity}
            setSelectedCity={handleCity}
          />
        </section>

        {/* Results */}
        <section className="mt-9">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-[#123047] sm:text-2xl">
                Explore opportunities
              </h2>

              <p
                aria-live="polite"
                className="mt-1 text-sm text-[#667f8d]"
              >
                {loading
                  ? "Loading opportunities..."
                  : `${filteredJobs.length} jobs found`}
              </p>
            </div>

            {(search || selectedCity !== "All cities") && (
              <button
                onClick={resetFilters}
                className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#0f766e] hover:text-[#115e59]"
              >
                <RotateCcw size={15} />
                Reset filters
              </button>
            )}
          </div>

          {loading ? (
            <div className="flex items-center justify-center gap-3 py-20 text-[#667f8d]">
              <LoaderCircle
                size={24}
                className="animate-spin text-[#0f766e]"
              />
              Loading jobs...
            </div>
          ) : error ? (
            <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-red-600">
              {error}
            </div>
          ) : filteredJobs.length === 0 ? (
            <EmptyState resetFilters={resetFilters} />
          ) : (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredJobs
                  .slice(0, visibleCount)
                  .map((job) => (
                    <JobCard
                      key={JSON.stringify([
                        job.company,
                        job.title,
                        job.city,
                      ])}
                      job={job}
                    />
                  ))}
              </div>

              {visibleCount < filteredJobs.length && (
                <div className="mt-8 text-center">
                  <p className="mb-3 text-sm text-[#667f8d]">
                    Showing{" "}
                    {Math.min(visibleCount, filteredJobs.length)}{" "}
                    of {filteredJobs.length} jobs
                  </p>

                  <button
                    onClick={() =>
                      setVisibleCount((count) => count + 12)
                    }
                    className="cursor-pointer rounded-xl border border-[#bdd0cb] bg-white px-6 py-3 text-sm font-semibold text-[#115e59] shadow-sm transition hover:border-[#77bdb5] hover:bg-[#e4f3f0]"
                  >
                    Load more jobs
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </main>

      <footer className="mt-8 border-t border-[#dce7e4] bg-[#fbfdfc] px-4 py-6 text-center">
        <p className="text-sm font-semibold text-[#365466]">
          Beep Jobs — Engineering Hiring Task
        </p>

        <p className="mt-2 text-xs text-[#667f8d]">
          All job listings are fictional and provided for
          demonstration purposes only.
        </p>
      </footer>
    </div>
  );
}
