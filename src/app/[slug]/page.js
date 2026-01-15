export default async function StaticPage({ params }) {
    const { slug } = await params;

    const content = {
        'about': { title: "About Us", text: "We are NextStore, dedicated to bringing you the best products since 2024." },
        'contact': { title: "Contact Us", text: "Reach us at support@nextstore.com or visit our HQ." },
        'privacy': { title: "Privacy Policy", text: "Your data is safe with us. We do not share it with third parties." },
        'terms': { title: "Terms of Service", text: "By using our site, you agree to being awesome." },
        'shipping': { title: "Shipping Information", text: "We ship worldwide! Standard shipping takes 3-5 business days." },
        'returns': { title: "Returns Policy", text: "30-day return policy on all unused items." },
        'faq': { title: "Frequently Asked Questions", text: "Q: Is this real? A: It's a real demo app!" }
    };

    const page = content[slug] || { title: "Page Not Found", text: "The page you are looking for does not exist." };

    return (
        <div className="min-h-screen bg-white dark:bg-gray-900 py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
            <div className="max-w-3xl mx-auto text-center">
                <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-8">{page.title}</h1>
                <div className="prose prose-indigo dark:prose-invert mx-auto text-lg text-gray-600 dark:text-gray-300">
                    <p>{page.text}</p>
                </div>
            </div>
        </div>
    );
}
