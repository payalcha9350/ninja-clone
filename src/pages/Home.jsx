import Hero from "../components/Hero";
import CourseCard from "../components/CourseCard";

export default function Home() {
  const courses = [
    { title: "C++ Foundation", desc: "Start from basics and become expert." },
    { title: "Java Mastery", desc: "Object-oriented programming made easy." },
    { title: "Web Development", desc: "Frontend + Backend full stack." },
    { title: "Data Structures", desc: "Master algorithms & problem solving." },
    { title: "Python for Everyone", desc: "Write, build, and automate smartly." },
    { title: "Data Science", desc: "Learn ML, AI & Data analytics." },
  ];

  return (
    <div className="bg-gray-50">
      <Hero />
      <section className="max-w-7xl mx-auto py-20 px-6 text-center">
        <h2 className="text-3xl font-bold mb-10 text-gray-800">
          Our Popular Courses
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {courses.map((c, i) => (
            <CourseCard key={i} title={c.title} desc={c.desc} />
          ))}
        </div>
      </section>
    </div>
  );
}
