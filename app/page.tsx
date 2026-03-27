import Image from "next/image";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-blue-100 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <h1>Hello</h1>
        <p>Welcome to this platform</p>
        <p>please read all the rules before issuing any book</p>
      </main>
      <Footer />
    </div>
  );
}
