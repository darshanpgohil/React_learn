import "../index.css"
import styles from "../components/Netflix.module.css"
import sty from "styled-components"

export const SeriesCard = ({ curElem }) => {
  //console.log(props)

  const { id, img_url, name, rating, description, cast, genre, watch_url } =
    curElem;

  // const btnStyle = {
  //               padding: "1.2rem 2.4rem",
  //               border: "none",
  //               fontSize: "1.3rem",
  //               backgroundColor: `${rating > 8.0 ? "#7dcea0" : "#f7dc6f"}`,
  //               color:"var(--btn-color)",
  //               cursor: "pointer",
  //               borderRadius: "0.5rem",
  //               fontWeight: "bold"
  // }

  // const Button = sty.button({
  //               padding: "1.2rem 2.4rem",
  //               border: "none",
  //               fontSize: "1.3rem",
  //               backgroundColor: `${rating > 8.0 ? "#7dcea0" : "#f7dc6f"}`,
  //               color:"var(--btn-color)",
  //               cursor: "pointer",
  //               borderRadius: "0.5rem",
  //               fontWeight: "bold"
  // })

  const Button = sty.button`
                padding: 1.2rem 2.4rem;
                border: none;
                font-size: 1.3rem;
                background-color: ${(props) => props.rating > 8.0 ? "#7dcea0" : "#f7dc6f"};
                color:var(--btn-color);
                cursor: pointer;
                border-radius: 0.5rem;
                font-weight: bold;
  `

  // const greenBadge = {
  //   border: "1px solid green",
  //   borderRadius: "3.2rem",
  //   padding: "0.5rem 1.0rem",
  //   width: "fit-content",
  //   backgroundColor: "green",
  //   color: "white"
  // }

  // const yellowBadge = {
  //   border: "1px solid yellow",
  //   borderRadius: "3.2rem",
  //   padding: "0.5rem 1.0rem",
  //   width: "fit-content",
  //   backgroundColor: "yellow",
  //   color: "red"
  // }

  // const badgeStyle = rating > 8.0 ? greenBadge : yellowBadge
  // const btnStyles = rating > 8.0 ? btnStyle : {...btnStyle,
  //   backgroundColor: "yellow",color: "red", cursor: "pointer"
  // }

  const ratingClass = rating > 8.0 ? styles["super-hit"] : styles.average

  return (
    <>
      <li key={id} className={styles.card}>
        <div>
          <img src={img_url} alt={name} />
        </div>
        {/* <div className={styles["card-data"]}> */}
        <div className={"flex flex-col gap-2 px-[1.2rem] py-[3.2rem]"}>
          <h3>Name : {name}</h3>
          <h4>Rating : <span className={`${styles.rating} ${ratingClass}`}>{rating}</span></h4>
          
          <p>Summary : {description}</p>
          
          <p>Cast : {cast}</p>
          
          <p>Gener : {genre}</p>
          {/* <button id="btn">{age >= 18 ? "Watch Now" : "Not Available"}</button> */}
          {/* <button>{canWatch}</button> */}
          <a href={watch_url} target="_blank">
            {/* <button style={btnStyle}
            >Watch Now</button> */}
            <Button rating={rating}
            >Watch Now</Button>
          </a>
        </div>
      </li>
    </>
  );
};
