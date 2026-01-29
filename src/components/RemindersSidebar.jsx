import React, { useEffect, useState } from "react";
import Papa from "papaparse";

const SHEET_URL =
  "https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/pub?output=csv"; // replace

// Utility: format YYYY-MM-DD to date
const toDate = (val) => {
  if (!val) return null;
  const d = new Date(val);
  return isNaN(d) ? null : d;
};

const RemindersSidebar = () => {
  const [rows, setRows] = useState([]);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  useEffect(() => {
    fetch(SHEET_URL)
      .then((r) => r.text())
      .then((csv) => {
        const results = Papa.parse(csv, { header: true });
        setRows(results.data.filter((r) => r["Week"]));
      });
  }, []);

  // Collect reminders
  const reminders = [];
  rows.forEach((row) => {
    if (row["Practicals Due Date"]) {
      reminders.push({
        title: row["Practicals Titles"] || "Practical",
        type: "Practical",
        due: row["Practicals Due Date"],
      });
    }
    if (row["Project Due Date"]) {
      reminders.push({
        title: row["Project Titles"] || "Project",
        type: "Project",
        due: row["Project Due Date"],
      });
    }
  });

  reminders.sort((a, b) => new Date(a.due) - new Date(b.due));

  // Calendar helpers
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const firstDay = new Date(year, month, 1).getDay(); // 0=Sun
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();

  // Collect due dates in this month
  const dueDates = reminders
    .map((r) => toDate(r.due))
    .filter((d) => d && d.getMonth() === month && d.getFullYear() === year)
    .map((d) => d.getDate());

  const prevMonth = () => setCurrentMonth(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentMonth(new Date(year, month + 1, 1));

  return (
    <>
      {/* Right Sidebar (desktop) */}
      <aside className="hidden lg:flex fixed right-0 top-0 h-screen w-80 bg-white border-l border-gray-200 flex-col">
        {/* Calendar Header */}
        <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-white">
          <button onClick={prevMonth} className="px-2 text-gray-700">◀</button>
          <h2 className="font-semibold text-gray-900">
            {currentMonth.toLocaleDateString(undefined, {
              month: "long",
              year: "numeric",
            })}
          </h2>
          <button onClick={nextMonth} className="px-2 text-gray-700">▶</button>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 text-center text-sm p-2">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d} className="font-medium text-gray-700">
              {d}
            </div>
          ))}

          {Array.from({ length: firstDay }).map((_, i) => (
            <div key={`e-${i}`} />
          ))}

          {Array.from({ length: daysInMonth }, (_, i) => {
            const day = i + 1;
            const isToday =
              today.getDate() === day &&
              today.getMonth() === month &&
              today.getFullYear() === year;
            const isDue = dueDates.includes(day);
            return (
              <div
                key={day}
                className={`m-1 flex items-center justify-center rounded-full w-8 h-8 text-sm
                  ${isToday ? "bg-red-500 text-white" : ""}
                  ${!isToday && isDue ? "bg-blue-200 text-blue-800" : ""}
                  ${!isToday && !isDue ? "text-gray-700" : ""}
                `}
              >
                {day}
              </div>
            );
          })}
        </div>

        {/* Reminders List */}
        <div className="p-4 border-t border-gray-200 flex-1 overflow-y-auto bg-white">
          <h3 className="text-lg font-semibold mb-3 text-gray-900">Reminders</h3>
          {reminders.length === 0 ? (
            <p className="text-gray-600">No upcoming deadlines 🎉</p>
          ) : (
            reminders.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg mb-2 bg-gray-50"
              >
                <span className="text-blue-500">🔔</span>
                <div>
                  <p className="font-medium text-gray-900">
                    {item.type}: {item.title}
                  </p>
                  <p className="text-sm text-gray-600">
                    {new Date(item.due).toLocaleDateString(undefined, {
                      weekday: "long",
                      day: "numeric",
                      month: "short",
                    })}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>

      {/* Floating Bell (mobile) */}
      <button
        onClick={() => setIsMobileOpen(true)}
        className="lg:hidden fixed bottom-6 right-6 p-4 bg-blue-600 text-white rounded-full shadow-lg"
      >
        🔔
      </button>

      {/* Popup (mobile reminders only) */}
      {isMobileOpen && (
        <div className="fixed inset-0 backdrop-blur-sm bg-white/60 flex items-end z-50">
          <div className="bg-white w-full rounded-t-xl p-6 max-h-[70vh] overflow-y-auto shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Reminders</h2>
              <button
                onClick={() => setIsMobileOpen(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✖
              </button>
            </div>
            {reminders.length === 0 ? (
              <p className="text-gray-600">No upcoming deadlines 🎉</p>
            ) : (
              reminders.map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg mb-3 bg-gray-50"
                >
                  <span className="text-blue-500">🔔</span>
                  <div>
                    <p className="font-medium text-gray-900">
                      {item.type}: {item.title}
                    </p>
                    <p className="text-sm text-gray-600">
                      {new Date(item.due).toLocaleDateString(undefined, {
                        weekday: "long",
                        day: "numeric",
                        month: "short",
                      })}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default RemindersSidebar;
