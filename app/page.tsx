import Image from "next/image";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-100 to-blue-200 flex flex-col">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center ">
        <p className="max-w-2xl text-lg md:text-xl text-slate-600 mb-10 leading-relaxed">Welcome to this platform</p>
        <h1 className="text-3xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-6">
          Read. Learn. <span className="text-blue-600 italic">Grow.</span>
        </h1>
        <p className="max-w-2xl text-lg md:text-xl text-slate-600 mb-10 leading-relaxed">please read all the rules before issuing any book</p>
        <section className="flex flex-col md:flex-row w-185 mx-auto px-6 pb-20 gap-8 items-stretch">
          {[
            { title: "24/7 Access", desc: "Borrow digital copies anytime, anywhere." },
            { title: "Fast Returns", desc: "One-click return system." },
          ].map((item, i) => (
            <div
              key={i}
              className="flex-1 p-8 bg-white/50 backdrop-blur-sm rounded-3xl border border-slate-200 hover:border-blue-300 transition-all hover:shadow-xl hover:-translate-y-1"
            >
              <h3 className="text-xl font-bold text-slate-800 mb-2">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}
