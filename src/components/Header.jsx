import { useCart } from "../context/CartContext";

function Header() {
    const { totalCount } = useCart();

    return (
        <header className="sticky top-0 z-20 bg-white">
            <div className="flex items-center justify-between px-4 py-3 ">


                <div className="flex items-center gap-3">

                    <span className="text-xl md:hidden cursor-pointer">
                        ←
                    </span>

                    <h1 className="text-base font-semibold text-gray-500">
                        UNI Resto Cafe
                    </h1>
                </div>

                <div className="flex items-center gap-3">

                    <span className="text-sm font-medium text-gray-500">
                        My Orders
                    </span>


                    <div className="relative text-xl">
                        🛒
                        <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs min-w-[18px] h-[18px] flex items-center justify-center rounded-full">
                            {totalCount}
                        </span>

                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;
