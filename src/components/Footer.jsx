export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-10 mt-16">
      <div className="max-w-6xl mx-auto text-center space-y-4">
        <h2 className="text-orange-500 font-semibold text-lg">
          Coding Ninja Clone
        </h2>
        <p>Made with ❤️ using React & Tailwind CSS</p>
        <div className="flex justify-center space-x-6 text-xl">
          {["🌐", "📘", "📸", "💼"].map((icon, i) => (
            <span
              key={i}
              className="hover:text-orange-500 cursor-pointer transition-all duration-300"
            >
              {icon}
            </span>
          ))}
        </div>
        <p className="text-sm text-gray-500 mt-4">
          © 2025 Coding Ninja Clone. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
