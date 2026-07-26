import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Category from "./components/Category";
import Footer from "./components/Footer";
import Signup from "./components/Signup";

function Home() {
  return (
    <>
      <Header />
      <Category />
      <Footer />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<Signup />} />
    </Routes>
  );
}

export default App;