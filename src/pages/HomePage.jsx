import { useNavigate } from "react-router-dom";
import CourseCard from "../components/CourseCard";
import useCourses from "../hooks/useCourses";

const STATS = [
  { num: "500+", label: "Expert Courses" },
  { num: "50K+", label: "Active Students" },
  { num: "120+", label: "Instructors" },
  { num: "98%",  label: "Satisfaction Rate" },
];

export default function HomePage() {
  const navigate = useNavigate();
  const { courses, loading, error, refetch } = useCourses();
  const featured = courses.slice(0, 3);

  return (
    <div className="page fade-in">
      <section className="hero">
        <div className="hero-badge">🚀 Trusted by 50,000+ learners worldwide</div>
        <h1>Learn Skills That <span className="gradient-text">Shape Your Future</span></h1>
        <p>Access expert-led courses in technology, design, and data science. Build real-world projects and advance your career.</p>
        <div className="hero-btns">
          <button className="btn btn-primary" onClick={() => navigate("/courses")}>Explore Courses</button>
          <button className="btn btn-outline" onClick={() => navigate("/about")}>Learn More</button>
        </div>
      </section>

      <div className="stats-grid">
        {STATS.map((s) => (
          <div key={s.label} className="stat-card">
            <div className="stat-num">{s.num}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="section-header">
        <div>
          <h2 className="section-title">Featured Courses</h2>
          <p className="section-sub">Hand-picked by our curriculum experts</p>
        </div>
        <button className="btn btn-outline btn-sm" onClick={() => navigate("/courses")}>View All →</button>
      </div>

      {loading && <div className="loading-state"><div className="spinner" /><p>Loading courses…</p></div>}
      {error && !loading && (
        <div className="error-box">
          <p>⚠️ {error}</p>
          <button className="btn btn-outline btn-sm" onClick={refetch}>Try Again</button>
        </div>
      )}
      {!loading && !error && (
        <div className="courses-grid">
          {featured.map((c) => <CourseCard key={c.id} course={c} />)}
        </div>
      )}

      <div className="cta-banner">
        <h2>Ready to start learning?</h2>
        <p>Join thousands of students building real skills every day.</p>
        <button className="btn btn-primary" onClick={() => navigate("/contact")}>Get Started Free</button>
      </div>
    </div>
  );
}
