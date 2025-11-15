import React from "react";

const cardData = [
  {
    title: "Our Mission",
    description:
      "We strive to deliver the best services and solutions to empower our clients.",
    imgUrl: "https://img.freepik.com/free-photo/businesswoman-working-laptop-sitting-office-suit-waiting-client-preparing-documentation_1258-194476.jpg?semt=ais_hybrid&w=740&q=80",
  },
  {
    title: "Our Vision",
    description:
      "To be the leading platform that connects talent with opportunity worldwide.",
    imgUrl: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fG9mZmljZXxlbnwwfHwwfHx8MA%3D%3D", 
  },
  {
    title: "Our Values",
    description:
      "Integrity, innovation, and inclusivity guide everything we do.",
    imgUrl: "https://thumbs.dreamstime.com/b/young-professional-team-top-view-young-modern-people-smar-young-professional-team-top-view-young-modern-people-smart-115214614.jpg",
  },
];

const HomeAbout = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-12 text-gray-800">About Us</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cardData.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center hover:scale-105 transform transition"
            >
              <img
                src={card.imgUrl}
                alt={card.title}
                className="w-full h-40 object-cover  mb-4"
              />
              <h3 className="text-xl font-semibold mb-2 text-gray-700">
                {card.title}
              </h3>
              <p className="text-gray-500 text-center">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeAbout;
