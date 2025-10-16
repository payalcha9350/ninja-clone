import CourseCard from "../components/CourseCard";

export default function Courses() {
  const categories = ["All", "Web Dev", "Data Science", "DSA", "Java", "C++"];
  const courses = [
    { title: "Full Stack Web Development", desc: "Build dynamic websites using MERN stack." },
    { title: "Data Science Bootcamp", desc: "Learn Python, ML & AI with projects." },
    { title: "DSA in Java", desc: "Master algorithms and problem-solving." },
    { title: "C++ Foundation", desc: "Learn coding from scratch." },
  ];

  return (
    <div className="pt-28 bg-gray-50 min-h-screen">
      <h1 className="text-center text-4xl font-bold mb-10 text-gray-800">Explore Our Courses</h1>
      <div className="flex justify-center mb-8 flex-wrap gap-3">
        {categories.map((cat) => (
          <button
            key={cat}
            className="px-5 py-2 bg-white border rounded-lg shadow-sm hover:bg-orange-500 hover:text-white transition-all"
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-6">
        {courses.map((c, i) => (
          <CourseCard key={i} title={c.title} desc={c.desc} />
        ))}
      </div>
    </div>
  );
}
