'use client';
//Components
import { useState } from "react";
import CsBtn from "./CsBtn";
import SectionThreeItem from "./SectionThreeItem";
import GridIconItem from "./GridIconItem";
//Icons
import { RiRecycleLine, RiPaintLine, RiPlantLine, RiWaterFlashLine } from "react-icons/ri";
import { RiTShirtLine, RiHandHeartLine, RiWindyFill, RiColorFilterLine } from "react-icons/ri";
import { RiStackLine, RiScales2Line, RiShieldStarLine, RiPriceTag2Line } from "react-icons/ri";
import { RiRainbowLine, RiShirtLine, RiInfinityLine, RiShapesLine } from "react-icons/ri";

export default function SectionThree () {
    const [sect, setSect] = useState<'sustainability' | 'comfort' | 'durability' | 'versatility'>('sustainability');

    return(
        <div className="mt-20 flex flex-col items-center gap-3 col-span-2 w-full">
            <h3 className="text-black font-semibold text-base/15 text-[50px]">Discover timeless elegance</h3>
            <p className="text-pretty">
                Step into a world where quality meets quintessential charm with our collection. Even thread weaves a promise of unparalleled quality,
                ensuring that each garment is not just a part of your wardrobe, but a piece of art. Here&apos;s the essenece of what makes our apparel the
                hallmark for those with an eye for excellence and a heart for the environment.
            </p>
            <div className="w-full md:max-w-full md:w-full overflow-x-auto scrollbar-none border-b">
                <div className="flex w-max gap-3 md:gap-8">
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
            </div>
            <div className="flex w-full">
                <SectionThreeItem 
                    img='/images/yellow-desktop.jpg'
                    name='sustainability'
                    sect={sect}
                    title="Eco-Frienfly Choice"
                    dis="With our sustainable approach, we curate clothing that makes a statement of care-care for the planet, and for the art of fashion."
                    gridIcons={
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-5 gap-x-10 w-full lg:w-auto">
                            <GridIconItem 
                                icon={<RiRecycleLine size={30} />}
                                title="Recycled Materials"
                            />
                            <GridIconItem 
                                icon={<RiPaintLine size={30} />}
                                title="Low Impact Dye"
                            />
                            <GridIconItem 
                                icon={<RiPlantLine size={30} />}
                                title="Carbon Neutral"
                            />
                            <GridIconItem 
                                icon={<RiWaterFlashLine size={30} />}
                                title="Water Conservation"
                            />
                        </div>
                    }
                />
                <SectionThreeItem 
                    img='/images/black-desktop.jpg'
                    name='comfort'
                    sect={sect}
                    title="Uncompromised Comfort"
                    dis="Our garments are a sanctuary of softness, tailored to drape gracefully and allow for freedom of movement."
                    gridIcons={
                        <div className="grid grid-cols-2 gap-y-5 gap-x-10 w-full lg:w-auto">
                            <GridIconItem 
                                icon={<RiTShirtLine size={30} />}
                                title="Ergonomic Fits"
                            />
                            <GridIconItem 
                                icon={<RiHandHeartLine size={30} />}
                                title="Soft-to-the-Touch Fabric"
                            />
                            <GridIconItem 
                                icon={<RiWindyFill  size={30} />}
                                title="Breathable Weaves"
                            />
                            <GridIconItem 
                                icon={<RiColorFilterLine size={30} />}
                                title="Thoughtful Design"
                            />
                        </div>
                    }
                />
                <SectionThreeItem 
                    img='/images/chair-desktop.jpg'
                    name='durability'
                    sect={sect}
                    title="Build to Last"
                    dis="Here's to apparel that you can trust to look as good as new, wear after wear, year after year."
                    gridIcons={
                        <div className="grid grid-cols-2 gap-y-5 gap-x-10 w-full lg:w-auto">
                            <GridIconItem 
                                icon={<RiStackLine size={30} />}
                                title="Reinforced Construction"
                            />
                            <GridIconItem 
                                icon={<RiScales2Line size={30} />}
                                title="Quality Control"
                            />
                            <GridIconItem 
                                icon={<RiShieldStarLine  size={30} />}
                                title="Material Resilience"
                            />
                            <GridIconItem 
                                icon={<RiPriceTag2Line size={30} />}
                                title="Warranty and Repair"
                            />
                        </div>
                    }
                />
                <SectionThreeItem 
                    img='/images/clothes-desktop.jpg'
                    name='versatility'
                    sect={sect}
                    title="Versatile by Design"
                    dis="Our pieces a celebration of versatility, offering a range of styles that are as perfect for a business meeting as they are for a casual brunch."
                    gridIcons={
                        <div className="grid grid-cols-2 gap-y-5 gap-x-10 w-full lg:w-auto">
                            <GridIconItem 
                                icon={<RiRainbowLine size={30} />}
                                title="Adaptive Style"
                            />
                            <GridIconItem 
                                icon={<RiShirtLine size={30} />}
                                title="Functional Fashion"
                            />
                            <GridIconItem 
                                icon={<RiInfinityLine  size={30} />}
                                title="Timeless Aesthetics"
                            />
                            <GridIconItem 
                                icon={<RiShapesLine size={30} />}
                                title="Mix-andMatch Potential"
                            />
                        </div>
                    }
                />
            </div>
        </div>
    );
}