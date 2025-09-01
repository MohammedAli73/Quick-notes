import { notesObj, notesContext } from "../hooks/use-notes";
import { useContext } from "react";
const NavButton = ({category, onChangeCat, at}) => {

    return (
        <button className={`w-1/1 mx-1 rounded-md
        border-creamy ${!at &&'hover:bg-creamy'} ${at && 'bg-yellow-400'}
        flex items-center h-11 justify-around`} onClick={() => onChangeCat(category.name)}>
            <span className=" w-24 font-bold text-left truncate
            text-ellipsis overflow-hidden
            ml-12 ">{category.name}</span>
            <span className="text-xs">{category.count.length}</span>
        </button>
    )
};


function NavBar({ category, onNavTo }) {
    const notes = useContext(notesContext);
    const categories = notesObj.categorize(notes);
    return (
        <nav className="flex flex-col row-span-2">
            <h2 className="font-extrabold border-b border-gray-800
            h-16 p-3 text-3xl">
                Categories
            </h2>
            <div className="flex flex-col mt-3">
                {categories.map((cat, index) => <NavButton key={index} category={cat}
                onChangeCat={onNavTo} at={cat.name === category}/>)}
            </div>
        </nav>
    )
};


export default NavBar;