'use client';
//Components
import { useState } from "react";
import Image from "next/image";
//Embla Carousel
import useEmblaCarousel from "embla-carousel-react";

interface SectionOneProps {
    images: string[];
}

export default function SectionOne({ images }: SectionOneProps) {
    const [selectedImage, setSelectedImage] = useState(images[0]);

    const [emblaRef, emblaApi] = useEmblaCarousel({
        containScroll: "keepSnaps",
        align: "start",
    });

    const handleThumbnailClick = (img: string, index: number) => {
        setSelectedImage(img);
        emblaApi?.scrollTo(index);
    };

    return(
        <div className="w-full flex flex-col items-center">
            <div className="mb-4 overflow-hidden rounded-xl aspect-4/5 w-full flex items-center">
                <Image
                    src={selectedImage}
                    alt="Product"
                    className="w-full object-cover pointer-events-none"
                    height={400}
                    width={200}
                />
            </div>
            
            <div ref={emblaRef} className="overflow-hidden">
                <div className="flex gap-3">
                    {images.map((img, index) => (
                    <button
                        key={img}
                        onClick={() => handleThumbnailClick(img, index)}
                        className={`cursor-pointer aspect-3/4 shrink-0 rounded-lg border-2 overflow-hidden duration-300 ${
                        selectedImage === img
                            ? "border-indigo-700"
                            : "border-transparent"
                        }`}
                    >
                        <Image
                            src={img}
                            alt="thumbnails"
                            className="object-cover pointer-events-none"
                            height={400}
                            width={175}
                        />
                    </button>
                    ))}
                </div>
            </div>
        </div>
    );
}