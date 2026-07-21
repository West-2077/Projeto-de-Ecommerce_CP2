"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const images = [
    "/images/hero/PS2.png",
    "/images/hero/Switch.png",
    "/images/hero/Xbox.png",
];

export default function Hero() {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            handleNext();
        }, 5000);
        return () => clearInterval(interval);
    }, [currentIndex]);

    const handlePrev = () => {
        setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    const handleNext = () => {
        setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };

    return (
        <div className="w-full bg-[#F5F7FA] py-8 flex justify-center px-4">
            <div className="relative w-full max-w-5xl flex items-center group">

                <div className="w-full relative overflow-hidden rounded-3xl shadow-xl">
                    {/* Usamos a primeira imagem invisível apenas para dar a altura e proporção corretas ao carrossel */}
                    <div className="w-full pointer-events-none">
                        <Image
                            src={images[0]}
                            alt="Placeholder"
                            width={1920}
                            height={800}
                            className="w-full h-auto opacity-0"
                            priority
                        />
                    </div>

                    {/* Imagens Reais se sobrepondo com transição de opacidade */}
                    {images.map((src, index) => (
                        <Image
                            key={index}
                            src={src}
                            alt={`Banner ${index + 1}`}
                            fill
                            className={`object-cover transition-opacity duration-1000 ease-in-out ${
                                currentIndex === index ? "opacity-100 z-10" : "opacity-0 z-0"
                            }`}
                            priority={index === 0}
                        />
                    ))}
                </div>

                <button
                    onClick={handlePrev}
                    className="absolute left-4 z-10 p-3 bg-white/90 backdrop-blur-md rounded-full shadow-lg text-gray-800 hover:bg-white hover:scale-110 transition-all opacity-0 group-hover:opacity-100"
                    aria-label="Anterior"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2.5}
                        stroke="currentColor"
                        className="w-6 h-6"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                    </svg>
                </button>

                <button
                    onClick={handleNext}
                    className="absolute right-4 z-10 p-3 bg-white/90 backdrop-blur-md rounded-full shadow-lg text-gray-800 hover:bg-white hover:scale-110 transition-all opacity-0 group-hover:opacity-100"
                    aria-label="Próximo"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2.5}
                        stroke="currentColor"
                        className="w-6 h-6"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                </button>

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {images.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`w-3 h-3 rounded-full transition-all ${currentIndex === index
                                ? "bg-white scale-125"
                                : "bg-white/50 hover:bg-white/80"
                                }`}
                            aria-label={`Ir para a imagem ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
