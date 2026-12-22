'use client';
//Components
import SectionOne from "./SectionOne";
import SectionTwo from "./SectionTwo";
import SectionThree from "./SectionThree";
import SectionFour from "./SectionFour";
import FooterComponent from "./FooterComponent";
//Data
import productDataJson from "@/src/data/productData.json";

type ProductData = typeof productDataJson;

interface MainComponentProps {
    productData: ProductData ;
}

export default function MainComponent({ productData }: MainComponentProps) {
   
    return (
        <main className="select-none flex flex-1 w-full flex-col items-center justify-between px-5 lg:px-10 pb-5">
            <div className="max-w-[120rem] w-full flex flex-col lg:grid grid-cols-2 gap-2 p-5 lg:p-20 bg-white shadow-md rounded-md gap-10">
                <SectionOne 
                    images={productData[0].imageUrls}
                />
                <SectionTwo 
                    productData={productData}
                />
                <SectionThree />
                <SectionFour />
                <FooterComponent />
            </div>
        </main>
    );
}