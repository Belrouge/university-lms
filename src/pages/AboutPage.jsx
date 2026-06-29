const TEAM = [
  { name: "Dr. Elena Vasquez", role: "Founder & CEO", initials: "EV", color: "#6366f1", bio: "Former Stanford professor with a vision to democratize quality education globally for all learners." },
  { name: "Marcus Okonkwo", role: "Head of Curriculum", initials: "MO", color: "#0891b2", bio: "15+ years building tech curricula for Fortune 500 companies and top-ranked universities." },
  { name: "Priya Sharma", role: "Chief Technology Officer", initials: "PS", color: "#7c3aed", bio: "Ex-Google engineer driving the platform scalability, AI recommendations, and learning algorithms." },
  { name: "James Holloway", role: "Head of Community", initials: "JH", color: "#059669", bio: "Learning experience designer passionate about student engagement, mentorship, and career outcomes." },
];

const VALUES = [
  { icon: "🌍", title: "Accessible Education", desc: "We believe world-class education should be available to everyone, everywhere, at any income level." },
  { icon: "🔬", title: "Evidence-Based Learning", desc: "Our curriculum is designed using the latest research in cognitive science and spaced repetition." },
  { icon: "🤝", title: "Community First", desc: "Learn alongside peers, mentors, and industry professionals in our active forums and live sessions." },
  { icon: "🏆", title: "Industry Recognition", desc: "Courses co-designed with top tech companies ensure your skills are immediately in demand." },
];

const MILESTONES = [
  { year: "2019", event: "EduSphere founded in San Francisco" },
  { year: "2020", event: "Reached 10,000 enrolled students" },
  { year: "2021", event: "Launched mobile apps for iOS and Android" },
  { year: "2022", event: "Partnered with 50+ industry companies" },
  { year: "2023", event: "Expanded to 120+ countries worldwide" },
  { year: "2025", event: "50,000+ students, 500+ courses live" },
];

export default function AboutPage() {
  return (
    <div className="page fade-in">
      <div className="about-hero">
        <h1>Empowering the Next Generation of Tech Professionals</h1>
        <p>Founded in 2019, EduSphere has grown from a small team of educators into a global platform serving students in 120+ countries. Our mission: make high-quality tech education accessible to everyone.</p>
      </div>
      <div className="section-header">
        <div><h2 className="section-title">Our Journey</h2><p className="section-sub">Key milestones since founding</p></div>
      </div>
      <div className="timeline">
        {MILESTONES.map((m) => (
          <div key={m.year} className="timeline-item">
            <div className="timeline-year">{m.year}</div>
            <div className="timeline-dot" />
            <div className="timeline-event">{m.event}</div>
          </div>
        ))}
      </div>
      <div className="section-header" style={{ marginTop: "2.5rem" }}>
        <div><h2 className="section-title">Meet the Team</h2><p className="section-sub">The people behind EduSphere</p></div>
      </div>
      <div className="team-grid">
        {TEAM.map((t) => (
          <div key={t.name} className="team-card">
            <div className="team-avatar" style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}88)` }}>{t.initials}</div>
            <div className="team-name">{t.name}</div>
            <div className="team-role" style={{ color: t.color }}>{t.role}</div>
            <p className="team-bio">{t.bio}</p>
          </div>
        ))}
      </div>
      <div className="section-header" style={{ marginTop: "2.5rem" }}>
        <div><h2 className="section-title">Our Values</h2><p className="section-sub">What we stand for</p></div>
      </div>
      <div className="values-grid">
        {VALUES.map((v) => (
          <div key={v.title} className="value-card">
            <div className="value-icon">{v.icon}</div>
            <h3 className="value-title">{v.title}</h3>
            <p className="value-desc">{v.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
