import { useState } from "react";

export default function InputsUi() {
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [notesList, setNotesList] = useState([]);

  function handleSubmission(e) {
    e.preventDefault();

    if (title.trim() === "" || note.trim() === "") {
      alert("Please enter title and note");
      return;
    }

    setNotesList([...notesList, { title, note }]);
    setTitle("");
    setNote("");
  }

  function handleDelete(index){
    alert("Are you sure to delete this note ?")
    let copyList=[...notesList];
    console.log(`before `,copyList)
    copyList.splice(index,1);
    console.log(`after`,copyList)
   setNotesList(copyList);   
  }

  return (
    <div className="flex min-h-screen">

      {/* LEFT SECTION */}
      <div className="flex-1 flex flex-col   border-2 p-10">
        <h1 className="font-bold text-white text-2xl mb-6">Notes Application</h1>

        <form
          onSubmit={handleSubmission}
          className="flex flex-col gap-6"
        >
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="h-10 border text-white font-medium w-full rounded p-3"
            type="text"
            placeholder="Enter Your Title"
          />

          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="border text-white font-medium w-full p-3 rounded min-h-[120px]"
            placeholder="Enter your notes"
          />

          <button
            type="submit"
            className="border rounded font-medium bg-gray-300 h-10
                       transition-transform duration-150
                       active:scale-x-95 hover:bg-gray-400"
          >
            Add Note
          </button>
        </form>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex-1 bg-gray-400 p-3 flex justify-center h-screen overflow-y-auto flex-col items-start">
        <h1 className="mb-auto text-2xl  font-bold  text-white">Recent Notes</h1>
        {notesList.length > 0 &&
          notesList.map((item, index) => (
            <div
              key={index}
              className="w-80 min-h-[200px] bg-white border flex flex-wrap rounded-lg
                         m-4 p-4 shadow-md flex flex-col"
            >
              <h1 className="text-xl font-bold text-center mb-3">
                {item.title}
              </h1>

              <p className="text-left text-gray-700 whitespace-pre-wrap">
                {item.note}
              </p>
              <button onClick={()=>{
               // console.log(`Button clicked for index : ${index}`);
                handleDelete(index)
              }}
         className="mt-auto cursor-pointer text-white  ml-1/2 font-bold border active:scale-90  w-full bg-red-500  rounded-2xl">delete</button>
            </div>
          ))}
      </div>

    </div>
  );
}
