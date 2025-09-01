import Card from './note-card';
import { useState, useContext } from 'react';
import NoteEditor from './note-editor';
import { notesContext, notesObj } from '../hooks/use-notes';


const NotesList = ({toEdit, setToEdit, category, sortBy}) => {
    const notes = useContext(notesContext);
    const toShow = notesObj.categorize(notes).find(cat => 
        cat.name === category
    );
    notesObj.sort(toShow.count, 'newest');
    return (
        <div className={`grid gap-x-4 gap-y-10 p-5
        transition-transform duration-200 ease-in-out
        absolute inset-0
        grid-cols-[repeat(auto-fit,minmax(290px,1fr))]
        rounded-lg overflow-auto
        ${toEdit ? '-translate-x-full': 'translate-x-0'}`}>
            {toShow.count.map((note, index) => 
            <Card key={index} call={setToEdit} holds={note}/>)}
        </div>
    )
    
};

function NoteContainer({ category, sortBy }) {
    const [editing, setEditing] = useState(null);

    return (
        <div className="bg-creamy-light relative
        overflow-hidden">
            <NotesList toEdit={editing} sortBy={sortBy}
            setToEdit={setEditing} category={category}/>
            <NoteEditor toEdit={editing} 
            setToEdit={setEditing} />
        </div>
    )
};

export default NoteContainer;