import { useNavigate } from "react-router-dom";

export default function CourseCard({ course }) {
  const navigate = useNavigate();

  const levelClass = {
    Beginner: "badge-beginner",
    Intermediate: "badge-intermediate",
    Advanced: "badge-advanced",
  }[course.level] || "badge-beginner";

  return (
    <div className="course-card" onClick={() => navigate(`/courses/${course.id}`, { state: { course } })}>
      <div className="course-thumb" style={{ background: `linear-gradient(135deg, ${course.color}33, ${course.color}66)` }}>
        <span className="course-emoji">{course.emoji}</span>
        <span className={`course-badge ${levelClass}`}>{course.level}</span>
      </div>
      <div className="course-body">
        <div className="course-cat">{course.category}</div>
        <h3 className="course-title">{course.title}</h3>
        <p className="course-desc">{course.desc.slice(0, 90)}…</p>
        <div className="course-meta">
          <span>⭐ {course.rating}</span>
          <span>👥 {Number(course.students).toLocaleString()}</span>
          <span>🕐 {course.duration}</span>
        </div>
      </div>
      <div className="course-footer">
        <div className="instructor">
          <div className="avatar" style={{ background: `linear-gradient(135deg, ${course.color}, ${course.color}88)` }}>
            {course.initials}
          </div>
          <span className="instructor-name">{course.instructor.split(" ").pop()}</span>
        </div>
        <span className={`price ${course.price === "Free" ? "free" : ""}`}>{course.price}</span>
      </div>
    </div>
  );
}
