//Components
import Image from "next/image";

interface SectionThreeItemProps {
    img: string;
    name: 'sustainability' | 'comfort' | 'durability' | 'versatility';
    sect: 'sustainability' | 'comfort' | 'durability' | 'versatility';
}

export default function SectionThreeItem({ img, name, sect }: SectionThreeItemProps) {
    return(
        <div
            className={`duration-300 overflow-hidden ${name === sect ? 'w-full' : 'w-0'}`}
        >
            <Image 
                src={img}
                alt="yellow"
                width={300}
                height={200}
                className="rounded-md"
            />
        </div>
    );
}