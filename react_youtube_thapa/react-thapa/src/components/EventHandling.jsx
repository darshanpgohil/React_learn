export const EventHandling = () => {
  //   function handleButtonClick() {
  //     alert("Mahadev Mahadev");
  //   }

  const handleButtonClick = (event) => {
    console.log(event);
    console.log(event.target);
    console.log(event.type);
    alert("Mahadev Mahadev");
  };

  const handleWelcomeClick = (name) => {
    alert(`Mahadev ${name}`)
  }

  return (
    <>
      <div className="flex flex-col items-center gap-4">
        <button
          className="p-4 text-bold bg-blue-500 hover:bg-blue-700 text-white cursor-pointer rounded-sm text-2xl w-xl"
          onClick={handleButtonClick}
        >
          Click Me
        </button>
        <button
          className="p-4 text-bold bg-red-500 hover:bg-red-700 text-white cursor-pointer rounded-sm text-2xl w-xl"
          onClick={(event) => handleButtonClick(event)}
        >
          Click Me 2
        </button>
        <button
          className="p-4 text-bold bg-yellow-500 hover:bg-yellow-700 text-white cursor-pointer rounded-sm text-2xl w-xl"
          onClick={(event) => console.log(event)}
        >
          Inline Event 
        </button>
        <button
          className="p-4 text-bold bg-green-500 hover:bg-green-700 text-white cursor-pointer rounded-sm text-2xl w-xl"
          onClick={() => alert("Ma Momai")}
        >
          Inline Arrow Function 
        </button>
        <button
          className="p-4 text-bold bg-slate-500 hover:bg-slate-700 text-white cursor-pointer rounded-sm text-2xl w-xl"
          onClick={() => handleWelcomeClick("Ram")}
        >
          Welcome User 
        </button>
        <button
          className="p-4 text-bold bg-taupe-500 hover:bg-taupe-700 text-white cursor-pointer rounded-sm text-2xl w-xl"
          onClick={() => handleWelcomeClick("Luxman")}
        >
          Welcome Message 
        </button>
      </div>
    </>
  );
};
