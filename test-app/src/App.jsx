import Navbar from "./components/navbar.jsx";
import About from "./components/about.jsx";
import Members from "./components/members.jsx";
import Footer from "./components/footer.jsx";
import Home from "./components/home.jsx";
import Contact from './components/contact.jsx';

function App() {
  return (
    <div className="font-[Cal_Sans] text-gray-800">
      <Navbar />
      <Home />
      <About />
      <Members />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;