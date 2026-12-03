//Components
import Image from "next/image";

interface SectionThreeItemProps {
    img: string;
    name: 'sustainability' | 'comfort' | 'durability' | 'versatility';
    sect: 'sustainability' | 'comfort' | 'durability' | 'versatility';
    title: string;
    dis: string;
    gridIcons: React.ReactNode;
}

export default function SectionThreeItem({ img, name, sect, title, dis, gridIcons }: SectionThreeItemProps) {
    return(
        <div
            className={`duration-300 lg:max-h-65 overflow-hidden flex flex-col lg:flex-row ease-in-out gap-5 py-3 ${name === sect ? 'w-full' : 'w-0'}`}
        >   
            <div className="rounded-xl overflow-hidden w-full lg:w-auto aspect-3/2">
                <Image 
                    src={img}
                    alt="yellow"
                    width={551}
                    height={384}
                    className="w-full h-full"
                />
            </div>
            <div className="flex flex-col gap-3 py-2 lg:h-full items-start justify-between">
                <h3 className="text-black font-semibold text-2xl">{title}</h3>
                <p className="mb-auto">{dis}</p>
                {gridIcons}
            </div>
        </div>
    );
}