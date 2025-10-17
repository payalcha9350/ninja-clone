import React from "react";

const Courses = () => {
  const courses = [
    {
      title: "Full Stack Web Development",
      desc: "Learn HTML, CSS, JavaScript, React, Node.js and build full web apps.",
      duration: "6 Months",
    },
    {
      title: "Data Science & Machine Learning",
      desc: "Master Python, Pandas, Numpy, and ML algorithms with real projects.",
      duration: "8 Months",
    },
    {
      title: "Frontend Development",
      desc: "Become an expert in HTML, CSS, React, and Tailwind.",
      duration: "4 Months",
    },
    {
      title: "Java with DSA",
      desc: "Learn Java programming and Data Structures from basics to advanced.",
      duration: "5 Months",
    },
  ];

  return (
    <div className="pt-24 pb-10 px-4 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-center text-orange-600 mb-8">
        📚 Our Courses
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 container mx-auto">
        {courses.map((course, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-2xl p-6 hover:shadow-2xl transition duration-300"
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              {course.title}
            </h2>
            <p className="text-gray-600 mb-4">{course.desc}</p>
            <p className="text-sm font-medium text-orange-600">
              Duration: {course.duration}
            </p>
            <button className="mt-4 px-5 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition">
              Enroll Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;
