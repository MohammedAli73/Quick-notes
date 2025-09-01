import { Hash, SearchIcon, UserCircle2Icon, Moon, SunDim } from "lucide-react";
import { useState, useContext, createContext } from "react";

const Logo = () => {
    return (
        <div className="w-1/4 flex justify-start items-center px-3">
            <Hash className="text-purple-500"/>
            <h2 className="text-purple-500 text-lg font-black">Quick Notes</h2>
        </div>
    )
};

const Search = () => {
    return(
        <div className="w-5/12 px-3 pb-2 flex flex-cols items-end">
            <SearchIcon className="text-gray-500 translate-x-[110%]"/>
            <input type="text" className="rounded-lg focus:outline-none
             h-[25px] w-1/1 px-7 py-3 max-w-[400px] bg-gray-200"
            placeholder="Type a keyword..." />
        </div>
    )
};

const Account = () => {
    const [isLight, setIsLight] = useState(true);
    return (
        <div className="w-1/3 h-1/2 border-l border-gray-800
        translate-y-1/2 flex justify-around items-center">
            <span className="rounded-md hover:bg-gray-500 cursor-pointer" 
            onClick={() => setIsLight(!isLight)}>
                {isLight ? <SunDim size={34} /> : <Moon size={34} />}
            </span>
            <span className="rounded-md hover:bg-gray-500 cursor-pointer">
                <UserCircle2Icon size={34} />
            </span>
        </div>
    )
}
function Header() {
    return (
        <header className="flex justify-between border-b 
        col-span-2 border-gray-800">
            <Logo />
            <Search />
            <Account />
        </header>
    )
};

export default Header;