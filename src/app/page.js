import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-white">
      {/* 1. Hero Section */}
      <section className="relative bg-indigo-600 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h1 className="text-4xl tracking-tight font-extrabold sm:text-5xl md:text-6xl">
            Welcome to NextStore
          </h1>
          <p className="mt-6 text-xl text-indigo-100 max-w-2xl mx-auto">
            Discover the best products at unbeatable prices. Experience the future of shopping today.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <Link href="/items" className="px-8 py-3 rounded-md bg-white text-indigo-600 font-bold hover:bg-indigo-50 transition">
              Shop Now
            </Link>
            <Link href="/login" className="px-8 py-3 rounded-md border border-white text-white font-bold hover:bg-white/10 transition">
              Login
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900">Why Choose Us</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Fast Shipping", icon: "🚀", desc: "Get your products delivered in record time." },
              { title: "Secure Payment", icon: "🔒", desc: "100% secure payment gateways." },
              { title: "24/7 Support", icon: "🎧", desc: "We are here to help you anytime." },
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg shadow-sm text-center">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Popular Categories */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-8 text-center">Popular Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Electronics', 'Fashion', 'Home & Garden', 'Sports'].map((cat, idx) => (
              <div key={idx} className="relative h-40 bg-gray-200 rounded-lg flex items-center justify-center group cursor-pointer overflow-hidden">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition"></div>
                <span className="relative text-white font-bold text-xl">{cat}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Promotional Banner */}
      <section className="py-16 bg-indigo-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between">
          <div className="mb-6 md:mb-0">
            <h2 className="text-3xl font-bold mb-2">Summer Sale is Live!</h2>
            <p className="text-indigo-200">Up to 50% off on selected items.</p>
          </div>
          <Link href="/items" className="px-6 py-3 bg-white text-indigo-900 font-bold rounded-md hover:bg-gray-100 transition">
            View Offers
          </Link>
        </div>
      </section>

      {/* 5. Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-12 text-center">What Our Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow-sm">
                <p className="text-gray-600 italic mb-4">"Amazing service and great quality products. Will definitely shop here again!"</p>
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-gray-300 mr-3"></div>
                  <div>
                    <h4 className="font-bold text-gray-900">John Doe</h4>
                    <p className="text-sm text-gray-500">Verified Buyer</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Newsletter */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Subscribe to our Newsletter</h2>
          <p className="text-gray-600 mb-8">Get the latest updates and offers directly in your inbox.</p>
          <div className="max-w-md mx-auto flex gap-2">
            <input type="email" placeholder="Enter your email" className="flex-1 px-4 py-3 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500" />
            <button className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-md hover:bg-indigo-700 transition">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* 7. FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "What is the return policy?", a: "We offer a 30-day return policy for all unused items." },
              { q: "Do you ship internationally?", a: "Yes, we ship to over 100 countries worldwide." },
              { q: "How can I track my order?", a: "You will receive a tracking link via email once your order ships." },
            ].map((faq, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
