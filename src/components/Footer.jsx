export default function Footer() {
    return (
        <footer className="bg-gray-800 text-white mt-auto">
            <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    <div>
                        <p>&copy; {new Date().getFullYear()} NextStore. All rights reserved.</p>
                    </div>
                    <div className="space-x-4">
                        <a href="#" className="text-gray-300 hover:text-white">Privacy Policy</a>
                        <a href="#" className="text-gray-300 hover:text-white">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
