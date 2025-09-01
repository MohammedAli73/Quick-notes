import { Pin, PinOff, Star, Trash2 } from "lucide-react";
import React from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import { dispatchContext, notesObj, useCustomEdit } from "../hooks/use-notes";
import StarterKit from "@tiptap/starter-kit";

const Edit = ({ note }) => {
  const dispatch = React.useContext(dispatchContext);
  const starred = note.starred;
  const at = note.id;

  return (
    <div
      className="bg-gray-200 w-1/3 p-1 flex 
        justify-between rounded-tr-md text-yellow-500"
    >
      <span
        className={`${
          !starred && "opacity-0"
        } group-hover:opacity-[1] transition-opacity
            hover:bg-gray-100 rounded-sm cursor-pointer duration-200 ease-in-out`}
        onClick={(e) => {
          e.stopPropagation();
          dispatch({ type: "toggleStar", id: at });
        }}
      >
        <Star className={`transiton-colors ${starred ? "fill-current" : ""}`} />
      </span>
      <span
        className={`${
          !note.pinned && "opacity-0"
        } group-hover:opacity-[1] transition-opacity
            hover:bg-gray-100 rounded-sm cursor-pointer duration-200 ease-in-out`}
        onClick={(e) => {
          e.stopPropagation();
          dispatch({ type: "togglePin", id: at });
        }}
      >
        {note.pinned ? <PinOff /> : <Pin />}
      </span>
      <span
        className="opacity-0 group-hover:opacity-[1] hover:bg-gray-100 rounded-sm
             cursor-pointe cursor-pointer transition-opacity duration-200 ease-in-out"
        onClick={(e) => {
          e.stopPropagation();
          dispatch({ type: "delete", id: at });
        }}
      >
        <Trash2 />
      </span>
    </div>
  );
};

const Title = ({ content }) => {
  const editor = useEditor({
    extensions: [StarterKit],
    content: "<h1 class='bg-green-500'>Hi</h1>",
    editorProps: {
      attributes: {
        class: "",
      },
    },
  });

  // Editor may be null while initializing; fall back to rendering plain HTML
  if (!editor) {
    return (
      <div
        className="bg-gray-400 w-2/3 p-1 overflow-hidden whitespace-nowrap text-lg font-bold truncate text-ellipsis rounded-tl-md"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    );
  }

  return (
    <EditorContent
      editor={editor}
      className="bg-gray-400 w-2/3 p-1 overflow-hidden whitespace-nowrap text-lg font-bold truncate text-ellipsis rounded-tl-md"
    />
  );
};
const Head = ({ at, content }) => {
  return (
    <div
      className="flex justify-between w-1/1 
        h-1/5 rounded-t-md border-b border-gray-500"
    >
      <Title content={content} />
      <Edit note={at} />
    </div>
  );
};

const Body = ({ content }) => {
  const editor = useCustomEdit(content);

  return (
    <div className="relative bg-gray-200 h-4/5 w-1/1 px-1 rounded-b-md leading-[21px] text-wrap overflow-hidden text-justify truncate text-ellipis">
      {editor ? (
        <EditorContent editor={editor} />
      ) : (
        <div dangerouslySetInnerHTML={{ __html: content }} />
      )}
      <span className="bg-gradient-to-r from-transparent to-gray-200/90 w-72 h-5 rounded-b-md absolute bottom-0 right-0"></span>
    </div>
  );
};

const Card = ({ call, holds }) => {
  return (
    <div
      className={`group bg-red-300 ${holds.pinned && "row-start-1 col-start-1"}
            rounded-md w-auto min-w-72 h-40 shadow-md`}
      onClick={() => call(holds.id)}
    >
      <Head at={holds} content={holds.title} />
      <Body content={holds.content} />
      <p className="w-1/1 flex justify-center items-center pt-1">
        <span className="mr-2 text-xm">
          {notesObj.formatDate(holds.date, true)}
        </span>
        <span
          className="rounded-full w-2 h-2 
                bg-gray-900 mr-2 translate-y-1/2"
        ></span>
        <span className="text-xm">{holds.category}</span>
      </p>
    </div>
  );
};

export default Card;
