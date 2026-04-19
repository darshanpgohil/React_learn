import React, { Fragment } from "react";

export const App = () => {
  return (
    //[<PhotoCollection key="1"/>,<PhotoCollection key="2"/>]
    // <React.Fragment>
    //   <PhotoCollection></PhotoCollection>
    //      <PhotoCollection></PhotoCollection>
    //      <PhotoCollection></PhotoCollection>
    //      <PhotoCollection></PhotoCollection>
    //      <PhotoCollection></PhotoCollection>
    //      <PhotoCollection></PhotoCollection>
    // </React.Fragment>
    <Fragment>
      <PhotoCollection></PhotoCollection>
      <PhotoCollection></PhotoCollection>
      <PhotoCollection></PhotoCollection>
      <PhotoCollection></PhotoCollection>
      <PhotoCollection></PhotoCollection>
      <PhotoCollection></PhotoCollection>
    </Fragment>
    // <>
    //   <PhotoCollection></PhotoCollection>
    //   <PhotoCollection></PhotoCollection>
    //   <PhotoCollection></PhotoCollection>
    //   <PhotoCollection></PhotoCollection>
    //   <PhotoCollection></PhotoCollection>
    //   <PhotoCollection></PhotoCollection>
    // </>
  );
};

console.log(React.createElement("h1", null, "Mahadev Mahadev Mahadev"));

const palaceOfGod = () => {
  const place = "kailash"
  return place
}

const PhotoCollection = () => {
  const src = "mahakal.jfif"
  const name = "Mahadev Mahadev"
  const rating = "10.00"
  const summary = "Om Tyambkam Yajamahe Sugndhim Pusti Vardhnam Durva Rukmiv Bandhna Mutyor Moxiy Mamruta"
  let age = 90
  let canWatch = "Not Available"
  // if(age < 18)
  // {
  //   return (
  //   <div>
  //     <div>
  //       <img src={src} alt="mahakal" />
  //     </div>
  //     <h1>Name : {name}</h1>
  //     <h3>Rating : {rating}</h3>
  //     <p>
  //       Summary : {summary} 
  //     </p>
  //     <p>
  //       Place : {palaceOfGod()}
  //     </p>
  //     <button>Not Available</button>
  //   </div>
  //   );
  // }
  //if(age >= 18) canWatch = "Watch Now" 

  const canWatchs = () => {
    if(age >= 18) return "Watch Now"
    return "Not Available"
  }

  return (
    <div>
      <div>
        <img src={src} alt="mahakal" />
      </div>
      <h1>Name : {name}</h1>
      <h3>Rating : {rating}</h3>
      <p>
        Summary : {summary} 
      </p>
      <p>
        Place : {palaceOfGod()}
      </p>
      {/* <button id="btn">{age >= 18 ? "Watch Now" : "Not Available"}</button> */}
      {/* <button>{canWatch}</button> */}
      <button>{canWatchs()}</button>
    </div>
  );
};


// const btn = document.getElementById("btn")

// if(age >= 18)
// {
//   btn.textContent = "Watch Now"
// }
// else{
//   btn.textContent = "Not Available"
// }