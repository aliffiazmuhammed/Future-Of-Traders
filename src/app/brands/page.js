import BrandsClient from "@/components/ClientComponents/BrandsPage/BrandsClient";

export const metadata = {
    title: "Our Brands | Future of Traders",
    description: "Discover our premium brands: FOT FIX, Asmak, Standby Hub, and FOT Care.",
};

export default function Brands() {
    return (
        <main>
            <BrandsClient />
        </main>
    );
}
