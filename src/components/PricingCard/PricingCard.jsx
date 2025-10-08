import React from "react";
import PricingFeature from "./PricingFeature";

const PricingCard = ({ pricing }) => {
  const { name, pricePerMonth, id, features } = pricing;
  return (
    <div className="card-body shadow-md bg-emerald-200">
      {id == 2 && (
        <span className="badge badge-xs badge-warning">Most Popular</span>
      )}

      <div className="flex justify-between">
        <h2 className="text-3xl font-bold">{name}</h2>
        <span className="text-xl">${pricePerMonth}/mo</span>
      </div>
      <ul className="mt-6 flex flex-col flex-1 gap-2 text-xs">
        {features.map((feature, index) => (
          <PricingFeature feature={feature} key={index}></PricingFeature>
        ))}
      </ul>
      <div className="mt-6 self-end w-full">
        <button className="btn btn-primary btn-block">Subscribe</button>
      </div>
    </div>
  );
};

export default PricingCard;
