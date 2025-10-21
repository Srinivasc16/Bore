import React from "react";

function Overview() {
  return (
    <section id="overview" className="max-w-4xl mx-auto p-6 my-10 bg-white rounded-lg shadow">
      <h2 className="text-3xl font-semibold text-blue-700 mb-4">What is BORE Scheduler?</h2>
      <p className="mb-3">
        The <strong>BORE Scheduler</strong> stands for 
        <em>Balanced Optimistic Round-robin with Early-release</em>. 
        It is a CPU scheduling algorithm designed to improve 
        efficiency over classic Round-Robin by using early release 
        of CPU and optimistic process scheduling.
      </p>
      <p className="mb-3">Features include:</p>
      <ul className="list-disc list-inside space-y-1">
        <li>Balanced load across multiple CPU cores</li>
        <li>Early release of CPU if a process finishes before its time slice</li>
        <li>Optimistic scheduling to improve throughput and reduce waiting time</li>
      </ul>
    </section>
  );
}

export default Overview;
