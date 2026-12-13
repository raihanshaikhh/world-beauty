
import React from "react";
import { Link } from "react-router-dom";
import { premiumproducts } from "../data/Premiumproducts.jsx";

function Premiumcollection() {
    return (
        <main className="min-h-screen bg-[#FDF8F5]">

            {/* Page Header */}
            <section className="text-center px-5 pt-16 pb-12 md:pt-20 md:pb-16">
                <span className="text-xs uppercase tracking-[0.3em] text-[#9B7370]">
                    World Beauty
                </span>

                <h1 className="font-playfair text-4xl md:text-5xl text-[#342424] mt-4">
                    Premium Collection
                </h1>

                <p className="max-w-xl mx-auto mt-5 text-sm md:text-base text-[#806E6A] leading-relaxed">
                    Discover our exclusive selection of premium modest wear,
                    thoughtfully designed for timeless elegance.
                </p>

                <div className="w-16 h-[1px] bg-[#B98D87] mx-auto mt-8" />
            </section>

            {/* Product Listing */}
            <section className="max-w-7xl mx-auto px-5 sm:px-6 pb-20">

                <div className="flex items-center justify-between mb-8">
                    <h2 className="font-playfair text-xl md:text-2xl text-[#342424]">
                        Our Premium Pieces
                    </h2>

                    <span className="text-xs md:text-sm text-[#806E6A]">
                        {premiumproducts.length} Products
                    </span>
                </div>

                {premiumproducts.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-7 md:gap-y-12 ">

                        {premiumproducts.map((product) => (
                            <Link
                                to={`/product/${product.slug}`}
                                key={product.id}
                                className="group"
                            >

                                {/* Product Image */}
                                <div className="relative aspect-[2/4] overflow-hidden bg-[#F3EAE5] rounded-lg">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        loading="lazy"
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />

                                    <span className="absolute top-3 left-3 bg-[#7d4a4a] text-white text-[9px] md:text-[10px] uppercase tracking-wider px-3 py-1.5">
                                        Premium
                                    </span>
                                </div>


                                {/* Product Information */}
                                <div className="pt-4">
                                    <h3 className="font-playfair text-sm sm:text-base md:text-lg text-[#342424] group-hover:text-[#9B7370] transition-colors">
                                        {product.name}
                                    </h3>

                                    <p className="text-sm text-[#806E6A] mt-2">
                                        {product.price}
                                    </p>

                                    <span className="inline-block mt-3 text-[10px] md:text-xs uppercase tracking-wider text-[#7d4a4a] border-b border-[#7d4a4a] pb-1">
                                        View Details
                                    </span>
                                </div>
                            </Link>
                        ))}

                    </div>
                ) : (
                    <div className="text-center py-20">
                        <h3 className="font-playfair text-2xl text-[#342424]">
                            Coming Soon
                        </h3>
                        <p className="text-[#806E6A] mt-3">
                            Our premium collection will be available shortly.
                        </p>
                    </div>
                )}

            </section>
        </main>
    );
}

export default Premiumcollection;
