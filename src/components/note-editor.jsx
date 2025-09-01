import { notesContext, notesObj, useCustomEdit } from "../hooks/use-notes";
import { useContext, useState } from "react";
import useCurEditState from "../hooks/tptap-editor";
import {
  ArrowLeftIcon,
  Bold,
  Underline,
  Strikethrough,
  Italic,
  List,
  ListOrdered,
  ListChecks,
} from "lucide-react";
import { EditorContent } from "@tiptap/react";

const EditorHeader = ({ date, call }) => {
  const notes = useContext(notesContext);
  const cats = notesObj.categorize(notes);
  return (
    <div className="bg-blue-300 flex justify-between">
      <button
        className="p-2 flex rounded-sm hover:bg-slate-300"
        onClick={() => call(null)}
      >
        <ArrowLeftIcon /> Back
      </button>
      <p className="p-2">Last updated at {notesObj.formatDate(date)}</p>
      <select className="p-2 bg-transparent focus:outline-none">
        {cats.map((cat) => {
          return <option>{cat.name}</option>;
        })}
      </select>
    </div>
  );
};
const TitleEditor = ({ title, setEditor }) => {
  const editor = useCustomEdit(title, true);
  return (
    <EditorContent
      editor={editor}
      className="focus:outline-none
        bg-violet-300 p-4"
      onFocus={() => setEditor(editor)}
    />
  );
};

const EditorTools = ({ editor }) => {
  if (!editor) {return null};
  const editorState = useCurEditState(editor);
  
  return (
    <div className="bg-green-300 flex justify-around">
      <div className="flex border-r border-gray-800 px-2">
        <select className="cursor-pointer bg-transparent focus:outline-none">
          <option
            onClick={() =>
              editor.chain().focus().toggleHeading({ level: 1 }).run()
            }
            className={editorState.isHeading1 ? "is-active" : ""}
          >
            Large
          </option>
          <option
            onClick={() =>
              editor.chain().focus().toggleHeading({ level: 3 }).run()
            }
            className={editorState.isHeading3 ? "is-active" : ""}
          >
            Medium
          </option>
          <option
            onClick={() =>
              editor.chain().focus().toggleHeading({ level: 6 }).run()
            }
            className={editorState.isHeading6 ? "is-active" : ""}
          >
            Small
          </option>
        </select>
      </div>
      <div className="flex border-r border-gray-800 px-2">
        <button
          className={`rounded-md hover:bg-gray-300 p-3 ${
            editorState.isBold ? "is-active" : ""
          }`}
          onClick={() => editor.chain().focus().toggleBold().run()}
          disabled={!editorState.canBold}
        >
          <Bold />
        </button>
        <button
          className={`rounded-md hover:bg-gray-300 p-3 ${
            editorState.Strike ? "is-active" : ""
          }`}
          onClick={() => editor.chain().focus().toggleStrike().run()}
          disabled={!editorState.canStrike}
        >
          <Strikethrough />
        </button>
        <button
          className={`rounded-md hover:bg-gray-300 p-3 ${
            editorState.isUnderline ? "is-active" : ""
          }`}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          disabled={!editorState.canUnderline}
        >
          <Underline />
        </button>
        <button
          className={`rounded-md hover:bg-gray-300 p-3 ${
            editorState.isItalic ? "is-active" : ""
          }`}
          onClick={() => editor.chain().focus().toggleItalic().run()}
          disabled={!editorState.canItalic}
        >
          <Italic />
        </button>
      </div>
      <div className="flex border-r border-gray-800 px-2">
        <button
          className={`rounded-md hover:bg-gray-300 p-3 ${
            editorState.isBulletList && "is-active"
          }`}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          <List />
        </button>
        <button
          className={`rounded-md hover:bg-gray-300 p-3 ${
            editorState.isOrderedList && "is-active"
          }`}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          <ListOrdered />
        </button>
        <button
          className={`rounded-md hover:bg-gray-300 p-3 ${
            editorState.isOrderedList && "is-active"
          }`}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          <ListChecks />
        </button>
      </div>
    </div>
  );
};

const BodyEditor = ({ content, setEditor }) => {
  const editor = useCustomEdit(content, true);
  return <EditorContent editor={editor} className="border p-5 bg-green-300" />;
};

const NoteEditor = ({ toEdit, setToEdit }) => {
  // initialize editor state lazily
  const [curEditor, setCurEdit] = useState(null);
  const notes = useContext(notesContext);
  const note = toEdit
    ? notes.find((n) => n.id === toEdit)
    : notesObj.emptyNote();
  return (
    <div
      className={`bg-yellow-300 flex w-full h-full justify-self-center
        flex-col transition-transform duration-200 ease-in-out
        ${toEdit ? "translate-x-0 max-w-[800px]" : "translate-x-full"}`}
    >
      {/*<EditorHeader date={note.date} call={setToEdit} />*/}
      <EditorTools editor={curEditor} />
      <TitleEditor title={note.title} setEditor={setCurEdit} />
      <BodyEditor content={note.content} setEditor={setCurEdit} />
    </div>
  );
};

export default NoteEditor;
