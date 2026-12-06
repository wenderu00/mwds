"use client";

import { useState } from "react";
import { cn } from "@/registry/marcio/lib/utils";
import { MapView, type MapViewData } from "@/registry/marcio/ui/map-view";

// Três rotas fictícias no centro do Recife, só para o exemplo.
const rotas: MapViewData = {
  type: "FeatureCollection",
  features: [
    { type: "Feature", properties: { rota: "A", estimado: false }, geometry: { type: "LineString", coordinates: [[-34.8995, -8.0635], [-34.8905, -8.0612], [-34.8818, -8.0598], [-34.8772, -8.0631]] } },
    { type: "Feature", properties: { rota: "A", estimado: true }, geometry: { type: "LineString", coordinates: [[-34.8772, -8.0631], [-34.8731, -8.0662]] } },
    { type: "Feature", properties: { rota: "B", estimado: false }, geometry: { type: "LineString", coordinates: [[-34.8862, -8.0471], [-34.8851, -8.0549], [-34.8818, -8.0598], [-34.8808, -8.0705], [-34.8829, -8.0794]] } },
    { type: "Feature", properties: { rota: "C", estimado: false }, geometry: { type: "LineString", coordinates: [[-34.9052, -8.0532], [-34.8951, -8.0549], [-34.8851, -8.0549], [-34.8771, -8.0521]] } },
  ],
};

export function MapViewDemo() {
  const [rota, setRota] = useState<string | null>("A");
  return (
    <MapView
      title={rota ? `Mapa com a rota ${rota} destacada` : "Mapa com as rotas"}
      data={rotas}
      groupKey="rota"
      dashedKey="estimado"
      highlight={rota}
      onSelect={setRota}
      tooltip={(rotas) => `Rota ${rotas.join(", ")}`}
      height={360}
      className="w-full"
    >
      <div role="group" aria-label="Destacar uma rota" className="flex flex-wrap gap-2">
        {[null, "A", "B", "C"].map((r) => (
          <button
            key={r ?? "todas"}
            type="button"
            aria-pressed={rota === r}
            onClick={() => setRota(r)}
            className={cn(
              "h-9 cursor-pointer rounded-control border px-3 font-mono text-sm transition-colors duration-base",
              rota === r ? "border-accent-line bg-accent-soft text-ink" : "border-line-control text-ink-soft hover:border-accent-line",
            )}
          >
            {r ? `rota ${r}` : "todas"}
          </button>
        ))}
      </div>
      <p className="text-sm text-ink-soft">
        A rota A sai da Rua da Aurora e termina no Cais de Santa Rita; o último trecho é estimado. A rota B desce de Santo Amaro ao Pina. A rota C atravessa a Boa
        Vista no sentido leste.
      </p>
    </MapView>
  );
}
