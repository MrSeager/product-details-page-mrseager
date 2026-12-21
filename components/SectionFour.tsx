//Components
import SectionFourItem from "./SectionFourItem";

export default function SectionFour() {
    return(
        <div className="flex flex-col gap-5 col-span-2 w-full">
            <h3 className="text-3xl font-semibold text-black">In this collection</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 w-full">
                <SectionFourItem 
                    img="https://vaqybtnqyonvlwtskzmv.supabase.co/storage/v1/object/public/e-commerce-track-images/urban-drift-bucket-hat/urban-drift-bucket-hat-1.jpg"
                    name='Urban Drift Bucket Hat'
                    color="Black"
                    sale={false}
                    cost={15}
                    colors={['bg-black', 'bg-white']}
                />
                <SectionFourItem 
                    img="https://vaqybtnqyonvlwtskzmv.supabase.co/storage/v1/object/public/e-commerce-track-images/metro-hoodie/metro-hoodie-1.jpg"
                    name='Metro Hoodie'
                    color="Black"
                    sale={true}
                    cost={90}
                    saleCost={81}
                    colors={['bg-black']}
                />
                <SectionFourItem 
                    img="https://vaqybtnqyonvlwtskzmv.supabase.co/storage/v1/object/public/e-commerce-track-images/azure-attitude-shades/azure-attitude-shades-1.jpg"
                    name='Azure Attitude Shades'
                    color="Blue"
                    sale={false}
                    cost={15}
                    colors={['bg-blue-600']}
                />
                <SectionFourItem 
                    img="https://vaqybtnqyonvlwtskzmv.supabase.co/storage/v1/object/public/e-commerce-track-images/city-quilted-jacket/city-quilted-jacket-1.jpg"
                    name='City Quilted Jacket'
                    color="White"
                    sale={false}
                    cost={15}
                    colors={['bg-white']}
                />
            </div>
        </div>
    );
}