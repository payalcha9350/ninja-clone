export default function ContactUs() {
  return (
    <div className="pt-28 bg-gray-50 min-h-screen flex flex-col items-center px-6">
      <h1 className="text-4xl font-bold text-gray-800 mb-6">Contact Us</h1>
      <p className="text-gray-600 mb-8">We’d love to hear from you! Fill out the form below 👇</p>

      <form className="bg-white p-8 rounded-xl shadow-md w-full max-w-md space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none"
        />
        <textarea
          placeholder="Your Message"
          rows="4"
          className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none"
        ></textarea>
        <button className="w-full bg-orange-600 text-white py-2 rounded-lg hover:bg-orange-700 transition-all">
          Send Message
        </button>
      </form>

      <p className="mt-10 text-gray-500">
        📍 Office: Gurugram, India | 📞 +91-9999999999 | ✉️ support@codingninja.com
      </p>
    </div>
  );
}
