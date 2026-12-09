import { Link } from "react-router-dom";

function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-800">
      {/* Navbar */}
      <nav className="w-full border-b border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
          <div className="text-2xl font-extrabold tracking-tight text-slate-800">
            BRSS<span className="text-indigo-600">.</span>
          </div>

          <div className="hidden md:flex items-center gap-9 text-sm font-medium text-slate-600">
            <a href="#home" className="text-indigo-600">
              Home
            </a>
            <a href="/gallery" className="hover:text-indigo-600 transition">
              Gallery
            </a>
            <a href="/aboutus" className="hover:text-indigo-600 transition">
              About Us
            </a>
            <a href="/contact" className="hover:text-indigo-600 transition">
              Contact Us
            </a>
            <Link to="/executives" className="hover:text-indigo-600 transition">
              Search-Members
            </Link>
          </div>

         
        </div>
      </nav>

      {/* Hero Section */}
      <main id="home" className="max-w-7xl mx-auto px-6 lg:px-10">
        <section className="min-h-[620px] flex flex-col md:flex-row items-center gap-12 py-16">
          {/* Left Content */}
          <div className="flex-1 space-y-7">
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-50 text-indigo-700 text-sm font-semibold">
              Welcome to BRSS
            </span>

            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight leading-[1.15] text-slate-900">
              Welcome to
              <span className="block text-indigo-600 mt-2">BRSS</span>
            </h1>

            <p className="text-lg text-slate-500 leading-8 max-w-lg">
              Explore our organization, discover our activities and become a
              part of our growing community.
            </p>

            <div className="flex flex-wrap gap-4 pt-3">
              <a
                href="/register"
                className="px-7 py-3.5 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition shadow-lg shadow-indigo-600/20"
              >
                New Membership Registration
              </a>

              <a
                href="/login"
                className="px-7 py-3.5 border border-slate-200 text-slate-700 rounded-xl font-semibold hover:bg-slate-50 transition"
              >
                 Login
              </a>
            </div>
          </div>

          {/* Right Image Area */}
          <div className="flex-1 w-full">
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-indigo-100 via-slate-100 to-blue-50 h-[380px] md:h-[440px] flex items-center justify-center">
              <div className="absolute w-72 h-72 bg-indigo-200/50 rounded-full blur-3xl -top-16 -right-10"></div>

              <div className="absolute w-64 h-64 bg-blue-200/50 rounded-full blur-3xl -bottom-16 -left-10"></div>

              <div className="relative rounded-3xl overflow-hidden w-full h-[380px] md:h-[440px] bg-slate-50">
                <img
                  src="/xyz.jpeg"
                  alt="BRSS Homepage Banner"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-7 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-sm font-semibold text-slate-700">BRSS</p>
          <p className="text-sm text-slate-400">
            © {new Date().getFullYear()} BRSS. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
