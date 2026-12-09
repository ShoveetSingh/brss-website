import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowLeft, Eye } from "lucide-react";

function Executives() {
  const [search, setSearch] = useState("");

  // Sample frontend data
  const executives = [
    {
      id: 1,
      name: "Rahul Sharma",
      designation: "State Executive",
      state: "West Bengal",
      district: "Kolkata",
      serial: "BRSS001",
    },
    {
      id: 2,
      name: "Amit Kumar",
      designation: "District Executive",
      state: "Bihar",
      district: "Patna",
      serial: "BRSS002",
    },
    {
      id: 3,
      name: "Priya Das",
      designation: "Block Executive",
      state: "West Bengal",
      district: "Howrah",
      serial: "BRSS003",
    },
    {
      id: 4,
      name: "Sourav Roy",
      designation: "District Executive",
      state: "West Bengal",
      district: "Hooghly",
      serial: "BRSS004",
    },
  ];

  const filteredExecutives = executives.filter((executive) =>
    executive.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans px-4 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-indigo-600 transition mb-6"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          <h1 className="text-3xl font-bold tracking-tight text-slate-800">
            Executive Registration List
          </h1>

          <p className="text-slate-500 mt-2 text-sm">
            Search and explore registered BRSS executives.
          </p>
        </div>

        {/* Search */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm mb-6">
          <label className="block text-sm font-semibold text-slate-700 mb-3">
            Search Executive
          </label>

          <div className="relative">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Enter executive name..."
              className="w-full pl-12 pr-4 py-3 rounded-lg border border-slate-200 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition text-sm"
            />
          </div>
        </div>

        {/* Results */}
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-semibold text-slate-800">
              Registered Executives
            </h2>

            <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-600">
              {filteredExecutives.length} Records
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr className="text-xs uppercase tracking-wide text-slate-500">
                  <th className="px-6 py-4 font-semibold">Serial No.</th>
                  <th className="px-6 py-4 font-semibold">Executive Name</th>
                  <th className="px-6 py-4 font-semibold">Designation</th>
                  <th className="px-6 py-4 font-semibold">State</th>
                  <th className="px-6 py-4 font-semibold">District</th>
                  <th className="px-6 py-4 font-semibold text-center">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredExecutives.map((executive) => (
                  <tr
                    key={executive.id}
                    className="hover:bg-slate-50/70 transition"
                  >
                    <td className="px-6 py-4 text-sm font-medium text-indigo-600">
                      {executive.serial}
                    </td>

                    <td className="px-6 py-4 text-sm font-semibold text-slate-800">
                      {executive.name}
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-600">
                      {executive.designation}
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-600">
                      {executive.state}
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-600">
                      {executive.district}
                    </td>

                    <td className="px-6 py-4 text-center">
                      <button
                        type="button"
                        className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 transition"
                      >
                        <Eye size={15} />
                        View
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredExecutives.length === 0 && (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-6 py-12 text-center text-sm text-slate-400"
                    >
                      No executives found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Executives;
