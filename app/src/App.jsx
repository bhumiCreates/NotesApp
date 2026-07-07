import React from "react";

const submitHandler = (e) => {
  e.preventDefault();
  console.log("form Submitted");
};

const App = () => {
  return (
    <div className="h-screen bg-black lg:flex ">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex  flex-col lg:w-1/2 gap-4 items-start  p-10"
      >
        <h1 className="text-3xl font-bold ">Add Notes</h1>
        <input
          type="text"
          className="px-5 h-10 outline-none w-full py-2 border rounded"
          placeholder="Enter task Heading"
        />
        <textarea
          type="text"
          className="px-5 h-25 outline-none w-full py-2 border rounded"
          placeholder="Enter Details"
        />
        <button className="bg-white px-5 w-full outline-none rounded py-2 text-black">
          Add Notes
        </button>
      </form>
      <div className="lg:w-1/2 lg:border-l p-10">
      <h1 className="text-3xl font-bold ">Your Notes</h1>
      <div className="flex flex-wrap gap-5 h-full overflow-auto">
        <div className="h-52 w-40 rounded-2xl bg-amber-50"></div>
        </div>
      </div>
    </div>
  );
};

export default App;
