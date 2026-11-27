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
            className={`duration-300 overflow-hidden flex items-center max-h-65 ease-in-out gap-5 py-3 ${name === sect ? 'w-full' : 'w-0'}`}
        >   
            <div className="rounded-xl overflow-hidden h-full">
                <Image 
                    src={img}
                    alt="yellow"
                    width={551}
                    height={384}
                    className="h-full w-full"
                />
            </div>
            <div className="flex flex-col gap-3 py-2 h-full items-start justify-between">
                <h3 className="text-black font-semibold text-2xl">{title}</h3>
                <p className="mb-auto">{dis}</p>
                {gridIcons}
            </div>
        </div>
    );
}