function About() {
  const focuses = [
    { title: "User Experience", desc: "Prioritizing intuitive navigation and clean layouts." },
    { title: "Performance", desc: "Optimizing code for fast load times and smooth interactions." },
    { title: "Scalability", desc: "Building a foundation that can grow with more features." },
  ];

  return (
    <section id="about" className="py-24 bg-[#04080F] text-white">
      <div className="max-w-5xl mx-auto px-8">
        
        <div className="mb-20">
          <h2 className="md:text-6xl text-4xl font-bold text-[#3E68A3] font-medium mb-4">Our Mission</h2>
          <h1 className="text-4xl font-bold mb-6 tracking-tight">
            Building systems that work.
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed max-w-2xl">
            We are a dedicated team of students bridging the gap between design and 
            functionality. This project serves as our exploration into modern 
            web architecture and user-centric systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-gray-900 pt-12">
          {focuses.map((item, index) => (
            <div key={index} className="space-y-4">
              <h3 className="text-[#3E68A3] font-bold text-xl uppercase tracking-tighter">
                {item.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 p-8 border border-gray-900 rounded-lg flex flex-col md:flex-row justify-between items-center bg-[#060c18]">
          <span className="text-gray-400">Want to see who's behind the code?</span>
          <button className="mt-4 md:mt-0 px-6 py-2 border border-[#3E68A3] text-[#3E68A3] hover:bg-[#3E68A3] hover:text-white transition-all text-sm font-semibold rounded">
            <a href="#members">Meet the Team</a>
          </button>
        </div>

      </div>
    </section>
  );
}

export default About; 