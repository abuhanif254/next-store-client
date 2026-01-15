'use client';

import { useState, useEffect, use } from 'react';
import Link from 'next/link';

export default function ItemDetails({ params }) {
    // Unwrap params using React.use() or await if async component
    // Since this is a client component, we can access params dynamically or via props
    // Next.js 15 params promise handling:
    const unwrappedParams = use(params);
    const { id } = unwrappedParams;

    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!id) return;

        fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/items/${id}`)
            .then(res => {
                if (!res.ok) throw new Error('Item not found');
                return res.json();
            })
            .then(data => {
                setItem(data);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, [id]);

    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    if (error) return <div className="min-h-screen flex items-center justify-center text-red-500">{error}</div>;
    if (!item) return null;

    return (
        <div className="bg-white dark:bg-gray-900 min-h-screen py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
            <div className="max-w-7xl mx-auto">
                <Link href="/items" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 mb-8 inline-block font-medium">
                    &larr; Back to Items
                </Link>
                <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 lg:items-start">
                    <div className="flex-col-reverse">
                        <div className="w-full aspect-w-1 aspect-h-1 rounded-3xl overflow-hidden shadow-lg border border-gray-100 dark:border-gray-800">
                            <img
                                src={item.image}
                                alt={item.name}
                                className="w-full h-full object-center object-cover"
                                onError={(e) => { e.target.src = 'https://via.placeholder.com/600'; }}
                            />
                        </div>
                    </div>

                    <div className="mt-10 px-4 sm:px-0 sm:mt-16 lg:mt-0">
                        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">{item.name}</h1>

                        <div className="mt-4">
                            <h2 className="sr-only">Product information</h2>
                            <p className="text-4xl font-bold text-indigo-600 dark:text-indigo-400">${item.price}</p>
                        </div>

                        <div className="mt-8">
                            <h3 className="sr-only">Description</h3>
                            <div className="text-lg text-gray-700 dark:text-gray-300 space-y-6 leading-relaxed">
                                <p>{item.description}</p>
                            </div>
                        </div>

                        <div className="mt-10 flex">
                            <button
                                type="button"
                                className="max-w-xs flex-1 bg-indigo-600 border border-transparent rounded-xl py-4 px-8 flex items-center justify-center text-lg font-bold text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:w-full shadow-lg hover:shadow-indigo-500/30 transition-all"
                            >
                                Add to cart
                            </button>
                        </div>

                        <section aria-labelledby="details-heading" className="mt-12 bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-6">
                            <h2 id="details-heading" className="text-lg font-bold text-gray-900 dark:text-white">Product Highlights</h2>
                            <div className="mt-4">
                                <ul className="pl-4 list-disc text-sm text-gray-700 dark:text-gray-300 space-y-2">
                                    <li>High quality materials ensuring durability.</li>
                                    <li>Fast delivery available worldwide.</li>
                                    <li>Official warranty typically included.</li>
                                </ul>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
}
