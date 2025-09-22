import React, { use } from "react";
import "./bottle.css";
import Bottle from "../Bottle";
const Bottles = ({ bottlePromise }) => {
  const bottlePromiseData = use(bottlePromise);
  console.log(bottlePromiseData);
  // console.log(bottlePromise);
  return (
    <div>
      {bottlePromiseData.map((bottle) => {
        console.log(bottle);
        return (
          <Bottle bottle={bottle}></Bottle>
        );
      })}
    </div>
  );
};

export default Bottles;
