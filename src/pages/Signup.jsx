import { Link } from "react-router-dom";

export default function Signup() {
  return (
    <div className="pt-28 flex justify-center items-center bg-gray-50 min-h-screen">
      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-orange-600 mb-6">Sign Up</h2>
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
          />
          <button className="w-full bg-orange-600 text-white py-2 rounded-lg hover:bg-orange-700 transition-all">
            Create Account
          </button>
        </form>
        <p className="text-center text-sm text-gray-500 mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-orange-600 font-semibold">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
