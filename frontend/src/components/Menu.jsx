import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const Menu = () => {
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMenu = async () => {
            try {
                const response = await axios.get('http://localhost:8000/menu');
                setRecipes(response.data);
            } catch (err) {
                console.error("Failed to fetch menu", err);
                // Fallback or empty state
            } finally {
                setLoading(false);
            }
        };

        fetchMenu();
    }, []);

    return (
        <section id="menu" className="py-20 bg-cafe-black">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-cafe-gold mb-4">Our Signature Recipes</h2>
                    <div className="w-24 h-1 bg-cafe-gold mx-auto rounded-full"></div>
                </motion.div>

                {loading ? (
                    <div className="text-center text-gray-400">Loading menu...</div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {recipes.map((recipe, index) => (
                            <motion.div
                                key={recipe.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 hover:border-cafe-gold/50 transition-all duration-300 hover:shadow-xl hover:shadow-cafe-gold/10 group"
                            >
                                <div className="relative h-64 overflow-hidden">
                                    <img
                                        src={recipe.image}
                                        alt={recipe.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute top-4 right-4 bg-cafe-black/80 backdrop-blur-md px-4 py-1 rounded-full border border-cafe-gold/20">
                                        <span className="text-cafe-gold font-bold">{recipe.price}</span>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-gray-100 mb-2 font-serif">{recipe.name}</h3>
                                    <p className="text-gray-400 text-sm mb-4 line-clamp-2">{recipe.description}</p>

                                    <div className="space-y-2">
                                        <p className="text-xs text-cafe-gold uppercase tracking-wider font-bold">Ingredients</p>
                                        <div className="flex flex-wrap gap-2">
                                            {recipe.ingredients.slice(0, 3).map((ing, i) => (
                                                <span key={i} className="text-xs bg-black px-2 py-1 rounded-md text-gray-300 border border-zinc-700">
                                                    {ing}
                                                </span>
                                            ))}
                                            {recipe.ingredients.length > 3 && (
                                                <span className="text-xs bg-black px-2 py-1 rounded-md text-gray-300 border border-zinc-700">
                                                    +{recipe.ingredients.length - 3} more
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default Menu;
