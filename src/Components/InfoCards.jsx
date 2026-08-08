import React from "react";

const cards = [
  {
    title: "My Skills",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.JS",
      "Tailwind CSS",
    ],
  },
  {
    title: "Currently Learning",
    items: [
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST API",
    ],
  },
  {
    title: "Career Goals",
    items: [
      "Frontend Developer",
      "Full Stack Developer",
      "UI/UX Enthusiast",
      "Open Source",
      "Continuous Learning",
    ],
  },
];

const InfoCards = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {cards.map((card, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-3xl p-8 bg-white shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300"
          >
            <h2 className="text-2xl font-bold mb-6 text-gray-900">
              {card.title}
            </h2>

            <ul className="space-y-4 text-gray-600">
              {card.items.map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-black"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default InfoCards;