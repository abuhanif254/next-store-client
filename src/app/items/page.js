'use client';

import { useState, useEffect, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';
import { useSearchParams, useRouter } from 'next/navigation';
import Image from 'next/image';

function ItemsListContent() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { addToCart } = useCart();
    const { addToast } = useToast();
    const [addingId, setAddingId] = useState(null);

    const searchParams = useSearchParams();
    const router = useRouter();

    // Filter States
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
    const [sortBy, setSortBy] = useState('newest');

    // Categories (Dynamic in real app, hardcoded for now based on mock data)
    const categories = ['All', 'Electronics', 'Fashion', 'Home', 'Sports'];

    useEffect(() => {
        fetch(`${process.env.NEXT_PUBLIC_API_URL || 'https://next-store-server-tau.vercel.app/api'}/items`)
            .then((res) => {
                if (!res.ok) throw new Error('Failed to fetch items');
                return res.json();
            })
            .then((data) => {
                setItems(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Error fetching items:", err);
                setError('Failed to load items. Please try again later.');
                setLoading(false);
            });
    }, []);

    // Update URL state when filters change (optional, but good for shareability)
    useEffect(() => {
        const params = new URLSearchParams();
        if (selectedCategory !== 'All') params.set('category', selectedCategory);
        if (searchQuery) params.set('q', searchQuery);
        router.replace(`/items?${params.toString()}`, { scroll: false });
    }, [selectedCategory, searchQuery, router]);

    const filteredItems = useMemo(() => {
        return items
            .filter(item => {
                const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    item.description.toLowerCase().includes(searchQuery.toLowerCase());
                const matchesCategory = selectedCategory === 'All' ||
                    (item.category && item.category.toLowerCase() === selectedCategory.toLowerCase()) ||
                    (!item.category && selectedCategory === 'All');
                return matchesSearch && matchesCategory;
            })
            .sort((a, b) => {
                if (sortBy === 'price-low') return a.price - b.price;
                if (sortBy === 'price-high') return b.price - a.price;
                return 0;
            });
    }, [items, searchQuery, selectedCategory, sortBy]);

    const handleAddToCart = (e, item) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(item);
        addToast(`Added ${item.name} to cart`, 'success');
        setAddingId(item.id);
        setTimeout(() => setAddingId(null), 1000);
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

    return (
        <div className="bg-white dark:bg-gray-900 min-h-screen transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Our Products</h1>
                        <p className="text-gray-500 dark:text-gray-400">Found {filteredItems.length} results</p>
                    </div>

                    {/* Controls */}
                    <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto items-center">
                        {/* Categories */}
                        <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0 no-scrollbar">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${selectedCategory === cat
                                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-none'
                                        : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        {/* Search */}
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full sm:w-64 pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                            />
                            <svg className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                        </div>

                        {/* Sort */}
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                        >
                            <option value="newest">Newest</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                        </select>
                    </div>
                </div>

                {filteredItems.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-xl text-gray-500 dark:text-gray-400">No products found matching your criteria.</p>
                        <button
                            onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                            className="mt-4 text-indigo-600 dark:text-indigo-400 hover:underline"
                        >
                            Clear Filters
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {filteredItems.map((item) => (
                            <div key={item.id} className="group relative bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-3xl flex flex-col overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                                <div className="aspect-w-3 aspect-h-4 bg-gray-200 dark:bg-gray-700 group-hover:opacity-90 sm:aspect-none sm:h-64 transition-opacity relative">
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        width={400}
                                        height={500}
                                        className="w-full h-full object-center object-cover sm:w-full sm:h-full"
                                    />

                                    <button
                                        onClick={(e) => handleAddToCart(e, item)}
                                        className="absolute bottom-4 right-4 bg-white dark:bg-gray-900 text-gray-900 dark:text-white p-3 rounded-full shadow-lg hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-600 transition-all duration-300 transform translate-y-12 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 z-10"
                                        aria-label="Add to cart"
                                    >
                                        {addingId === item.id ? (
                                            <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                                        ) : (
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                                        )}
                                    </button>
                                </div>

                                <div className="flex-1 p-5 space-y-3 flex flex-col">
                                    <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">
                                        <Link href={`/items/${item.id}`}>
                                            <span aria-hidden="true" className="absolute inset-0" />
                                            {item.name}
                                        </Link>
                                    </h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">{item.description}</p>
                                    <div className="flex-1 flex items-end justify-between pt-2">
                                        <p className="text-xl font-extrabold text-indigo-600 dark:text-indigo-400">${item.price}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default function ItemsPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900 transition-colors duration-300">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
            </div>
        }>
            <ItemsListContent />
        </Suspense>
    );
}
