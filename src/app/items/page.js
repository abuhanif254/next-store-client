'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function ItemsPage() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/items`)
            .then(res => {
                if (!res.ok) throw new Error('Failed to fetch items');
                return res.json();
            })
            .then(data => {
                setItems(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setError('Failed to load items. Ensure server is running.');
                setLoading(false);
            });
    }, []);

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
    );

    if (error) return (
        <div className="min-h-screen flex items-center justify-center text-red-500">
            {error}
        </div>
    );

    return (
        <div className="bg-white min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Our Products</h1>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {items.map((item) => (
                        <div key={item.id} className="group relative bg-white border border-gray-200 rounded-lg flex flex-col overflow-hidden hover:shadow-lg transition">
                            <div className="aspect-w-3 aspect-h-4 bg-gray-200 group-hover:opacity-75 sm:aspect-none sm:h-64">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-full object-center object-cover sm:w-full sm:h-full"
                                    onError={(e) => { e.target.src = 'https://via.placeholder.com/300'; }}
                                />
                            </div>
                            <div className="flex-1 p-4 space-y-2 flex flex-col">
                                <h3 className="text-lg font-medium text-gray-900">
                                    <Link href={`/items/${item.id}`}>
                                        <span aria-hidden="true" className="absolute inset-0" />
                                        {item.name}
                                    </Link>
                                </h3>
                                <p className="text-sm text-gray-500 line-clamp-2">{item.description}</p>
                                <div className="flex-1 flex items-end justify-between">
                                    <p className="text-lg font-bold text-indigo-600">${item.price}</p>
                                    <span className="text-sm text-indigo-400 font-medium group-hover:text-indigo-600">View Details &rarr;</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
