import Image from "next/image";

export default function Services() {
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
    <section id="services" className="py-20 relative bg-gradient-to-b from-white to-green-100 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-3xl font-bold text-center text-gray-900 mt-5">
          Our Services
        </h2>
        <p className="mt-4 text-center text-gray-600 max-w-2xl mx-auto">
          Comprehensive solutions tailored to meet your financial needs.
        </p>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
  
            <div
              key={service.title}
              className="rounded-xl bg-white p-6 shadow hover:shadow-lg hover:scale-[1.02] transition-transform"
            >
              <h3 className="text-xl font-semibold text-gray-900">
                {service.title}
              </h3>
              <p className="mt-3 text-gray-600">{service.desc}</p>
              <div className="mt-4 flex justify-center items-center ">{service.icon}</div>
        </div>
          ))}
      </div>
      </div>

    </section>
  );
}

