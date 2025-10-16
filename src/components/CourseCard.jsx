export default function CourseCard({ title, desc }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
      <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600 mb-4">{desc}</p>
      <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-md transition-all">
        Explore
      </button>
    </div>
  );
}
