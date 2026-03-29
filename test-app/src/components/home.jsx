function Home() {
  return (
    <main id="home" className="min-h-screen bg-[#04080F] flex flex-col md:flex-row items-center justify-center p-8 md:p-16 gap-100 text-white">
      
      <div id="welcome" className="max-w-xl text-center md:text-left">
        <h1 className="text-4xl md:text-8xl font-bold text-[#3E68A3] mb-2">
          Welcome
        </h1>
        <h3 className="text-3xl md:text-5xl font-semibold text-gray-200 mb-6">
          to our Portfolio.
        </h3>
        <p className="text-gray-300 leading-relaxed text-lg">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
          Laboriosam laudantium voluptas, alias atque ipsum nemo 
          blanditiis numquam quasi odio quis.
        </p>
        
        <button className="mt-8 px-8 py-3 bg-[#3E68A3] text-white rounded-lg font-medium hover:brightness-110 transition-all shadow-lg shadow-blue-900/20">
          <a href="#contact" className="text-white">Contact Us</a>
        </button>
      </div>

      <div className="w-full max-w-xl">
        <div className="relative">
          <div className="absolute blur opacity-20"></div>
          <img 
            src="./src/assets/imgs/photo.png" 
            alt="Portfolio Showcase" 
            className="relative w-full h-auto"
          />
        </div>
      </div>

    </main>
  );
}

export default Home;