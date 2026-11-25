'use client';
//Components
import { useState } from "react";
import Image from "next/image";

interface SectionOneProps {
    images: string[];
}

export default function SectionOne({ images }: SectionOneProps) {
    const [selectedImage, setSelectedImage] = useState(images[0]);

    return(
        <div className="w-full">
            <div className="mb-4 overflow-hidden rounded-xl aspect-4/5 w-full flex items-center">
                <Image
                    src={selectedImage}
                    alt="Product"
                    className="w-full object-cover"
                    height={400}
                    width={200}
                />
            </div>
            
            <div className="flex gap-3 overflow-x-auto">
                {images.map((img) => (
                <button
                    key={img}
                    onClick={() => setSelectedImage(img)}
                    className={`cursor-pointer aspect-3/4 shrink-0 rounded-lg border-2 overflow-hidden duration-300 ${
                    selectedImage === img
                        ? "border-indigo-700"
                        : "border-transparent"
                    }`}
                >
                    <Image
                        src={img}
                        alt="thumbnails"
                        className="object-cover"
                        height={400}
                        width={175}
                    />
                </button>
                ))}
            </div>
        </div>
    );
}