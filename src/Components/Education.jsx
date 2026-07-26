import React from "react";

const Education = () => {
  return (
    <section
      id="education"
      className="max-w-7xl mx-auto px-6 lg:px-10 py-16"
    >
      <div className="border border-gray-200 rounded-3xl p-8 bg-white shadow-sm">

        {/* Heading */}
        <p className="uppercase tracking-[4px] text-sm text-gray-500 mb-4">
          Education
        </p>

        <div className="flex flex-col lg:flex-row justify-between">

          <div>
            <h2 className="text-4xl font-bold text-gray-900">
              Bachelor of Technology
            </h2>

            <p className="text-xl text-gray-600 mt-2">
              Computer Science & Engineering
            </p>
          </div>

          <div className="mt-6 lg:mt-0 text-right">
            <p className="font-semibold text-lg">
              Shri Ramswaroop Memorial College of Engineering and Management, Lucknow
            </p>

            <p className="text-gray-500">
              2025 - 2029
            </p>
          </div>

        </div>

        <div className="mt-8 border-t pt-6">

          <p className="text-gray-600 leading-8">
            Currently pursuing B.Tech in Computer Science &
            Engineering with a strong interest in Frontend
            Development, UI Design and Modern Web Technologies.
          </p>

        </div>

      </div>
    </section>
  );
};

export default Education;