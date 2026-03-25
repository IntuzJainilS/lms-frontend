import Image from "next/image";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function Home() {
  return (
  <div>
    <Navbar/>
    <h1>Hello</h1>
    <p>Welcome to this platform</p>
    <p>please read all the rules before issuing any book</p>
    <Footer/>
  </div>
  );
}
