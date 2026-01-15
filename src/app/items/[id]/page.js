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
        <div className="bg-white min-h-screen py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <Link href="/items" className="text-indigo-600 hover:text-indigo-800 mb-8 inline-block">
                    &larr; Back to Items
                </Link>
                <div className="lg:grid lg:grid-cols-2 lg:gap-x-8 lg:items-start">
                    <div className="flex-col-reverse">
                        <div className="w-full aspect-w-1 aspect-h-1 rounded-lg overflow-hidden sm:aspect-w-2 sm:aspect-h-3">
                            <img
                                src={item.image}
                                alt={item.name}
                                className="w-full h-full object-center object-cover"
                                onError={(e) => { e.target.src = 'https://via.placeholder.com/600'; }}
                            />
                        </div>
                    </div>

                    <div className="mt-10 px-4 sm:px-0 sm:mt-16 lg:mt-0">
                        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">{item.name}</h1>

                        <div className="mt-3">
                            <h2 className="sr-only">Product information</h2>
                            <p className="text-3xl text-gray-900">${item.price}</p>
                        </div>

                        <div className="mt-6">
                            <h3 className="sr-only">Description</h3>
                            <div className="text-base text-gray-700 space-y-6">
                                <p>{item.description}</p>
                            </div>
                        </div>

                        <div className="mt-10 flex">
                            <button
                                type="button"
                                className="max-w-xs flex-1 bg-indigo-600 border border-transparent rounded-md py-3 px-8 flex items-center justify-center text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:w-full"
                            >
                                Add to cart
                            </button>
                        </div>

                        <section aria-labelledby="details-heading" className="mt-12">
                            <h2 id="details-heading" className="text-lg font-medium text-gray-900">Details</h2>
                            <div className="mt-4 border-t border-gray-200 py-6">
                                <ul className="pl-4 list-disc text-sm text-gray-700 space-y-2">
                                    <li>High quality materials</li>
                                    <li>Fast delivery available</li>
                                    <li>Official warranty included</li>
                                </ul>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
}
