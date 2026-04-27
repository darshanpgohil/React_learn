import { useState } from "react";

// const users = [
//         {
//             name : "darshan", age : 20,
//         },
//         {
//             name : "jay", age : 18,
//         },
//         {
//             name : "hardik", age : 19,
//         },
//         {
//             name : "sanket", age : 20,
//         },
// ]

export const DriveState = () => {
  const [users, setUsers] = useState([
    {
      name: "darshan",
      age: 20,
    },
    {
      name: "jay",
      age: 18,
    },
    {
      name: "hardik",
      age: 19,
    },
    {
      name: "sanket",
      age : 21,
    },
  ]);

  return (
    <>
      <ul>
          {users.map(({ name, age }, index) => (
            <li key={ index }>
              {name} - {age} year olds
            </li>
          ))}
      </ul>
    </>
  );
};
