'use client';

import Image from "next/image";
import IndicatorSelector from "@/components/IndicatorSelector";
import ChartCard from "@/components/ChartCard";
import DescriptionCard from "@/components/DescriptionCard";
import { Indicators } from "@/types";
import indicators from "@/data/indicators.json";
import { useState } from "react";

export default function Home() {
  const indicator: Indicators = indicators;
  const [selected, setSelected] = useState<string[]>(
    Object.keys(indicators).slice(0, 5)
  );
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Ethiopian Economic Dashboard</h1>
      <IndicatorSelector
        indicators={indicators}
        selected={selected}
        setSelected={setSelected}
      />
      <div className="grid md:grid-cols-2 gap-6">
        {selected.map((name, idx) => (
          <ChartCard
            key={name}
            title={name}
            data={indicator[name].data}
            type={idx % 2 === 0 ? "line" : "bar"}
          />
        ))}
      </div>

      <h2 className="text-xl font-semibold mt-6">Indicator Descriptions</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {selected.map((name) => (
          <DescriptionCard
            key={name}
            title={name}
            description={indicator[name].description}
          />
        ))}
      </div>
    </div>
  );
}
