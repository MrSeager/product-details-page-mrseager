//Components
import Image from "next/image";

interface SectionFourItemProps{
    img: string;
    name: string;
    color: string;
    sale: boolean;
    cost: number;
    saleCost?: number;
    colors: string[];
}

export default function SectionFourItem({ img, name, color, sale, cost, saleCost, colors }: SectionFourItemProps) {
    return(
        <div 
            className="flex flex-col gap-2 cursor-pointer duration-300
                        hover:scale-103"
        >
            <div className="mb-3 aspect-1/1 overflow-hidden flex items-center rounded-md">
                <Image 
                    src={img}
                    alt={name}
                    width={1000}
                    height={1000}
                />
            </div>
            <p className="text-black text-sm">{color}</p>
            <h3 className="text-black text-xl font-semibold">{name}</h3>
            {!sale ? 
                <p>${cost}</p>
                :
                <div className="flex items-center gap-5">
                    <p>${saleCost}</p>
                    <p className="text-xs line-through">${cost}</p>
                </div>
            }
            <div className="flex gap-3">
                {colors.map((col) => (
                    <span 
                        key={col} 
                        className={`aspect-1/1 ${col} border w-5 rounded-full`} 
                    />
                ))}
            </div>
        </div>
    );
}