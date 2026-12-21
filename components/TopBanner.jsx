const TopBanner = () => {
    const bannerItems = [
        "Move Your Cargo With Confidence ✨",
        "Air, Sea & Road Freight Solutions from Dubai ✈️",
        "Your Global Freight Forwarding Partner 🌍",
        "Simplify Your Import & Export Shipments 📦",
        "Door-to-Door Freight Coordination 🚚",
        "Get a Freight Quote for Your Next Shipment ✨",
        "Connecting Dubai to Global Destinations 🌐",
        "Reliable International Shipping Solutions ⚓",
    ];

    return (
        <div className="sticky top-0 z-50 w-full overflow-hidden bg-[#8F1F42] text-white shadow-sm">

            <div className="flex w-max animate-marquee whitespace-nowrap">

                {[...bannerItems, ...bannerItems].map((item, index) => (
                    <div
                        key={index}
                        className="flex shrink-0 items-center"
                    >
                        <span className="px-6 py-2 text-xs font-medium tracking-wide">
                            {item}
                        </span>

                        <span className="text-xs font-bold text-[#173B70]">
                            ✦
                        </span>
                    </div>
                ))}

            </div>
        </div>
    );
};

export default TopBanner;