import React, { Fragment } from "react";
import PhotoCollection from "./components/PhotoCollection";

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