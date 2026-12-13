
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { products } from "../data/products";
import { premiumProducts } from "../data/premiumProducts.js";
import { FaWhatsapp } from "react-icons/fa";

function ProductDetails() {
  const { slug } = useParams();

  const allProducts = [...products, ...premiumProducts];

  const product = allProducts.find(
    (item) => item.slug === slug
  );

  const [selectedSize, setSelectedSize] = useState("");
  const [activeImage, setActiveImage] = useState(null);

  const images = product
    ? product.images?.length
      ? product.images
      : [product.image]
    : [];

  const displayImage = activeImage || images[0];

  useEffect(() => {
    setSelectedSize(product?.sizes?.[0] || "");
    setActiveImage(null);
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#FDF8F5]">
        <h2 className="font-playfair text-3xl text-[#342424]">
          Product Not Found
        </h2>
        <Link to="/" className="mt-5 text-[#7d4a4a] underline">
          Back to Home
        </Link>
      </div>
    );
  }

  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER;

  const message = `Hello World Beauty! I'm interested in ordering:

Product: ${product.name}
Price: ${product.price}
Size: ${selectedSize || "Not selected"}
Product Link: ${window.location.href}`;

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <main className="bg-[#FDF8F5] min-h-screen py-10 md:py-16">

      <div className="max-w-7xl mx-auto px-5 md:px-8">

        {/* Breadcrumb */}
        <div className="text-xs text-[#9B8580] mb-8">
          <Link to="/" className="hover:text-[#7d4a4a]">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/products" className="hover:text-[#7d4a4a]">Collections</Link>
          <span className="mx-2">/</span>
          <span className="text-[#342424]">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">

          {/* LEFT: Product Gallery */}
          <div>
            <div className="bg-[#F3EAE5] rounded-xl overflow-hidden">
              <img
                src={displayImage}
                alt={product.name}
                className="w-full aspect-[3/5] object-cover"
              />
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-3 mt-4 overflow-x-auto">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImage(image)}
                    className={`w-20 h-24 flex-shrink-0 overflow-hidden rounded-lg border-2 ${
                      displayImage === image
                        ? "border-[#7d4a4a]"
                        : "border-transparent"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: Product Information */}
          <div className="lg:sticky lg:top-28 lg:self-start">

            <span className="text-xs uppercase tracking-[0.25em] text-[#9B7370]">
              {premiumProducts.some((item) => item.slug === slug)
                ? "Premium Collection"
                : "World Beauty Collection"}
            </span>

            <h1 className="font-playfair text-3xl md:text-4xl text-[#342424] mt-3 leading-tight">
              {product.name}
            </h1>

            <p className="text-xl text-[#9B6666] mt-4 font-medium">
              {product.price}
            </p>

            <div className="w-full h-px bg-[#EADBD6] my-6" />

            {/* Description */}
            <p className="text-sm leading-7 text-[#806E6A]">
              {product.description}
            </p>

            {/* Fabric */}
            <div className="mt-7">
              <h3 className="text-sm font-semibold text-[#342424] mb-2">
                Fabric
              </h3>
              <p className="text-sm text-[#806E6A]">
                {product.fabric || "Please contact us for fabric details."}
              </p>
            </div>

            {/* Size Selection */}
            <div className="mt-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-[#342424]">
                  Select Your Size
                </h3>
                <span className="text-xs text-[#9B7370]">
                  Choose a size
                </span>
              </div>

              <div className="flex flex-wrap gap-3">
                {product.sizes?.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-11 h-11 rounded-full border text-sm transition-all ${
                      selectedSize === size
                        ? "bg-[#7d4a4a] border-[#7d4a4a] text-white"
                        : "border-[#DCCBC5] text-[#342424] hover:border-[#7d4a4a]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* WhatsApp Order */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => {
                if (!selectedSize || !whatsappNumber) {
                  event.preventDefault();
                }
              }}
              className={`mt-9 w-full flex items-center justify-center gap-3 py-4 rounded-full text-white font-medium transition-colors ${
                selectedSize && whatsappNumber
                  ? "bg-[#20C968] hover:bg-[#18A957]"
                  : "bg-gray-400 cursor-not-allowed"
              }`}
            >
              <FaWhatsapp size={20} />
              {selectedSize
                ? "Order on WhatsApp"
                : "Select a Size to Continue"}
            </a>

            <p className="text-center text-xs text-[#9B8580] mt-3">
              Contact us directly to place your order.
            </p>

            {/* Product Information Accordions */}
            <div className="mt-10 border-t border-[#EADBD6]">

              <details className="border-b border-[#EADBD6] py-5" open>
                <summary className="cursor-pointer flex justify-between items-center text-sm font-medium text-[#342424]">
                  Product Description
                  <span>+</span>
                </summary>
                <p className="text-sm text-[#806E6A] leading-7 mt-4">
                  {product.description}
                </p>
              </details>

              <details className="border-b border-[#EADBD6] py-5">
                <summary className="cursor-pointer flex justify-between items-center text-sm font-medium text-[#342424]">
                  Fabric & Material
                  <span>+</span>
                </summary>
                <p className="text-sm text-[#806E6A] leading-7 mt-4">
                  {product.fabric || "Contact us for more information about the fabric."}
                </p>
              </details>

              <details className="border-b border-[#EADBD6] py-5">
                <summary className="cursor-pointer flex justify-between items-center text-sm font-medium text-[#342424]">
                  Available Sizes
                  <span>+</span>
                </summary>
                <p className="text-sm text-[#806E6A] leading-7 mt-4">
                  {product.sizes?.join(", ")}
                </p>
              </details>

              <details className="border-b border-[#EADBD6] py-5">
                <summary className="cursor-pointer flex justify-between items-center text-sm font-medium text-[#342424]">
                  Shipping & Returns
                  <span>+</span>
                </summary>
                <p className="text-sm text-[#806E6A] leading-7 mt-4">
                  Please refer to our shipping policy for delivery
                  and return information.
                  <Link
                    to="/shipping-policy"
                    className="text-[#7d4a4a] underline ml-1"
                  >
                    Read Shipping Policy
                  </Link>
                </p>
              </details>

            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
