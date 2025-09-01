import { useReducer, createContext } from "react";
import Notes from "../utility/category";
import { useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

const notesContext = createContext(null);
const dispatchContext = createContext(null);

const notesObj = new Notes();
const text = `Lorem ipsum dolor sit, amet consectetur 
        adipisicing elit. Error, nemo ex tempore quisquam
        distinctio facere in doloribus quos numquam hic sunt
        corporis eaque, tenetur, alias deserunt! Vero fugit 
        inventore suscipit Lorem ipsum dolor sit amet consectetur
        adipisicing elit. Sint beatae possimus ipsum in? Officiis,
        fugiat itaque voluptatibus ullam, quam soluta dicta delectus 
        impedit recusandae, ipsa deserunt blanditiis qui exercitationem voluptates!`;
const initialNotes = [
  {
    id: 2,
    date: notesObj.getDate(),
    category: "General",
    starred: false,
    pinned: false,
    title:
      "since I was a kid, kew I was the shit showty keep wanna come around she trynna get hit </h2>",
    content: text,
  },
  {
    id: 1,
    date: notesObj.getDate(),
    category: "Ideas",
    starred: false,
    pinned: false,
    title: "Mohamed Moza",
    content: "<s>Ya bint 2nti 9ounbola</s>",
  },
  {
    id: 3,
    date: notesObj.getDate(),
    category: "Finance",
    starred: true,
    pinned: false,
    title: "Eslam Kabonga",
    content: "Wazeer 2gad3ana",
  },
];

function notesReducer(notes, action) {
  switch (action.type) {
    case "add": {
      return notesObj.addNote(notes, action.category);
    }
    case "update": {
      return notesObj.updateNote(notes, action.id);
    }
    case "delete": {
      return notesObj.deleteNote(notes, action.id);
    }
    case "toggleStar": {
      return notes.map((note) => {
        if (note.id === action.id) {
          return { ...note, starred: !note.starred };
        } else return note;
      });
    }
    case "togglePin": {
      return notes.map((note) => {
        if (note.id === action.id) {
          return { ...note, pinned: !note.pinned };
        } else return { ...note, pinned: false };
      });
    }
    default: {
      return notes;
    }
  }
}

const useCustomEdit = (content, theStyle = "", editable = false) => {
  return useEditor({
    extensions: [StarterKit],
    content: content,
    editable: editable,
    editorProps: {
      attributes: {
        class: theStyle,
      },
    },
  });
};
export { notesContext, dispatchContext, notesObj, useCustomEdit };

function CntxProvider({ children }) {
  const [notes, dispatch] = useReducer(notesReducer, initialNotes);
  return (
    <notesContext.Provider value={notes}>
      <dispatchContext.Provider value={dispatch}>
        {children}
      </dispatchContext.Provider>
    </notesContext.Provider>
  );
}
export default CntxProvider;
