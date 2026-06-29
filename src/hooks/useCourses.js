import { useState, useEffect } from "react";

const TITLES = [
  "Full-Stack Web Development Bootcamp",
  "Machine Learning Fundamentals",
  "UI/UX Design Mastery",
  "Flutter Mobile App Development",
  "AWS Cloud Architecture",
  "Neural Networks & Deep Learning",
  "Ethical Hacking & Security",
  "Unity Game Development",
  "React & Next.js Advanced Patterns",
  "Python for Data Analysis",
  "Figma UI Design Systems",
  "Kubernetes & Docker Essentials",
];

const DESCS = [
  "Master HTML, CSS, JavaScript, Node.js, and React to build production-ready web apps from scratch.",
  "Learn supervised and unsupervised learning, model training, evaluation, and deployment pipelines.",
  "Create stunning interfaces using Figma, user research, wireframing, and modern design principles.",
  "Build cross-platform mobile apps with Flutter and Dart for both iOS and Android ecosystems.",
  "Design scalable cloud solutions on Amazon Web Services with hands-on labs and real scenarios.",
  "Dive deep into CNNs, RNNs, transformers, and modern AI architectures using PyTorch.",
  "Understand penetration testing, vulnerability assessment, OWASP Top 10, and security frameworks.",
  "Create immersive 3D games using the Unity engine, C# scripting, and physics simulation.",
  "Advanced patterns, SSR, API routes, ISR, and deployment strategies for React applications.",
  "Data wrangling, visualization, and statistical analysis using Python, Pandas, and Matplotlib.",
  "Build robust design systems with reusable components, tokens, documentation, and Storybook.",
  "Container orchestration, CI/CD pipelines, microservices, and infrastructure-as-code practices.",
];

const CATEGORIES = ["Web Dev","Data Science","UI/UX","Mobile Dev","DevOps","AI/ML","Cybersecurity","Game Dev","Web Dev","Data Science","UI/UX","DevOps"];
const EMOJIS     = ["💻","📊","🎨","📱","⚙️","🤖","🔐","🎮","⚛️","🐍","🖌️","🐳"];
const COLORS     = ["#6366f1","#0891b2","#7c3aed","#059669","#f59e0b","#ef4444","#10b981","#f97316","#6366f1","#0891b2","#7c3aed","#059669"];
const INSTRUCTORS= [
  "Dr. Sarah Chen","Prof. Marcus Lee","Dr. Amelia Ross","Dr. James Kim",
  "Prof. Lisa Park","Dr. Noah Walsh","Prof. Aisha Patel","Dr. Carlos Rivera",
  "Dr. Emily Zhang","Prof. David Kumar","Dr. Rachel Green","Prof. Omar Hassan",
];
const LEVELS = ["Beginner","Intermediate","Advanced","Beginner","Intermediate","Advanced","Beginner","Intermediate","Advanced","Beginner","Intermediate","Advanced"];
const PRICES = ["Free","$49","$79","Free","$59","$99","$39","$69","$89","Free","$49","$79"];

function transformPost(post, i) {
  const instructor = INSTRUCTORS[i];
  return {
    id: post.id,
    title: TITLES[i] || post.title.slice(0, 50),
    desc: DESCS[i] || post.body.slice(0, 120),
    category: CATEGORIES[i],
    emoji: EMOJIS[i],
    color: COLORS[i],
    instructor,
    initials: instructor.split(" ").filter(Boolean).map((n) => n[0]).join("").slice(0, 2),
    level: LEVELS[i],
    students: 1200 + i * 857 + Math.floor(post.id * 123),
    duration: `${4 + i}–${6 + i} weeks`,
    lessons: 12 + i * 3,
    rating: (3.8 + (i % 4) * 0.1).toFixed(1),
    price: PRICES[i],
    tags: [CATEGORIES[i], LEVELS[i], "2025"],
    curriculum: Array.from({ length: 6 }, (_, j) => ({
      num: j + 1,
      title: ["Introduction & Setup","Core Concepts & Fundamentals","Hands-on Projects","Advanced Techniques","Real-world Case Studies","Final Project & Review"][j],
      dur: `${45 + j * 20} min`,
    })),
  };
}

export default function useCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function fetchCourses() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=12");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const posts = await res.json();
      setCourses(posts.map(transformPost));
    } catch (err) {
      setError("Failed to load courses. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchCourses(); }, []);

  return { courses, loading, error, refetch: fetchCourses };
}
