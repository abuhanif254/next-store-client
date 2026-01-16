import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-white dark:bg-gray-900 transition-colors duration-300">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-white dark:bg-gray-900 pt-10 pb-20 sm:pt-16 sm:pb-24">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          <div className="inline-block px-3 py-1 mb-6 rounded-full bg-indigo-100 text-indigo-600 font-semibold text-sm tracking-wide uppercase dark:bg-indigo-900/30 dark:text-indigo-300">
            New Arrivals are here!
          </div>
          <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white sm:text-5xl md:text-6xl mb-6">
            Shopping made <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">fun &amp; easy.</span>
          </h1>
          <p className="max-w-xl mx-auto text-lg text-gray-500 dark:text-gray-400 mb-10">
            Explore our curated collection of gadgets, fashion, and home essentials.
            We bring the best deals directly to your doorstep with a smile.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center w-full max-w-sm sm:max-w-none">
            <Link href="/items" className="px-8 py-4 rounded-2xl bg-indigo-600 text-white font-bold text-lg hover:bg-indigo-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-200">
              Start Shopping
            </Link>
            <Link href="/login" className="px-8 py-4 rounded-2xl border-2 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 font-bold text-lg hover:border-indigo-500 hover:text-indigo-500 dark:hover:text-indigo-400 transition-all duration-200">
              Join the Club
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Features Section - Informal Vibe */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Why you&apos;ll love us</h2>
            <p className="text-gray-500 dark:text-gray-400">We&apos;re not just another store. We&apos;re your shopping buddies.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { title: "Super Fast Shipping", icon: <span role="img" aria-label="rocket">🚀</span>, desc: "Zoom! Your order arrives before you know it." },
              { title: "Safe & Sound", icon: <span role="img" aria-label="shield">🛡️</span>, desc: "Your payments are locked down tighter than fort knox." },
              { title: "We're Here 24/7", icon: <span role="img" aria-label="waving hand">👋</span>, desc: "Got a question correctly at 3 AM? We're awake too!" },
            ].map((feature, idx) => (
              <div key={idx} className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow duration-200 text-center border border-gray-100 dark:border-gray-700">
                <div className="text-5xl mb-6">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Popular Categories - Clickable */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Explore Categories</h2>
              <p className="text-gray-500 dark:text-gray-400">Find exactly what you&apos;re looking for.</p>
            </div>
            <Link href="/items" className="hidden sm:block text-indigo-600 dark:text-indigo-400 font-semibold hover:underline">
              View All &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {['Electronics', 'Fashion', 'Home', 'Sports'].map((cat, idx) => (
              <Link key={idx} href={`/items?category=${cat.toLowerCase()}`} className="group relative h-48 rounded-3xl overflow-hidden cursor-pointer">
                <div className={`absolute inset-0 bg-gradient-to-br ${idx === 0 ? 'from-blue-400 to-indigo-600' :
                  idx === 1 ? 'from-pink-400 to-rose-600' :
                    idx === 2 ? 'from-green-400 to-emerald-600' : 'from-orange-400 to-amber-600'
                  } opacity-90 transition duration-300 group-hover:scale-110`}></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white font-bold text-2xl tracking-wide group-hover:scale-105 transition-transform">{cat}</span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link href="/items" className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline">
              View All Categories &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Promotional Banner - Informal */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-indigo-900 rounded-3xl overflow-hidden shadow-2xl relative">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-indigo-800 rounded-full opacity-50 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-purple-800 rounded-full opacity-50 blur-3xl"></div>

            <div className="relative px-8 py-16 md:px-16 md:py-20 flex flex-col md:flex-row items-center justify-between z-10">
              <div className="text-center md:text-left mb-8 md:mb-0 max-w-lg">
                <span className="inline-block py-1 px-3 rounded-lg bg-indigo-800 text-indigo-200 text-sm font-semibold mb-4">Limited Time Offer</span>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Summer Vibes Sale! <span role="img" aria-label="sun">☀️</span></h2>
                <p className="text-indigo-200 text-lg">Grab up to 50% off on selected items. Don&apos;t miss out on the heat!</p>
              </div>
              <Link href="/items?sale=true" className="px-8 py-4 bg-white text-indigo-900 font-bold rounded-2xl shadow-lg hover:bg-gray-50 transform hover:scale-105 transition-all duration-200">
                Check Deals
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Testimonials - Informal Cards */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-12 text-center">Wall of Love <span role="img" aria-label="heart">❤️</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Alex P.", role: "Gadget Lover", text: "Honestly, the best shopping experience I've had in ages. Super chill and fast." },
              { name: "Sarah M.", role: "Fashionista", text: "Found exactly what I needed. The dark mode is a lifesaver for late night browsing!" },
              { name: "James R.", role: "Regular", text: "Customer support actually replies like humans. Rare these days. 10/10." }
            ].map((review, i) => (
              <div key={i} className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col h-full">
                <div className="flex-grow">
                  <div className="text-indigo-500 text-4xl mb-4">&ldquo;</div>
                  <p className="text-gray-600 dark:text-gray-300 italic text-lg mb-6">{review.text}</p>
                </div>
                <div className="flex items-center mt-auto pt-6 border-t border-gray-100 dark:border-gray-700">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-400 to-purple-500 mr-3 flex items-center justify-center text-white font-bold text-sm">
                    {review.name[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white text-sm">{review.name}</h4>
                    <p className="text-xs text-indigo-500 font-medium">{review.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Newsletter - Informal */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Don&apos;t be a stranger!</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-xl mx-auto">Join our friendly mailing list. No spam, just good vibes and occasional discounts.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Updates go here..."
              className="flex-1 px-5 py-3 border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
            />
            <button className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-indigo-500/20">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* 7. FAQ Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-10 text-center">Quick Questions</h2>
          <div className="space-y-4">
            {[
              { q: "Is shipping really free?", a: "Yep! On all orders over $50. Otherwise it&apos;s just a coffee&apos;s worth." },
              { q: "Can I return stuff?", a: "Totally. You have 30 days to decide if you love it." },
              { q: "Do you ship to Mars?", a: "Not yet, but we ship almost everywhere else on Earth!" },
            ].map((faq, idx) => (
              <div key={idx} className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
                <h3 className="font-bold text-gray-900 dark:text-white mb-2 text-lg">{faq.q}</h3>
                <p className="text-gray-600 dark:text-gray-400">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
