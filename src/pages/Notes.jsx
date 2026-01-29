import React from "react";

const Notes = () => {
  // Replace with your course notes link
  const notesLink =
    "https://drive.google.com/file/d/10zjC4b9H0W4oBukpEQZPWoGKkxqbEbYW/preview"; 
  // 👆 Important: use `/preview` instead of `/view?usp=sharing`

  return (
    <div className="max-w-5xl mx-auto">

      <div className="w-full h-[80vh] border rounded-lg shadow">
        <iframe
          src={notesLink}
          title="Course Notes"
          className="w-full h-full text-black"
          allow="autoplay"
        ></iframe>
      </div>
    </div>
  );
};

export default Notes;