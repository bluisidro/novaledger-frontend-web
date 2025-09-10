import Image from "next/image";

export default function Hero() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center bg-black relative overflow-hidden">
      {/* Radial gradient background */}
      <div className="absolute inset-0 bg-radial-gradient"></div>
      <div className="container mx-auto px-4 text-center relative z-10">
        <h1 className="text-5xl md:text-7xl font-bold text-blue-600 mb-6">
          Nova<span className="text-gray-400">Ledger</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-2xl mx-auto">
          NovaLedger's innovative technology streamlines financial operations, enhances transparency, and drives strategic growth.
        </p>
        <p className="text-lg text-gray-400 mb-12 max-w-xl mx-auto">
          Financial clarity and strategic growth.
        </p>
        <a
          href="#contact"
          className="bg-green-400 hover:bg-green-700 text-white font-medium py-3 px-8 rounded-md inline-flex items-center transition-colors"
        >
          CONTACT US &rarr;
        </a>
      </div>
    </section>
    // <section className="relative bg-gradient-to-t from-white to-green-100 overflow-hidden py-20 md:py-28">
    //   <div className="container mx-auto px-4">
    //     <div className="flex flex-col md:flex-row items-center">
    //       {/* Left: Text Content */}
    //       <div className="md:w-1/2 mb-10 md:mb-0">
    //         <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
    //           <span className="text-shadow-lg/10 font-black">Next-Generation Financial Solutions</span>
    //         </h1>
    //         <p className="mt-6 text-lg leading-8 text-gray-600">
    //           NovaLedger helps businesses streamline financial operations, enhance transparency, and drive strategic growth through innovative ledger technology.
    //         </p>
    //         <div className="mt-8 flex gap-4">
    //           <a
    //             href="#services"
    //             className="rounded-lg bg-blue-600 px-6 py-3 text-white shadow hover:bg-blue-700 transition"
    //           >
    //             Our Services &rarr;
    //           </a>
    //           <a
    //             href="#contact"
    //             className="rounded-lg border border-blue-600 px-6 py-3 text-blue-600 hover:bg-blue-50 transition"
    //           >
    //             Contact Us
    //           </a>
    //         </div>
    //       </div>

    //       {/* Right: Image */}
    //       <div className="md:w-1/2 flex justify-end">
    //         <div className="relative w-full max-w-md h-80 flex-shrink-0 bg-blue-100 rounded-3xl rotate-3">
    //           <Image
    //             src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    //             alt="Accounting workspace"
    //             fill
    //             className="rounded-2xl shadow-2xl object-cover transform hover:scale-[1.02] transition-transform duration-300"
    //           />
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    //</section>
  );
}