function Navbar() {
  return (
    <nav class="sticky top-0 backdrop-blur-lg bg-black-500/30 shadow-lg z-50 text-white h-24">
    <div class="max-w-7xl mx-auto px-4 py-4 flex justify-end items-center h-full">  
      <ul class="flex space-x-6 text-lg font-semibold">
        <li><a href="#home" class="hover:text-blue-200 transition-colors">Home</a></li>
        <li><a href="#about" class="hover:text-blue-200 transition-colors">About</a></li>
        <li><a href="#members" class="hover:text-blue-200 transition-colors">Members</a></li>
        <li><a href="#contact" class="hover:text-blue-200 transition-colors">Contact</a></li>
      </ul>
   </div>
    </nav>

  );
}

export default Navbar;