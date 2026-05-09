import { useState,useEffect } from "react";

export const HowToNotFetchApi = () => {
  const [apiData, setApiData] = useState([]);

  // fetch("https://jsonplaceholder.typicode.com/posts")
  //   .then((res) => res.json())
  //   .then((data) => {
  //     //   console.log(data);
  //     setApiData(data);
  //   })
  //   .catch((err) => console.log(err));

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
    .then((res) => res.json())
    .then((data) => {
      //   console.log(data);
      setApiData(data);
    })
    .catch((err) => console.log(err));
  }, [])
  return (
    <>
      <ul>Data : {
            apiData.map((curElem) => {
                return <li key={curElem.id}>{curElem.body}</li>
            })
        }</ul>
    </>
  );
};
