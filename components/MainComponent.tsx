'use client';
//Components
import SectionTwo from "./SectionTwo";
//Data
import productDataJson from "@/src/data/productData.json";

type ProductData = typeof productDataJson;

interface MainComponentProps {
    productData: ProductData ;
}

export default function MainComponent({ productData }: MainComponentProps) {
   
    return (
        <main className="flex flex-1 w-full flex-col items-center justify-between px-10">
            <div className="max-w-[120rem] grid grid-cols-2 gap-2 py-10 px-5 bg-white shadow-md rounded-md">
                <div>

                </div>
                <SectionTwo 
                    productData={productData}
                />
            </div>
        </main>
    );
}