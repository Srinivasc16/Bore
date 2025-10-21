import React from "react";

function VideoSection() {
  return (
    <section id="video" className="max-w-4xl mx-auto p-6 my-10 bg-white rounded-lg shadow">
      <h2 className="text-3xl font-semibold text-blue-700 mb-4">BORE Scheduler Video Explanation</h2>
      <div className="aspect-w-16 aspect-h-9">
        <iframe
          className="w-full h-full rounded"
          src="https://www.youtube.com/embed/kKumW_qH4a0"
          title="BORE Scheduler Video"
          frameBorder="0"
          allowFullScreen
        ></iframe>
      </div>
    </section>
  );
}

export default VideoSection;
