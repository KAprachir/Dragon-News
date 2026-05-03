import React from "react";

export const metadata = {
  title: "Careers | Dragon News",
  description: "Join the Dragon News team and help us deliver the truth to the world."
};

const JOBS = [
  { id: 1, title: "Senior Investigative Journalist", location: "Remote / New York", type: "Full-time", department: "Editorial" },
  { id: 2, title: "Frontend Developer (Next.js)", location: "Dhaka, Bangladesh", type: "Full-time", department: "Engineering" },
  { id: 3, title: "Social Media Manager", location: "Remote", type: "Part-time", department: "Marketing" },
  { id: 4, title: "UI/UX Designer", location: "Dhaka, Bangladesh", type: "Full-time", department: "Design" },
  { id: 5, title: "Backend Engineer (Node.js)", location: "Remote", type: "Full-time", department: "Engineering" },
];

const BENEFITS = [
  { icon: "🌍", title: "Global Impact", desc: "Your work will reach millions of readers across the globe every day." },
  { icon: "🚀", title: "Fast Growth", desc: "Join a rapidly scaling startup where your contributions matter." },
  { icon: "💡", title: "Innovation First", desc: "We use the latest tech and tools to stay ahead of the curve." },
];

const CareerPage = () => {
  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      {/* Hero Section with Pattern */}
      <section className="relative bg-purple-900 py-24 md:py-32 overflow-hidden text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-400 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl"></div>
        </div>
        
        <div className="container relative mx-auto px-4 text-center">
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider uppercase bg-purple-800/50 rounded-full border border-purple-700">
            We're Hiring
          </span>
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-tight">
            Build the Future of <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-white">Digital Journalism</span>
          </h1>
          <p className="text-xl text-purple-100 max-w-2xl mx-auto mb-10 leading-relaxed">
            Dragon News is more than just a newsroom. We're a technology-first 
            media company redefining how the world stays informed.
          </p>
          <a href="#openings" className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-purple-900 bg-white rounded-full hover:bg-purple-50 transition-all transform hover:scale-105 shadow-xl">
            View Openings
          </a>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-4">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Life at Dragon News</h2>
            <p className="text-gray-600 text-lg">We foster a culture of curiosity, collaboration, and constant learning.</p>
          </div>
          <div className="h-1 w-24 bg-purple-600 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {BENEFITS.map((benefit, idx) => (
            <div key={idx} className="group p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="w-14 h-14 bg-purple-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                <span className="text-3xl">{benefit.icon}</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{benefit.title}</h3>
              <p className="text-gray-600 leading-relaxed">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Job Search & List */}
      <section id="openings" className="py-24 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
              <h2 className="text-3xl font-bold text-gray-900">Open Positions</h2>
              
              <div className="relative flex-1 max-w-sm">
                <input 
                  type="text" 
                  placeholder="Search jobs..."
                  className="w-full pl-4 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition-all"
                />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                   🔍
                </button>
              </div>
            </div>

            <div className="space-y-6">
              {JOBS.map((job) => (
                <div key={job.id} className="group relative flex flex-col md:flex-row md:items-center justify-between p-8 bg-white border border-gray-100 rounded-2xl hover:border-purple-300 hover:shadow-lg transition-all duration-300">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                       <span className="px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-purple-700 bg-purple-50 rounded-md">
                         {job.department}
                       </span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 group-hover:text-purple-700 transition-colors mb-2">
                      {job.title}
                    </h3>
                    <div className="flex flex-wrap gap-4 text-sm font-medium text-gray-500">
                      <span className="flex items-center gap-1.5">
                        <span className="text-gray-400">📍</span> {job.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="text-gray-400">🕒</span> {job.type}
                      </span>
                    </div>
                  </div>
                  <div className="mt-6 md:mt-0 flex items-center gap-4">
                    <button className="px-8 py-3 bg-gray-900 text-white font-bold rounded-xl hover:bg-purple-600 transition-all shadow-md active:scale-95">
                      Apply Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-16 p-10 bg-gray-900 rounded-3xl text-center text-white relative overflow-hidden">
               <div className="absolute inset-0 opacity-20 pointer-events-none">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
               </div>
               <h3 className="text-2xl font-bold mb-4">Don't see a role for you?</h3>
               <p className="text-gray-400 mb-8 max-w-lg mx-auto">
                 We're always looking for talented individuals. Send us your resume and we'll keep you in mind for future openings.
               </p>
               <button className="text-white border-b-2 border-white font-bold pb-1 hover:text-purple-400 hover:border-purple-400 transition-all">
                 Send General Application
               </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CareerPage;
