'use client';
//Components
import { useState } from "react";
//Icons
import { CiCircleMinus, CiCirclePlus } from "react-icons/ci";

interface SectionTwoItemProps{
    title: string;
    description: string[];
}

export default function SectionTwoItem({ title, description }: SectionTwoItemProps) {
    const [open, setOpen] = useState<boolean>(false);

    return(
        <div className="w-full flex flex-col pb-3 ease-in-out">
            <button
                type="button"
                onClick={() => setOpen(!open)}
                className="cursor-pointer flex w-full justify-between items-center text-black font-semibold"
            >
                {title} {open ? <CiCircleMinus size={25} /> : <CiCirclePlus size={25} />}
            </button>
            <ul className={`duration-300 list-disc list-inside overflow-hidden ${open ? 'max-h-0 p-0' : 'max-h-300'}`}>
                {description.map((desc) => (
                    <li key={desc}>{desc}</li>
                ))}
            </ul>
        </div>
    );
}