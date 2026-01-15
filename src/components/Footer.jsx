import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-gray-100 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 transition-colors duration-300">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

                    {/* Column 1: Brand */}
                    <div className="space-y-4">
                        <span className="text-2xl font-extrabold bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
                            NextStore
                        </span>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                            Making shopping fun, easy, and accessible for everyone. Join the revolution today!
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-indigo-500 transition-colors">
                                <span className="sr-only">Twitter</span>
                                🐦
                            </a>
                            <a href="#" className="text-gray-400 hover:text-indigo-500 transition-colors">
                                <span className="sr-only">GitHub</span>
                                🐙
                            </a>
                            <a href="#" className="text-gray-400 hover:text-indigo-500 transition-colors">
                                <span className="sr-only">Discord</span>
                                💬
                            </a>
                        </div>
                    </div>

                    {/* Column 2: Shop */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 tracking-wider uppercase mb-4">Shop</h3>
                        <ul className="space-y-2">
                            <li><Link href="/items" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">All Products</Link></li>
                            <li><Link href="/items?category=electronics" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Electronics</Link></li>
                            <li><Link href="/items?category=fashion" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Fashion</Link></li>
                            <li><Link href="/items?category=home" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Home & Garden</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Support */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 tracking-wider uppercase mb-4">Support</h3>
                        <ul className="space-y-2">
                            <li><Link href="/contact" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Contact Us</Link></li>
                            <li><Link href="/faq" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">FAQs</Link></li>
                            <li><Link href="/shipping" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Shipping</Link></li>
                            <li><Link href="/returns" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Returns</Link></li>
                        </ul>
                    </div>

                    {/* Column 4: Stay in the Loop */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 tracking-wider uppercase mb-4">Stay in the Loop</h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                            Get the latest deals and updates right to your inbox.
                        </p>
                        <form className="flex flex-col space-y-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                            />
                            <button type="submit" className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-colors">
                                Subscribe
                            </button>
                        </form>
                    </div>

                </div>
                <div className="mt-12 border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-base text-gray-500 dark:text-gray-400">
                        &copy; {new Date().getFullYear()} NextStore. All rights reserved.
                    </p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link href="/privacy" className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100">Privacy Policy</Link>
                        <Link href="/terms" className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
