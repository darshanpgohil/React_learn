import seriesData from "../api/seriesData.json";
import { SeriesCard } from "./SeriesCard"

//console.log(React.createElement("h1", null, "Mahadev Mahadev Mahadev"));

// const palaceOfGod = () => {
//   const place = "kailash"
//   return place
// }

const PhotoCollection = () => {
  // const src = "mahakal.jfif"
  // const name = "Mahadev Mahadev"
  // const rating = "10.00"
  // const summary = "Om Tyambkam Yajamahe Sugndhim Pusti Vardhnam Durva Rukmiv Bandhna Mutyor Moxiy Mamruta"
  // let age = 90
  // let canWatch = "Not Available"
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

  // const canWatchs = () => {
  //   if(age >= 18) return "Watch Now"
  //   return "Not Available"
  // }

  return (
    <ul className="grid grid-three-cols">
      {seriesData.map((curElem) => (
        <SeriesCard key={curElem.id} curElem={curElem}></SeriesCard>
      ))}
    </ul>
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

// export const Header = () => {
//   return (
//     <>
//       <h1>Mahakal Shambhu</h1>
//     </>
//   )
// }

export default PhotoCollection;

// export const Footer = () => {
//     return (
//         <>
//             <h3>Copyright @Mahadev</h3>
//         </>
//     )
// }
