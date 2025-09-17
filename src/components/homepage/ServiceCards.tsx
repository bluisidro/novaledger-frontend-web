import Image from "next/image";
import Link from "next/link";

export default function ServiceCards() {
  const services = [
    {
      icon: <Image 
              src="https://cdn-icons-png.flaticon.com/512/4365/4365206.png" 
              alt="Expense Tracking" 
              width={64} 
              height={64} 
              className="w-16 h-16 mb-4"/>,

      title: "Tax Preparation",
      desc: "Accurate and stress-free tax filing for individuals and businesses.",
    },
    {
      icon: <Image 
              src="https://cdn-icons-png.flaticon.com/512/6341/6341836.png" 
              alt="Bookkeeping" 
              width={64} 
              height={64} 
              className="w-16 h-16 mb-4"/>,
      title: "Bookkeeping",
      desc: "Stay on top of your finances with our reliable bookkeeping services.",
    },
    {
      icon: <Image 
              src="https://cdn-icons-png.flaticon.com/512/4496/4496632.png" 
              alt="Taxation Services" 
              width={64} 
              height={64} 
              className="w-16 h-16 mb-4 mx-auto" />,
      title: "Financial Advisory",
      desc: "Expert guidance to help you make informed business decisions.",
    },
    
  ];

  return (
    <section id="services" className="py-20 relative bg-gradient-to-t from-gray-300 to-green-100 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 text-center">
          Our Services
        </h2>
        <p className="mt-4 text-center text-gray-600 max-w-2xl mx-auto">
          Discover how NovaLedger can transform your financial operations with our comprehensive suite of services
        </p>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
  
            <div
              key={service.title}
              className="rounded-xl bg-white p-6 shadow hover:shadow-lg hover:scale-[1.02] transition-transform"
            >
              <div className="mt-4 flex justify-center">{service.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900">
                {service.title}
              </h3>
              <p className="mt-3 text-gray-600">{service.desc}</p>
              <Link href="#contact" className="mt-4 inline-block font-bold text-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:scale-[1.05] transition-transform hover:text-blue-800">
                Learn More &rarr;
              </Link>
        </div>
          ))}
      </div>
      </div>

    </section>
  );
}

