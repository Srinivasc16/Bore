import React from "react";

function Contact() {
  return (
    <section id="contact" className="max-w-4xl mx-auto p-6 my-10 bg-white rounded-lg shadow">
      <h2 className="text-3xl font-semibold text-blue-700 mb-4">Contact / More Info</h2>
      <p>
        For more information or feedback, you can reach us at 
        <a href="mailto:example@example.com" className="text-blue-700 underline ml-1">
          example@example.com
        </a>.
      </p>
    </section>
  );
}

export default Contact;
