export default function AboutUs() {
  return (
    <div className="pt-28 bg-white min-h-screen text-center px-6">
      <h1 className="text-4xl font-bold text-gray-800 mb-6">About Coding Ninja</h1>
      <p className="max-w-3xl mx-auto text-gray-600 mb-10">
        We are passionate about helping students and professionals become top-notch developers.
        Our mission is to provide structured coding education that’s accessible and effective.
      </p>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {[
          { title: "50K+ Learners", desc: "Students trained across the globe." },
          { title: "100+ Mentors", desc: "Industry experts from top companies." },
          { title: "200+ Courses", desc: "Covering every domain from basics to advanced." },
        ].map((item, i) => (
          <div key={i} className="bg-orange-50 p-6 rounded-lg shadow hover:shadow-lg transition-all">
            <h2 className="text-xl font-semibold text-orange-600">{item.title}</h2>
            <p className="text-gray-700 mt-2">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
