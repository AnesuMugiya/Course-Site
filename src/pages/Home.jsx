import React, { useState, useEffect } from "react";
import Papa from "papaparse";

const SHEET_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vQUFJGrlW7babZAIEjV-I1Qy6U2AzPho3FUDXi4GppTl23p7g3mqAGG_6zLLguf78EpnNTW78mcYthH/pub?output=csv";

// Parse YYYY-MM-DD safely
const toDate = (val) => {
  if (!val) return null;
  const d = new Date(val);
  return isNaN(d) ? null : d;
};

const Home = () => {
  const [rows, setRows] = useState([]);
  const [selectedWeek, setSelectedWeek] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch CSV
  useEffect(() => {
    fetch(SHEET_URL)
      .then((r) => r.text())
      .then((csv) => {
        const results = Papa.parse(csv, { header: true });
        const clean = results.data.filter((r) => r["Week"] && r["Start Date"]);
        setRows(clean);
        setLoading(false);
      });
  }, []);

  // Determine current week
  useEffect(() => {
    if (!rows.length) return;

    const today = new Date();
    const dayOfWeek = today.getDay(); // 0 = Sun, 1 = Mon, ... 6 = Sat

    // Build week objects with start/end
    const weekObjects = rows
      .map((r) => ({
        week: r["Week"],
        start: toDate(r["Start Date"]),
        end: toDate(r["End Date"]),
      }))
      .filter((w) => w.start && w.end)
      .sort((a, b) => a.start - b.start);

    let chosen = null;

    // 1. If today is Sunday → next week
    if (dayOfWeek === 0) {
      chosen =
        weekObjects.find((w) => today < w.start) ||
        weekObjects[weekObjects.length - 1];
    } else {
      // 2. Otherwise → find the week we are currently inside
      chosen =
        weekObjects.find((w) => today >= w.start && today <= w.end) ||
        weekObjects[0];
    }

    setSelectedWeek(chosen.week);
  }, [rows]);

  if (loading) return <p>Loading...</p>;

  // Build list of weeks (unique values from sheet)
  const weeks = Array.from(new Set(rows.map((r) => r["Week"])));

  // Get summary row for this week
  const summary =
    rows.find((r) => String(r["Week"]) === String(selectedWeek)) || {
      "Next Up": "Coming soon…",
      "Read Up": "To be announced",
      "Just Done": "No content yet",
    };

  return (
    <div className="space-y-8">
      {/* Banner */}
      <div className="relative flex items-center justify-center rounded-xl overflow-hidden shadow bg-gray-100 dark:bg-gray-800 h-56">
        <img
          src="./images/Banner.jpg"
          alt="Course Banner"
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        />
        <h1 className="relative z-10 text-3xl md:text-4xl font-bold text-white drop-shadow">
          Welcome to EEE3096S <br /> Embedded Systems II
        </h1>
      </div>

      {/* Week Selector (grid, no scroll) */}
      <div className="flex flex-wrap gap-3 justify-center">
        {weeks.map((w) => (
          <button
            key={w}
            onClick={() => setSelectedWeek(w)}
            className={`px-4 py-2 rounded-full font-medium transition ${
              String(selectedWeek) === String(w)
                ? "bg-gray-900 text-white shadow"
                : "bg-blue-200 text-blue-800 hover:bg-blue-100"
            }`}
          >
            Week {w}
          </button>
        ))}
      </div>

      {/* Glimpse Section */}
      <div className="bg-gray-500 p-6 rounded-xl">
        <h2 className="text-center text-2xl font-bold text-white mb-6">
          Week {selectedWeek}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow">
            <h3 className="text-lg font-semibold flex items-center gap-2">📋 Next Up</h3>
            <p className="mt-3">{summary["Next Up"]}</p>
          </div>

          <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow">
            <h3 className="text-lg font-semibold flex items-center gap-2">💻 Read Up</h3>
            <p className="mt-3">{summary["Read Up"]}</p>
          </div>

          <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow">
            <h3 className="text-lg font-semibold flex items-center gap-2">✅ Just Done</h3>
            <p className="mt-3">{summary["Just Done"]}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
