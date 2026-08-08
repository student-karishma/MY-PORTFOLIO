import React from "react";
import profile from "../assets/profile.jpg.jpeg";

const About = () => {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-6 lg:px-10 py-16"
    >
      {/* Top Section */}
      <div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-12 items-start">

        {/* Left */}
        <div>
          <p className="uppercase tracking-[5px] font-bold text-[#2563eb] mb-5">
            About Me
          </p>

          <h2 className="text-6xl font-bold leading-tight text-gray-900">
            Computer
            Science
            <br />
            Engineering
            Student
          </h2>

          <p className="mt-8 text-gray-600 leading-8 text-lg">
           Hi, I'm Karishma Rajpoot, a passionate B.Tech Computer Science student
            and an aspiring Full Stack Developer. I enjoy building responsive, user-friendly, 
            and modern web applications using HTML, CSS, Tailwind CSS, JavaScript, React, and other
             web technologies. I am continuously improving my development skills by working on 
             real-world projects and learning new technologies. My goal is to become a skilled software
            engineer who creates impactful and efficient digital solutions.
          </p>
        </div>

        {/* Right */}
        <div className="flex flex-col items-end">

          {/* Image */}
          <div className="w-[330px] h-[430px] rounded-3xl overflow-hidden shadow-xl">
            <img
              src={profile}
              alt="Karishma"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Contact */}
          <div className="w-[330px] mt-6 rounded-3xl bg-gray-100 p-7 shadow-lg">

            <h3 className="text-xl font-semibold text-[#2563eb] mb-5">
              Contact
            </h3>

            <div className="space-y-3 text-gray-600">

              <p>📧 karishmar847@gmail.com</p>

              <p>📱 +919336541461</p>

              <p>📍 Lucknow, India</p>

              <p>💻 github.com/karishma</p>

              <p>🔗 www.linkedin.com/in/karishma-rajpoot-8b5bab385</p>

            </div>

            <button className="mt-6 w-full bg-black text-white py-3 rounded-xl hover:bg-gray-800">
              Download Resume
            </button>

          </div>

        </div>

      </div>
            {/* Skills & Technologies */}

      <div id ="skills" className="mt-12 border border-gray-200 rounded-3xl p-8">

        <div className="grid md:grid-cols-2 gap-10">

          {/* Skills */}

          <div>

            <h3 className="font-semibold text-xl text-[#2563eb] mb-5">
              Skills
            </h3>

            <ul className="space-y-3 text-gray-600">

              <li>• HTML5</li>

              <li>• CSS3</li>

              <li>• JavaScript</li>

              <li>• React.JS</li>

              <li>• Responsive Design</li>

            </ul>

          </div>

          {/* Technologies */}

          <div>

            <h3 className="font-semibold text-xl text-[#2563eb] mb-5">
              Technologies
            </h3>

            <div className="flex flex-wrap gap-3">

              {[
                "HTML5",
                "CSS3",
                "JavaScript",
                "React.JS",
                "Tailwind CSS",
                "Git",
                "GitHub",
                
              ].map((item) => (
                <span
                  key={item}
                  className="px-4 py-2 rounded-full border border-gray-300 bg-gray-100 hover:bg-black hover:text-white transition"
                >
                  {item}
                </span>
              ))}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default About;