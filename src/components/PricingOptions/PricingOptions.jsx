import React, { use } from "react";
import PricingCard from "../PricingCard/PricingCard";

const PricingOptions = ({ pricingPromise }) => {
  const pricingData = use(pricingPromise);

  return (
    <>
      <h2 className="text-5xl m-6">Get Our Membership</h2>

      <div className="card grid grid-cols-1 md:grid-cols-3 gap-6 m-6">
        {pricingData.map((pricing, index) => (
          <PricingCard key={index} pricing={pricing}></PricingCard>
        ))}
      </div>
    </>
  );
};

export default PricingOptions;
