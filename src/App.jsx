import { Suspense } from "react";
import "./App.css";
import Nav from "./components/Nav/Nav";
import Navbar from "./components/Navbar/Navbar";
import PricingOptions from "./components/PricingOptions/PricingOptions";
import ResultsChart from "./components/ResultsChart/ResultsChart";
import HealthChart from "./components/HealthChart/HealthChart";
import LandChart from "./components/LandChart/LandChart";
import CostChart from "./components/CostChart/CostChart";
import axios from "axios";
import MarksChart from "./components/MarksChart/MarksChart";

const pricingPromise = fetch("pricingData.json").then((res) => res.json());
const marksPromise = axios.get("marksData.json");

function App() {
  return (
    <>
      <header>
        <Navbar></Navbar>
        {/* <Nav></Nav> */}
      </header>
      <main>
        <Suspense
          fallback={
            <span className="loading loading-spinner loading-xl"></span>
          }
        >
          <PricingOptions pricingPromise={pricingPromise}></PricingOptions>
        </Suspense>

        <div className="flex items-center justify-between">
          <ResultsChart></ResultsChart>
          <HealthChart></HealthChart>
          <LandChart></LandChart>
          <CostChart></CostChart>
        </div>

        <Suspense
          fallback={
            <span className="loading loading-spinner loading-xl"></span>
          }
        >
          <MarksChart marksPromise={marksPromise}></MarksChart>
        </Suspense>
      </main>
    </>
  );
}

export default App;
