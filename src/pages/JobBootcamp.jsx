export default function JobBootcamp() {
  return (
    <div className="pt-28 bg-gray-50 min-h-screen text-center px-6">
      <h1 className="text-4xl font-bold text-gray-800 mb-6">Job Bootcamp Program</h1>
      <p className="text-gray-600 max-w-3xl mx-auto mb-10">
        Our Job Bootcamp helps you go from learning to landing your first tech job.
        Get expert mentorship, coding practice, and placement support.
      </p>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {[
          { title: "Learn", desc: "Interactive classes + coding problems" },
          { title: "Prepare", desc: "Interview prep + mock tests" },
          { title: "Get Placed", desc: "Placement drives with top companies" },
        ].map((step, i) => (
          <div
            key={i}
            className="bg-white rounded-xl p-6 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all"
          >
            <h2 className="text-xl font-semibold mb-2 text-orange-600">{step.title}</h2>
            <p className="text-gray-700">{step.desc}</p>
          </div>
        ))}
      </div>

      <button className="mt-10 bg-orange-600 text-white px-8 py-3 rounded-lg hover:bg-orange-700 transition-all">
        Join Bootcamp
      </button>
    </div>
  );
}
