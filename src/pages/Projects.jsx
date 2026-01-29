import React, { useState, useEffect } from "react";
import Papa from "papaparse";

const SHEET_URL =
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vQUFJGrlW7babZAIEjV-I1Qy6U2AzPho3FUDXi4GppTl23p7g3mqAGG_6zLLguf78EpnNTW78mcYthH/pub?output=csv";

const Projects = () => {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    fetch(SHEET_URL)
      .then((r) => r.text())
      .then((csv) => {
        const results = Papa.parse(csv, { header: true });
        const clean = results.data.filter((r) => r["Project Titles"]);
        setRows(clean);
      });
  }, []);

  // Group projects by Week
  const projectsByWeek = rows.reduce((acc, r) => {
    const week = r["Week"];
    if (!acc[week]) acc[week] = [];
    acc[week].push(r);
    return acc;
  }, {});

  return (
    <div className="max-w-6xl mx-auto space-y-8">

      {Object.keys(projectsByWeek).length === 0 && (
        <p className="text-gray-700">No projects available yet.</p>
      )}

      {Object.entries(projectsByWeek).map(([week, projects]) => (
        <div key={week} className="space-y-4">
          <h2 className="text-xl font-semibold">Week {week}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((proj, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm p-5 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {proj["Project Titles"]}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-3 text-sm">
                    {proj["Project Description"]}
                  </p>
                  <p className="text-sm text-gray-500">
                    <strong>Open:</strong>{" "}
                    {proj["Project Open Date"] || "TBA"} <br />
                    <strong>Due:</strong>{" "}
                    {proj["Project Due Date"] || "TBA"}
                  </p>
                </div>

                {/* Action buttons */}
                <div className="mt-4 space-y-2">
                  {proj["Project Links"] && (
                    <a
                      href={proj["Project Links"]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full text-center px-3 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-500"
                    >
                      View Project
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Projects;
