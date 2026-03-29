function Contact() {
  return (
    <div id="contact" className="min-h-screen bg-[#04080F] flex flex-col md:flex-row items-center justify-center p-8 md:p-16 gap-12 lg:gap-24 text-white">
      
      {/* Left Side: Contact Information */}
      <div className="max-w-md w-full">
        <div className="flex items-center gap-2 mb-4">
          <div className="h-[2px] w-8 bg-[#3E68A3]"></div>
          <span className="text-[#3E68A3] font-mono text-xs uppercase tracking-[0.3em] font-bold">
            Get in touch
          </span>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us.</h1>
        <p className="text-gray-400 mb-10 leading-relaxed">
          Have questions about our system project? Send us a message and our team will get back to you as soon as possible.
        </p>

        <div className="space-y-8">
          {/* Email Icon & Text */}
          <div className="flex items-start gap-5 group">
            <div className="w-12 h-12 rounded-xl bg-[#060c18] border border-gray-800 flex items-center justify-center group-hover:border-[#3E68A3] transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3E68A3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">Email</p>
              <p className="text-gray-200 font-medium">aclccollegeoformoc@aclc.edu.ph</p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full max-w-lg bg-[#060c18] p-8 md:p-10 rounded-3xl border border-gray-800/50 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#3E68A3] opacity-5 blur-[80px]"></div>
        
        <form className="space-y-6 relative z-10">
          <div className="grid grid-cols-1 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-400 ml-1">Full Name</label>
              <input 
                type="text" 
                className="w-full bg-[#04080F] border border-gray-800 rounded-xl px-4 py-4 focus:outline-none focus:border-[#3E68A3] focus:ring-1 focus:ring-[#3E68A3] transition-all text-gray-200 placeholder:text-gray-700"
                placeholder="Enter Full Name"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-400 ml-1">Email Address</label>
              <input 
                type="email" 
                className="w-full bg-[#04080F] border border-gray-800 rounded-xl px-4 py-4 focus:outline-none focus:border-[#3E68A3] focus:ring-1 focus:ring-[#3E68A3] transition-all text-gray-200 placeholder:text-gray-700"
                placeholder="example@gmail.com"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-gray-400 ml-1">Message</label>
              <textarea 
                rows="4"
                className="w-full bg-[#04080F] border border-gray-800 rounded-xl px-4 py-4 focus:outline-none focus:border-[#3E68A3] focus:ring-1 focus:ring-[#3E68A3] transition-all text-gray-200 resize-none placeholder:text-gray-700"
                placeholder="How can we help?"
              ></textarea>
            </div>
          </div>

          <button 
            type="submit"
            className="group w-full bg-[#3E68A3] hover:bg-[#4a79b8] text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-3 shadow-lg shadow-blue-900/20 active:scale-[0.98]"
          >
            <span>SEND MESSAGE</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
          </button>
        </form>
      </div>

    </div>
  );
}

export default Contact;