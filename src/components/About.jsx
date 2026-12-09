import { Link } from "react-router-dom";
import {
  Heart,
  Users,
  GraduationCap,
  ShieldCheck,
  Leaf,
  HandHeart,
  Flag,
  Target,
  Eye,
  ArrowLeft,
} from "lucide-react";

function About() {
  const mission = [
    {
      icon: Users,
      text: "To promote unity, equality and harmony in the society",
    },
    {
      icon: GraduationCap,
      text: "To develop leadership, discipline and spirit of service among the youth",
    },
    {
      icon: Heart,
      text: "To do public welfare work in areas like education, health and environment",
    },
    {
      icon: ShieldCheck,
      text: "To actively cooperate in relief and rescue operations during disasters",
    },
    {
      icon: Flag,
      text: "To preserve the cultural heritage and values of India",
    },
  ];

  const activities = [
    {
      icon: HandHeart,
      text: "Service camps in rural and urban areas",
    },
    {
      icon: GraduationCap,
      text: "Education and skill development programmes",
    },
    {
      icon: Leaf,
      text: "Cleanliness drives, tree plantation, and environmental awareness",
    },
    {
      icon: Heart,
      text: "Blood donation, health camps and public awareness campaigns",
    },
    {
      icon: Flag,
      text: "Organising national festivals and cultural events",
    },
  ];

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

      <main className="max-w-6xl mx-auto px-6 py-14 lg:py-20">
        {/* Introduction */}
        <section className="text-center max-w-4xl mx-auto mb-20">
          <span className="inline-block px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 text-sm font-semibold mb-6">
            About Our Organization
          </span>

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
            Bharat Rashtriya Sevak Sangh
            <span className="block text-indigo-600 mt-2">(BRSS)</span>
          </h1>

          <p className="text-lg font-semibold text-slate-600 mt-7">
            "An organized effort for service, dedication, and nation-building"
          </p>

          <p className="text-slate-500 leading-8 mt-6 text-base md:text-lg">
            The Bharat Rashtriya Swayamsevak Sangh (BRSS) is a social, cultural,
            and patriotic organization whose objective is to awaken the spirit
            of service, patriotism, and social responsibility among the citizens
            of India. The organization is dedicated to the welfare and
            prosperity of the entire Indian society, transcending the
            distinctions of caste, religion, language, or region.
          </p>
        </section>

        {/* Mission */}
        <section className="mb-16">
          <div className="text-center mb-10">
            <span className="text-sm font-semibold text-indigo-600 uppercase tracking-wider">
              What Drives Us
            </span>
            <h2 className="text-3xl font-bold text-slate-900 mt-2">
              Our Mission
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {mission.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="flex items-start gap-4 p-6 bg-white rounded-xl border border-slate-200 hover:border-indigo-200 hover:shadow-md transition"
                >
                  <div className="shrink-0 w-11 h-11 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
                    <Icon size={21} />
                  </div>

                  <p className="text-slate-600 leading-7 pt-1">{item.text}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Activities */}
        <section className="mb-16">
          <div className="text-center mb-10">
            <span className="text-sm font-semibold text-indigo-600 uppercase tracking-wider">
              What We Do
            </span>
            <h2 className="text-3xl font-bold text-slate-900 mt-2">
              Our Activities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {activities.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-md hover:border-indigo-200 transition"
                >
                  <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-5">
                    <Icon size={23} />
                  </div>

                  <p className="text-slate-600 leading-7 font-medium">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Vision */}
        <section className="bg-indigo-600 rounded-2xl p-8 md:p-12 text-white mb-14">
          <div className="flex items-center gap-3 mb-6">
            <Eye size={27} />
            <h2 className="text-3xl font-bold">Our Vision</h2>
          </div>

          <h3 className="text-xl md:text-2xl font-semibold leading-relaxed">
            "An organized, educated, and aware India - where every citizen is
            responsible to society and the nation."
          </h3>

          <p className="text-indigo-100 leading-8 mt-6 max-w-4xl">
            To promote social harmony, self-reliance, and patriotism in India so
            that we can establish a strong and aware society.
          </p>
        </section>

        {/* Join Us */}
        <section className="text-center bg-white border border-slate-200 rounded-2xl p-8 md:p-12">
          <div className="w-14 h-14 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-5">
            <Target size={27} />
          </div>

          <h2 className="text-3xl font-bold text-slate-900">Join Us</h2>

          <p className="text-slate-500 leading-7 max-w-2xl mx-auto mt-4">
            If you too want to be a part of this effort of social service and
            nation building, join us.
          </p>

          <Link
            to="/register"
            className="inline-block mt-7 px-8 py-3.5 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition shadow-lg shadow-indigo-600/20"
          >
            Join BRSS
          </Link>
        </section>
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

export default About;
