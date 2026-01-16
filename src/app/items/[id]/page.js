'use client';

import { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';
import Image from 'next/image';

export default function ItemDetails({ params }) {
    // Unwrap params using React 19's use() API or just await if it was server, 
    // but since this is client, we receive params as a promise in Next.js 15+?
    // tailored for the provided environment Next 15/16.
    // Actually in standard Client Components in Next 15, params is a promise.
    const { id } = use(params);

    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { addToCart } = useCart();
    const { addToast } = useToast();
    const [added, setAdded] = useState(false);

    useEffect(() => {
        if (!id) return;

        fetch(`${process.env.NEXT_PUBLIC_API_URL || 'https://next-store-server-tau.vercel.app/api'}/items/${id}`)
            .then((res) => {
                if (!res.ok) throw new Error('Failed to fetch item');
                return res.json();
            })
            .then((data) => {
                setItem(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Error fetching item:", err);
                setError('Failed to load item.');
                setLoading(false);
            });
    }, [id]);

    const handleAddToCart = () => {
        addToCart(item);
        addToast(`Added ${item.name} to cart`, 'success');
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900 transition-colors duration-300">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
        </div>
    );

    if (error) return (
        <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900 transition-colors duration-300">
            <div className="text-xl text-red-500 dark:text-red-400 font-medium">{error}</div>
        </div>
    );

    if (!item) return null;

    return (
        <div className="bg-white dark:bg-gray-900 min-h-screen py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
            <div className="max-w-7xl mx-auto">
                <Link href="/items" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 mb-8 inline-flex items-center font-medium transition-colors">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                    Back to Items
                </Link>
                <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 lg:items-start">
                    {/* Image Gallery */}
                    <div className="flex-col-reverse">
                        <div className="w-full aspect-w-4 aspect-h-3 rounded-3xl overflow-hidden shadow-2xl border border-gray-100 dark:border-gray-800 relative group">
                            <Image
                                src={item.image}
                                alt={item.name}
                                width={800}
                                height={600}
                                className="w-full h-full object-center object-cover transform group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="mt-10 px-4 sm:px-0 sm:mt-16 lg:mt-0">
                        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-4">{item.name}</h1>

                        <div className="flex items-baseline mb-6">
                            <p className="text-4xl font-bold text-indigo-600 dark:text-indigo-400">${item.price}</p>
                            <span className="ml-4 text-sm text-gray-500 dark:text-gray-400">Free Shipping</span>
                        </div>

                        <div className="border-t border-b border-gray-200 dark:border-gray-800 py-6 mb-8">
                            <h3 className="sr-only">Description</h3>
                            <div className="prose prose-indigo dark:prose-invert text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                                <p>{item.description}</p>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <button
                                type="button"
                                onClick={handleAddToCart}
                                className={`flex-1 bg-indigo-600 border border-transparent rounded-xl py-4 px-8 flex items-center justify-center text-lg font-bold text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow-xl hover:shadow-indigo-500/30 transition-all transform active:scale-95 ${added ? 'bg-green-600 hover:bg-green-700 ring-green-500' : ''}`}
                            >
                                {added ? (
                                    <>
                                        <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                        Added to Cart
                                    </>
                                ) : (
                                    <>
                                        <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                                        Add to Cart
                                    </>
                                )}
                            </button>
                            <button
                                type="button"
                                className="flex-none bg-gray-100 dark:bg-gray-800 border border-transparent rounded-xl py-4 px-6 flex items-center justify-center text-gray-900 dark:text-gray-200 font-bold hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                                aria-label="Add to wishlist"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                            </button>
                        </div>

                        <section aria-labelledby="details-heading" className="mt-12 bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-8">
                            <h2 id="details-heading" className="text-xl font-bold text-gray-900 dark:text-white mb-4">Why buy this?</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="flex items-start">
                                    <div className="flex-shrink-0 h-6 w-6 flex items-center justify-center rounded-full bg-indigo-100 text-indigo-600 font-bold text-xs mt-0.5" role="img" aria-label="check">✓</div>
                                    <p className="ml-3 text-sm text-gray-600 dark:text-gray-300">Premium quality materials</p>
                                </div>
                                <div className="flex items-start">
                                    <div className="flex-shrink-0 h-6 w-6 flex items-center justify-center rounded-full bg-indigo-100 text-indigo-600 font-bold text-xs mt-0.5" role="img" aria-label="check">✓</div>
                                    <p className="ml-3 text-sm text-gray-600 dark:text-gray-300">2-year official warranty</p>
                                </div>
                                <div className="flex items-start">
                                    <div className="flex-shrink-0 h-6 w-6 flex items-center justify-center rounded-full bg-indigo-100 text-indigo-600 font-bold text-xs mt-0.5" role="img" aria-label="check">✓</div>
                                    <p className="ml-3 text-sm text-gray-600 dark:text-gray-300">Free 30-day returns</p>
                                </div>
                                <div className="flex items-start">
                                    <div className="flex-shrink-0 h-6 w-6 flex items-center justify-center rounded-full bg-indigo-100 text-indigo-600 font-bold text-xs mt-0.5" role="img" aria-label="check">✓</div>
                                    <p className="ml-3 text-sm text-gray-600 dark:text-gray-300">24/7 Customer support</p>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
}
