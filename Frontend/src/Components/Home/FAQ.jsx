import React, { useState } from "react";

const faqData = [
  {
    question: "How can I apply for a job?",
    answer:
      "You can apply by visiting the job details page and clicking on the 'Apply' button. Fill out your information and submit your CV.",
  },
  {
    question: "Can I update my profile information?",
    answer:
      "Yes! Go to your dashboard and click 'Update Profile'. You can edit your bio, skills, experience, and upload a new CV or profile picture.",
  },
  {
    question: "How do I see applied candidates as a recruiter?",
    answer:
      "After posting a job, navigate to the 'Applied Candidates' section in your dashboard to view all applicants for your jobs.",
  },
  {
    question: "Is there any cost to use this platform?",
    answer:
      "The platform is completely free for candidates. Some premium features for recruiters may have associated costs.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqData.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full text-left p-5 flex justify-between items-center focus:outline-none"
              >
                <span className="font-medium text-gray-700">{faq.question}</span>
                <span className="text-gray-500 text-xl">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>
              {openIndex === index && (
                <div className="px-5 pb-5 text-gray-600">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
