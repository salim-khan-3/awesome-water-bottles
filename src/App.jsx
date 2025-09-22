import React from "react";
import Bottles from "./components/Bottles/Bottles";
import { Suspense } from "react";

const bottlePromise = fetch("/api/bottles.json").then((res) =>
  res.json()
);
const App = () => {
  return (
    <div>
      <h1>Awesome Water Bottles</h1>
      <Suspense fallback={<h1>Waiting for loading data...</h1>}>
        <Bottles bottlePromise={bottlePromise}></Bottles>
      </Suspense>
    </div>
  );
};

export default App;
