import { Link } from "react-router-dom";
import { useState } from "react";
import { useEffect } from "react";

function Register() {

    const api=import.meta.env.API_KEY;
    // const [states,setStates] = useState([]);
    // const [parent_state,setParent_state]=useState('');
    // const [districts,setDistricts]=useState([]);
    // const [parent_districts, setParent_districts] = useState("");
    // const [subdist,setSubdist] = useState([]);


    // useEffect(()=>{
    //   async function states(){
    //     const res = await fetch(`${api}/api/states`);
    //      const data = await res.json();
    //     setStates(data.data.state);
    //   }
    // states();
    // },[])

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 font-sans">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/50 overflow-hidden">
        {/* Header */}
        <div className="px-8 py-7 border-b border-slate-100">
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
            BRSS
          </h1>
          <h2 className="text-xl font-semibold text-slate-800 mt-5">
            Executive Registration
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Please provide your details to register as an executive.
          </p>
        </div>

        {/* Registration Form */}
        <form className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
            {/* Left Column */}
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Husband / Father's Name
                </label>
                <input
                  type="text"
                  placeholder="Enter husband / father's name"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Address
                </label>
                <textarea
                  rows="2"
                  placeholder="Enter your address"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Contact No.
                </label>
                <input
                  type="tel"
                  placeholder="Enter contact number"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  UID
                </label>
                <input
                  type="text"
                  placeholder="Enter UID"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email ID
                </label>
                <input
                  type="email"
                  placeholder="Enter email address"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Designation
                </label>
                <input
                  type="text"
                  placeholder="Enter designation"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition"
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  State
                </label>
                <input
                  type="text"
                  placeholder="Enter state"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  District
                </label>
                <input
                  type="text"
                  placeholder="Enter district"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Tehsil
                </label>
                <input
                  type="text"
                  placeholder="Enter tehsil"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Block
                </label>
                <input
                  type="text"
                  placeholder="Enter block"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Username
                </label>
                <input
                  type="text"
                  placeholder="Create username"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="Create password"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Executive Sr. No.
                </label>
                <input
                  type="text"
                  placeholder="Executive serial number"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition"
                />
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="mt-9 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              to="/login"
              className="text-sm font-medium text-slate-500 hover:text-orange-600 transition"
            >
              ← Back to Login
            </Link>

            <button
              type="submit"
              className="w-full sm:w-auto px-12 py-3.5 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-500 transition shadow-md shadow-indigo-600/20"
            >
              Submit Registration
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Register;
