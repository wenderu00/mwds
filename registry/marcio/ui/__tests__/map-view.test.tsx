import { render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MapView, type MapViewData } from "@/registry/marcio/ui/map-view";
import { expectAccessibleInThemes } from "@/test/a11y";

// O jsdom não tem WebGL: o MapLibre é trocado por um dublê que registra o que o componente pede.
const chamadas = vi.hoisted(() => ({ criou: 0, falhar: false, opcoes: [] as Record<string, unknown>[] }));
vi.mock("maplibre-gl", () => {
  class FakeMap {
    handlers: Record<string, () => void> = {};
    constructor(opcoes: Record<string, unknown>) {
      if (chamadas.falhar) throw new Error("sem WebGL");
      chamadas.criou++;
      chamadas.opcoes.push(opcoes);
    }
    addControl() {}
    on(evento: string, ...resto: unknown[]) {
      const fn = resto.at(-1) as () => void;
      if (evento === "load") queueMicrotask(fn);
    }
    addSource() {}
    addLayer() {}
    setFilter() {}
    setPaintProperty() {}
    fitBounds() {}
    getSource() {}
    getCanvas() {
      return { style: {} };
    }
    remove() {}
  }
  return { Map: FakeMap, NavigationControl: class {}, GeolocateControl: class {}, setWorkerUrl: vi.fn() };
});

const dados: MapViewData = {
  type: "FeatureCollection",
  features: [
    { type: "Feature", properties: { rota: "A" }, geometry: { type: "LineString", coordinates: [[-34.9, -8.06], [-34.88, -8.05]] } },
    { type: "Feature", properties: { rota: "B" }, geometry: { type: "LineString", coordinates: [[-34.89, -8.04], [-34.89, -8.08]] } },
  ],
};

beforeEach(() => {
  chamadas.criou = 0;
  chamadas.falhar = false;
  chamadas.opcoes = [];
  vi.stubGlobal("matchMedia", (q: string) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {} }));
  vi.stubGlobal("URL", Object.assign(globalThis.URL, { createObjectURL: () => "blob:worker" }));
});
afterEach(() => vi.unstubAllGlobals());

const respostas = (estilo: "ok" | "falha") =>
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string) => {
      if (String(url).includes("openfreemap")) return estilo === "ok" ? new Response(JSON.stringify({ version: 8, sources: {}, layers: [] })) : Promise.reject(new TypeError("offline"));
      return new Response("// worker");
    }),
  );

describe("MapView", () => {
  it("é uma região rotulada, com a alternativa em texto abaixo, e enquadra o grupo destacado", async () => {
    respostas("ok");
    render(
      <MapView title="Mapa com a rota A destacada" data={dados} groupKey="rota" highlight="A">
        <p>A rota A vai do Derby ao Cais.</p>
      </MapView>,
    );
    expect(screen.getByRole("region", { name: "Mapa com a rota A destacada" })).toBeInTheDocument();
    expect(screen.getByText("A rota A vai do Derby ao Cais.")).toBeInTheDocument();
    await waitFor(() => expect(chamadas.criou).toBe(1));
    expect(chamadas.opcoes[0]?.bounds).toEqual([
      [-34.9, -8.06],
      [-34.88, -8.05],
    ]);
    expect(chamadas.opcoes[0]?.cooperativeGestures).toBe(true);
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("sem o mapa de fundo, desenha sobre fundo liso e avisa", async () => {
    respostas("falha");
    render(<MapView title="Mapa" data={dados} groupKey="rota" />);
    expect(await screen.findByRole("status")).toHaveTextContent("O mapa de fundo precisa de internet");
    await waitFor(() => expect(chamadas.criou).toBe(1));
  });

  it("sem WebGL, avisa que o mapa não abre", async () => {
    respostas("ok");
    chamadas.falhar = true;
    render(<MapView title="Mapa" data={dados} groupKey="rota" texts={{ failed: "Mapa indisponível; veja a lista." }} />);
    expect(await screen.findByRole("status")).toHaveTextContent("Mapa indisponível; veja a lista.");
  });

  it("passa no axe nos dois temas", async () => {
    respostas("ok");
    await expectAccessibleInThemes(
      <MapView title="Mapa das rotas" data={dados} groupKey="rota">
        <p>Duas rotas no centro.</p>
      </MapView>,
    );
  });
});
