import { Link } from "react-router-dom";
import { MapPin, Mail, Phone, ArrowLeft, Send } from "lucide-react";

function Contact() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
          <Link
            to="/"
            className="text-2xl font-extrabold tracking-tight text-slate-800"
          >
            BRSS<span className="text-indigo-600">.</span>
          </Link>

          <Link
            to="/"
            className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-indigo-600 transition"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-16">
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 text-sm font-semibold mb-5">
            Get In Touch
          </span>

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">
            Contact Us
          </h1>

          <p className="text-slate-500 mt-4 max-w-xl mx-auto leading-7">
            Have questions or want to connect with BRSS? We'd be happy to hear
            from you.
          </p>
        </div>

        {/* Contact Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Address */}
          <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
            <h2 className="text-xl font-bold text-slate-800 mb-8">
              Contact Information
            </h2>

            <div className="space-y-8">
              {/* Address */}
              <div className="flex gap-5">
                <div className="shrink-0 w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <MapPin size={23} />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-800 mb-2">Address</h3>

                  <p className="text-slate-500 leading-7">
                    भारत राष्ट्रीय सेवक संघ (BRSS)
                    <br />
                    Alpha 1 Commercial Belt Near Pari Chowk
                    <br />
                    Greater Noida, Uttar Pradesh
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-5">
                <div className="shrink-0 w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <Mail size={23} />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-800 mb-2">
                    Email Address
                  </h3>

                  <a
                    href="mailto:info@brssindia.org"
                    className="text-slate-500 hover:text-indigo-600 transition"
                  >
                    info@brssindia.org
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-5">
                <div className="shrink-0 w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <Phone size={23} />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-800 mb-2">Call Us</h3>

                  <p className="text-slate-400">Contact number not provided</p>
                </div>
              </div>
            </div>
          </div>

          {/* Submit Message */}
          <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-7">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Send size={22} />
              </div>

              <h2 className="text-xl font-bold text-slate-800">
                Submit Message
              </h2>
            </div>

            <form className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="Enter message subject"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Message
                </label>
                <textarea
                  rows="4"
                  placeholder="Write your message..."
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition shadow-md shadow-indigo-600/20"
              >
                Submit Message
              </button>
            </form>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-7 text-center">
          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} BRSS. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Contact;
