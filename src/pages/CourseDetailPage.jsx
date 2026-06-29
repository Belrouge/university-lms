import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function CourseDetailPage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const course = state?.course;
  const [enrolled, setEnrolled] = useState(false);

  if (!course) {
    return (
      <div className="page fade-in">
        <div className="error-box">
          <p>Course not found.</p>
          <button className="btn btn-outline btn-sm" onClick={() => navigate("/courses")}>Back to Courses</button>
        </div>
      </div>
    );
  }

  return (
    <div className="page fade-in">
      <button className="back-btn" onClick={() => navigate("/courses")}>← Back to Courses</button>
      <div className="detail-layout">
        <div className="detail-main">
          <div className="detail-thumb" style={{ background: `linear-gradient(135deg, ${course.color}33, ${course.color}66)` }}>
            <span>{course.emoji}</span>
          </div>
          <div className="detail-info-card">
            <div className="course-cat">{course.category}</div>
            <h1>{course.title}</h1>
            <p className="detail-desc">{course.desc}</p>
            <div className="detail-tags">
              {course.tags.map((t) => <span key={t} className="tag">{t}</span>)}
            </div>
            <div className="detail-meta">
              <span>⭐ <strong>{course.rating}</strong> rating</span>
              <span>👥 <strong>{Number(course.students).toLocaleString()}</strong> students</span>
              <span>🕐 <strong>{course.duration}</strong></span>
              <span>📚 <strong>{course.lessons} lessons</strong></span>
            </div>
          </div>
          <div className="curriculum-card">
            <h2>📋 Course Curriculum</h2>
            {course.curriculum.map((l) => (
              <div key={l.num} className="lesson-item">
                <div className="lesson-num">{l.num}</div>
                <span className="lesson-title">{l.title}</span>
                <span className="lesson-dur">{l.dur}</span>
              </div>
            ))}
          </div>
        </div>
        <aside className="detail-sidebar">
          <div className="instructor-card">
            <div className="label-sm">Instructor</div>
            <div className="instructor-row">
              <div className="avatar avatar-lg" style={{ background: `linear-gradient(135deg, ${course.color}, ${course.color}88)` }}>{course.initials}</div>
              <div>
                <div className="instructor-name-lg">{course.instructor}</div>
                <div className="instructor-role">{course.category} Expert</div>
              </div>
            </div>
            <p className="instructor-bio">15+ years of industry experience. Published researcher and active practitioner.</p>
          </div>
          <div className="enroll-box">
            <div className="enroll-price">{course.price}</div>
            <div className="enroll-note">Full lifetime access</div>
            <ul className="enroll-perks">
              <li>✓ Certificate of completion</li>
              <li>✓ {course.lessons} lessons · {course.duration}</li>
              <li>✓ Mobile and desktop access</li>
              <li>✓ Community forum access</li>
            </ul>
            <button className={`btn ${enrolled ? "btn-success" : "btn-primary"} enroll-btn`} onClick={() => setEnrolled(true)} disabled={enrolled}>
              {enrolled ? "✓ Enrolled!" : "Enroll Now"}
            </button>
            <p className="guarantee">30-day money-back guarantee</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
