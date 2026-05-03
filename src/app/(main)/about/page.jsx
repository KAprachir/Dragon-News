import React from "react";

export const metadata = {
  title: "About Us | Dragon News",
  description: "Learn more about Dragon News, our mission, and our team."
};

const AboutPage = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-white py-20 border-b border-gray-100">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
            About <span className="text-[#D72050]">Dragon News</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            We are a leading news organization dedicated to providing fast, 
            reliable, and unbiased news from around the world.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Founded in 2024, Dragon News was born out of a passion for storytelling 
              and a commitment to the truth. In an era of misinformation, we strive 
              to be the beacon of accuracy and integrity.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our team of dedicated journalists and experts work around the clock 
              to bring you the most important stories as they happen, ensuring 
              you stay informed and empowered.
            </p>
          </div>
          <div className="bg-purple-100 rounded-2xl p-8 aspect-video flex items-center justify-center">
             <div className="text-center">
                <div className="text-5xl font-bold text-purple-600 mb-2">10M+</div>
                <div className="text-gray-600 font-medium">Monthly Readers</div>
             </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Integrity", desc: "We uphold the highest standards of journalistic ethics." },
              { title: "Innovation", desc: "We embrace new technologies to deliver news better." },
              { title: "Inclusivity", desc: "We represent diverse perspectives from all walks of life." }
            ].map((value, idx) => (
              <div key={idx} className="p-8 border border-gray-100 rounded-xl hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
