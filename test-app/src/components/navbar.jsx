function Navbar() {
  return (
    <nav class="sticky top-0 bg-white shadow-md z-50">
  <div class="max-w-7xl mx-auto px-4 py-3 flex justify-end items-center">
  
    <ul class="flex space-x-6">
      <li><a href="#home" class="hover:text-blue-500">Home</a></li>
      <li><a href="#about" class="hover:text-blue-500">About</a></li>
      <li><a href="#members" class="hover:text-blue-500">Members</a></li>
      <li><a href="#footer" class="hover:text-blue-500">Contact</a></li>
    </ul>
   </div>
    </nav>

  );
}

export default Navbar;