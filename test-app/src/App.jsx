import Navbar from "./components/navbar.jsx";
import About from "./components/about.jsx";
import Members from "./components/members.jsx";
import Footer from "./components/footer.jsx";
import Home from "./components/home.jsx";

function App() {
  return (
    <div className="font-sans text-gray-800">
      <Navbar />
      <Home />
      <About />
      <Members />
      <Footer />
    </div>
  );
}

export default App;