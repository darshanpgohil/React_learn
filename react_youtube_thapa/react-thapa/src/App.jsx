import React, { Fragment } from "react";
// import PhotoCollection from "./components/PhotoCollection";
// import { Profile } from "./components/Profile"
//import "./components/netflix.css"
// import { EventHandling } from "./components/EventHandling"
// import { EventProps } from "./components/EventProps"
// import { EventPropagation } from "./components/EventPropagation"
import styles from "./components/Netflix.module.css"
import { State } from "./components/hooks/State"
// import { DriveState } from "./components/hooks/DriveState";
// import { DerivedState } from "./components/DerivedState";
// import { LiftingStateUp } from "./components/LiftingStateUp";
// import { ToggleSwitch } from "./Projects/ToggleSwitch";
// import { ToDo } from "./Projects/ToDoList/ToDo";
// import { ShortCircite } from "./components/ShortCircite";
// import { Counter } from "./components/hooks/useState";
// import { CounterChallange1 } from "./components/hooks/Challenges/CounterChallange1";
// import { Controlled } from "./components/Controlled";
// import { Registation } from "./Projects/RegistationForm/Registation";
// import { Login } from "./Projects/LoginForm/Login";
// import { Contact } from "./Projects/ContactForm/Contact"
// import { ReactUseEffect } from "./components/hooks/useEffect";
// import { CleanUpFun } from "./components/hooks/useEffect/CleanUpFun";
// import { HowToNotFetchApi } from "./components/HowToNotFetchApi";
import { PokemonCard } from "./Projects/PokemonCard";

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
    <>
      {/* <Header></Header> */}
      {/* <h1 className={styles['card-heading']}>Most Watched Netflix Series</h1>
      <h2 className={"text-3xl font-bold underline cursor-pointer text-center"}>Series World</h2>
      <PhotoCollection></PhotoCollection> */}
      {/* <PhotoCollection></PhotoCollection>
      <PhotoCollection></PhotoCollection>
      <PhotoCollection></PhotoCollection>
      <PhotoCollection></PhotoCollection>
      <PhotoCollection></PhotoCollection> */}
      {/* <Footer></Footer> */}
      {/* <Profile></Profile> */}

      {/* <EventHandling></EventHandling> */}
      {/* <EventProps></EventProps> */}
      {/* <EventPropagation></EventPropagation> */}
      {/* <State></State>
      <Sibling></Sibling> */}
      {/* <DriveState></DriveState> */}
      {/* <DerivedState></DerivedState> */}
      {/* <LiftingStateUp></LiftingStateUp> */}
      {/* <ToggleSwitch></ToggleSwitch> */}
      {/* <ToDo></ToDo> */}
      {/* <ShortCircite></ShortCircite> */}
      {/* <Counter></Counter> */}
      {/* <CounterChallange1></CounterChallange1> */}
      {/* <Controlled></Controlled> */}
      {/* <Registation>

      </Registation> */}
      {/* <Login></Login> */}
      {/* <Contact></Contact> */}
      {/* <ReactUseEffect></ReactUseEffect> */}
      {/* <CleanUpFun></CleanUpFun> */}
      {/* <HowToNotFetchApi></HowToNotFetchApi> */}
      <PokemonCard></PokemonCard>
    </>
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

// const Sibling = () => {
//   console.log("sibling")
//   return(
//     <>
//     <div className="main-div">
//       <h1>Sibling Is Created</h1>    
//     </div>
//     </>
//   )
// }