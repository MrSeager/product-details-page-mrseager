'use client';
//Components
import { useState } from "react";
import CsBtn from "./CsBtn";
import SectionThreeItem from "./SectionThreeItem";

export default function SectionThree () {
    const [sect, setSect] = useState<'sustainability' | 'comfort' | 'durability' | 'versatility'>('sustainability');

    return(
        <div className="mt-20 flex flex-col gap-3 col-span-2">
            <h3 className="text-black font-semibold text-base/15 text-[50px]">Discover timeless elegance</h3>
            <p className="text-pretty">
                Step into a world where quality meets quintessential charm with our collection. Even thread weaves a promise of unparalleled quality,
                ensuring that each garment is not just a part of your wardrobe, but a piece of art. Here&apos;s the essenece of what makes our apparel the
                hallmark for those with an eye for excellence and a heart for the environment.
            </p>
            <div className="flex gap-8 border-b">
                <CsBtn 
                    title="sustainability"
                    sect={sect}
                    setSect={setSect}
                />
                <CsBtn 
                    title="comfort"
                    sect={sect}
                    setSect={setSect}
                />
                <CsBtn 
                    title="durability"
                    sect={sect}
                    setSect={setSect}
                />
                <CsBtn 
                    title="versatility"
                    sect={sect}
                    setSect={setSect}
                />
            </div>
            <div className="flex">
                <SectionThreeItem 
                    img='/images/yellow-desktop.jpg'
                    name='sustainability'
                    sect={sect}
                />
                <SectionThreeItem 
                    img='/images/black-desktop.jpg'
                    name='comfort'
                    sect={sect}
                />
                <SectionThreeItem 
                    img='/images/chair-desktop.jpg'
                    name='durability'
                    sect={sect}
                />
                <SectionThreeItem 
                    img='/images/clothes-desktop.jpg'
                    name='versatility'
                    sect={sect}
                />
            </div>
        </div>
    );
}