import React from "react";

const Footer = () => {
  return (
    <footer
      id="contact"
      className="max-w-7xl mx-auto px-6 lg:px-10 py-16"
    >
      <div className="border-t border-gray-300 pt-10 text-center">

        <h2 className="text-4xl font-bold">
          Let's Work Together
        </h2>

        <p className="mt-4 text-gray-600">
          I'm always open to new opportunities and collaborations.
        </p>

        <div className="mt-8 space-y-2 text-gray-700">
          <p>📧 karishmar847@gmail.com</p>
          <p>📞 +91 9336541461</p>
          <p>📍 lucknow, India</p>
        </div>

        <p className="mt-10 text-sm text-gray-500">
          © 2026 Karishma Rajpoot. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;