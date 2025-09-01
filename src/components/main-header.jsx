import { notesContext, notesObj } from "../hooks/use-notes";
import { useContext } from "react";
const Indicator = ({ category }) => {
    return(
        <div className="flex flex-col">
            <span className="flex justify-between items-center">
                <span className="text-xl font-bold">{category.name}</span>
            </span>
            <span>Total of: {category.count.length} Notes</span>
        </div>
    )
};

const Sorted = () => {
    return (
        <div className="flex items-center">
            <span>Sorted by: </span>
            <select className="h-7 active:outline-none 
            rounded-md cursor-pointer">
                <option value="">newest</option>
                <option value="">oldest</option>
                <option value="">A to Z</option>
                <option value="">Z to A</option>
            </select>
        </div>
    )
}


function MainHeader ({ category }) {
    const notes = useContext(notesContext);
    const cat = notesObj.categorize(notes).find(cat => cat.name === category);
    return(
        <div className="px-4 flex 
        justify-between">
            <Indicator category={cat} />
            <Sorted /> 
        </div>
    )
};

export default MainHeader;