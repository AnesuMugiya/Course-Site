import React, { useEffect, useState } from "react";
import Papa from "papaparse";

// Helper to extract Google Drive file ID
const extractFileId = (urlOrId) => {
  if (!urlOrId) return "";
  const match = urlOrId.match(/[-\w]{25,}/);
  return match ? match[0] : urlOrId;
};

const Lectures = () => {
  const [lectures, setLectures] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sheetUrl =
      "https://docs.google.com/spreadsheets/d/e/2PACX-1vQUFJGrlW7babZAIEjV-I1Qy6U2AzPho3FUDXi4GppTl23p7g3mqAGG_6zLLguf78EpnNTW78mcYthH/pub?output=csv";

    fetch(sheetUrl)
      .then((res) => res.text())
      .then((csv) => {
        const results = Papa.parse(csv, { header: true });
        const clean = results.data.filter((row) => row["Lecture Titles"]);
        setLectures(clean);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading lectures...</p>;

  // Group lectures by week
  const grouped = lectures.reduce((acc, lecture) => {
    if (!acc[lecture.Week]) acc[lecture.Week] = [];
    acc[lecture.Week].push(lecture);
    return acc;
  }, {});

  return (
  <div className="max-w-5xl mx-auto space-y-10"> {/* limits total width */}
    {Object.keys(grouped).map((week) => (
      <div key={week}>
        <h2 className="text-2xl text-black font-bold mb-6">Week {week}</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {grouped[week].map((lecture, index) => (
            <div
              key={index}
              className="flex flex-col bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-md overflow-hidden"
            >
              {/* Thumbnail */}
              {lecture["Slide Links"] && (
                <a
                  href={lecture["Slide Links"]}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    className="w-full h-56 object-cover"
                    src={`https://drive.google.com/thumbnail?id=${extractFileId(
                      lecture["Slide Links"]
                    )}`}
                    alt={lecture["Lecture Titles"]}
                  />
                </a>
              )}

              {/* Card Body */}
              <div className="flex flex-col flex-1 p-6">
                <h5 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">
                  {lecture["Lecture Titles"]}
                </h5>
                <p className="flex-1 text-gray-700 dark:text-gray-400 mb-4">
                  {lecture["Lecture Description"]}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {lecture["Slide Links"] && (
                    <a
                      href={lecture["Slide Links"]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-3 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800"
                    >
                      Slides
                    </a>
                  )}
                  {lecture["Notes Links"] && (
                    <a
                      href={lecture["Notes Links"]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-3 py-2 text-sm font-medium text-white bg-green-700 rounded-lg hover:bg-green-800"
                    >
                      Notes
                    </a>
                  )}
                  {lecture["Supplementary Material Links"] && (
                    <a
                      href={lecture["Supplementary Material Links"]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-3 py-2 text-sm font-medium text-white bg-purple-700 rounded-lg hover:bg-purple-800"
                    >
                      Supplementary
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
);

};

export default Lectures;



