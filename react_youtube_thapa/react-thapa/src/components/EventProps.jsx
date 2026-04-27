export const EventProps = () => {
  const handleOnClick = (name) => {
    alert(`Welcome ${name}`);
  };

  const handleOnMouseEnter = () => {
    alert("Thanks For Entering Mouse On Me");
  };

  return (
    <>
      <WelcomeUser
        onClick={() => handleOnClick("Mahadev Mahadev")}
        onMouseEnter={() => handleOnMouseEnter()}
      ></WelcomeUser>
    </>
  );
};

const WelcomeUser = ({ onClick, onMouseEnter }) => {
    const handleGreeting = () => {
        console.log("Welcome Back User")
        onClick()
    }
    return (
    <>
      <div className="flex justify-center items-center gap-4">
        <button className="bg-gray-300 hover:bg-gray-400 text-2xl p-4 text-slate-900" onClick={onClick}>Click</button>
        <button className="bg-gray-300 hover:bg-gray-400 text-2xl p-4 text-slate-900" onMouseEnter={onMouseEnter}>Mouse Enter</button>
        <button className="bg-gray-300 hover:bg-gray-400 text-2xl p-4 text-slate-900" onClick={handleGreeting}>Greeting</button>
      </div>
    </>
  );
};
