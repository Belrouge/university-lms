import { useState } from "react";
import CourseCard from "../components/CourseCard";
import useCourses from "../hooks/useCourses";

const FILTERS = ["All", "Beginner", "Intermediate", "Advanced"];

export default function CoursesPage() {
  const { courses, loading, error, refetch } = useCourses();
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = courses.filter((c) => {
    const q = search.toLowerCase();
    const matchSearch = !q || c.title.toLowerCase().includes(q) || c.category.toLowerCase().includes(q) || c.instructor.toLowerCase().includes(q);
    const matchFilter = activeFilter === "All" || c.level === activeFilter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="page fade-in">
      <div className="section-header">
        <div>
          <h2 className="section-title">All Courses</h2>
          <p className="section-sub">{courses.length} courses available — find your next skill</p>
        </div>
      </div>

      <div className="search-bar">
        <span className="search-icon">🔍</span>
        <input type="text" placeholder="Search courses, topics, instructors…" value={search} onChange={(e) => setSearch(e.target.value)} />
        {search && <button className="clear-search" onClick={() => setSearch("")}>✕</button>}
      </div>

      <div className="filter-row">
        {FILTERS.map((f) => (
          <button key={f} className={`filter-chip ${activeFilter === f ? "active" : ""}`} onClick={() => setActiveFilter(f)}>{f}</button>
        ))}
      </div>

      {loading && <div className="loading-state"><div className="spinner" /><p>Fetching courses from API…</p></div>}
      {error && !loading && (
        <div className="error-box">
          <p>⚠️ {error}</p>
          <button className="btn btn-outline btn-sm" onClick={refetch}>Retry</button>
        </div>
      )}
      {!loading && !error && (
        <>
          {filtered.length === 0 ? (
            <div className="empty-state">
              <span>🔎</span>
              <p>No courses match your search.</p>
              <button className="btn btn-outline btn-sm" onClick={() => { setSearch(""); setActiveFilter("All"); }}>Clear Filters</button>
            </div>
          ) : (
            <>
              <div className="courses-grid">
                {filtered.map((c) => <CourseCard key={c.id} course={c} />)}
              </div>
              <p className="results-count">Showing {filtered.length} of {courses.length} courses</p>
            </>
          )}
        </>
      )}
    </div>
  );
}
