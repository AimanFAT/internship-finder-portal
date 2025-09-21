// app/page.tsx
"use client";

import { useState } from "react";

type Internship = {
  id: number;
  title: string;
  company: string;
  location: string;
  type: string;
};

const internships: Internship[] = [
  { id: 1, title: "Frontend Developer Intern", company: "TechSoft", location: "Karachi", type: "Remote" },
  { id: 2, title: "Backend Developer Intern", company: "CodeLabs", location: "Lahore", type: "Onsite" },
  { id: 3, title: "UI/UX Designer Intern", company: "DesignPro", location: "Islamabad", type: "Hybrid" },
];

export default function HomePage() {
  const [search, setSearch] = useState("");

  const filtered = internships.filter((i) =>
    i.title.toLowerCase().includes(search.toLowerCase()) ||
    i.company.toLowerCase().includes(search.toLowerCase()) ||
    i.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Internship Finder Portal</h1>

      {/* Search Bar */}
      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search internships..."
          className="border border-gray-300 rounded-xl px-4 py-2 w-full max-w-md shadow-sm focus:outline-none focus:ring focus:ring-blue-300"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Internship List */}
      <div className="grid gap-4 max-w-3xl mx-auto">
        {filtered.length > 0 ? (
          filtered.map((i) => (
            <div
              key={i.id}
              className="bg-white p-4 rounded-2xl shadow hover:shadow-md transition"
            >
              <h2 className="text-xl font-semibold">{i.title}</h2>
              <p className="text-gray-600">{i.company}</p>
              <p className="text-sm text-gray-500">{i.location} • {i.type}</p>
              <button className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
                Apply Now
              </button>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500">No internships found.</p>
        )}
      </div>
    </main>
  );
}
