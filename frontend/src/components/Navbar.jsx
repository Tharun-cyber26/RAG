import React, { useState } from 'react';
import { Menu, X, Coffee, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = ({ onChatToggle }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full z-50 bg-cafe-black/90 backdrop-blur-sm border-b border-cafe-gold/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex-shrink-0 flex items-center gap-2">
                        <Coffee className="h-8 w-8 text-cafe-gold" />
                        <span className="font-serif text-xl font-bold text-cafe-cream tracking-wider">THARUN CAFE</span>
                    </div>

                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            <a href="#home" className="hover:text-cafe-gold px-3 py-2 rounded-md text-sm font-medium transition-colors">Home</a>
                            <a href="#menu" className="hover:text-cafe-gold px-3 py-2 rounded-md text-sm font-medium transition-colors">Menu</a>
                            <button
                                onClick={onChatToggle}
                                className="bg-cafe-gold text-cafe-black hover:bg-yellow-500 px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 transition-all"
                            >
                                <MessageSquare size={16} />
                                Ask Chef
                            </button>
                        </div>
                    </div>

                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
                        >
                            {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:hidden bg-cafe-black border-b border-cafe-gold/20"
                >
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <a href="#home" className="text-gray-300 hover:text-cafe-gold block px-3 py-2 rounded-md text-base font-medium">Home</a>
                        <a href="#menu" className="text-gray-300 hover:text-cafe-gold block px-3 py-2 rounded-md text-base font-medium">Menu</a>
                        <button
                            onClick={() => {
                                onChatToggle();
                                setIsOpen(false);
                            }}
                            className="w-full text-left text-cafe-gold block px-3 py-2 rounded-md text-base font-medium"
                        >
                            Ask Chef
                        </button>
                    </div>
                </motion.div>
            )}
        </nav>
    );
};

export default Navbar;
