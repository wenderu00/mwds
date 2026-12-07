import { fireEvent, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Clarity } from "@/registry/marcio/ui/clarity";

let caminho = "/";
vi.mock("next/navigation", () => ({ usePathname: () => caminho }));

const origem = window.location.origin;
const dominio = window.location.hostname;

function simularEndereco(pathname: string, hostname = dominio) {
  caminho = pathname;
  const falso = { hostname, pathname, origin: origem, href: `${origem}${pathname}`, reload: vi.fn(), assign: vi.fn() };
  vi.stubGlobal("location", falso);
  return falso;
}

const scripts = () => document.querySelectorAll("script[data-mw-clarity]");

beforeEach(() => {
  document.head.querySelectorAll("script[data-mw-clarity]").forEach((script) => script.remove());
  delete (window as Window & { clarity?: unknown }).clarity;
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("Clarity", () => {
  it("não renderiza nada", () => {
    simularEndereco("/");
    const { container } = render(<Clarity id="abc123" dominio={dominio} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("carrega o script do projeto no domínio de produção", () => {
    simularEndereco("/");
    render(<Clarity id="abc123" dominio={dominio} />);
    expect(scripts()).toHaveLength(1);
    expect(scripts()[0]).toHaveAttribute("src", "https://www.clarity.ms/tag/abc123");
    expect(typeof (window as Window & { clarity?: unknown }).clarity).toBe("function");
  });

  it("não carrega em outro hostname, como localhost ou uma prévia", () => {
    simularEndereco("/", "outro.exemplo");
    render(<Clarity id="abc123" dominio={dominio} />);
    expect(scripts()).toHaveLength(0);
  });

  it("espera o load da página antes de carregar", () => {
    simularEndereco("/");
    const estado = vi.spyOn(document, "readyState", "get").mockReturnValue("interactive");
    render(<Clarity id="abc123" dominio={dominio} />);
    expect(scripts()).toHaveLength(0);
    estado.mockReturnValue("complete");
    window.dispatchEvent(new Event("load"));
    expect(scripts()).toHaveLength(1);
    estado.mockRestore();
  });

  it("não carrega numa rota excluída, com ou sem barra no fim", () => {
    for (const rota of ["/mapa", "/mapa/", "/mapa/detalhe/"]) {
      simularEndereco(rota);
      const { unmount } = render(<Clarity id="abc123" dominio={dominio} excluir={["/mapa"]} />);
      expect(scripts()).toHaveLength(0);
      unmount();
    }
  });

  it("não confunde uma rota parecida com a excluída", () => {
    simularEndereco("/mapas-antigos/");
    render(<Clarity id="abc123" dominio={dominio} excluir={["/mapa"]} />);
    expect(scripts()).toHaveLength(1);
  });

  it("não carrega duas vezes quando a rota muda", () => {
    simularEndereco("/");
    const { rerender } = render(<Clarity id="abc123" dominio={dominio} excluir={["/mapa"]} />);
    simularEndereco("/linhas/");
    rerender(<Clarity id="abc123" dominio={dominio} excluir={["/mapa"]} />);
    expect(scripts()).toHaveLength(1);
  });

  it("recarrega a página ao chegar numa rota excluída com o Clarity já carregado", () => {
    simularEndereco("/");
    const { rerender } = render(<Clarity id="abc123" dominio={dominio} excluir={["/mapa"]} />);
    const endereco = simularEndereco("/mapa/");
    rerender(<Clarity id="abc123" dominio={dominio} excluir={["/mapa"]} />);
    expect(endereco.reload).toHaveBeenCalledTimes(1);
  });

  it("troca o clique num link para rota excluída por um carregamento completo", () => {
    const endereco = simularEndereco("/");
    render(
      <>
        <Clarity id="abc123" dominio={dominio} excluir={["/mapa"]} />
        <a href="/mapa/?linha=041">mapa</a>
        <a href="/linhas/">linhas</a>
      </>,
    );
    const mapa = document.querySelector('a[href^="/mapa"]')!;
    const clique = fireEvent.click(mapa);
    expect(clique).toBe(false);
    expect(endereco.assign).toHaveBeenCalledWith(`${origem}/mapa/?linha=041`);

    fireEvent.click(document.querySelector('a[href="/linhas/"]')!);
    expect(endereco.assign).toHaveBeenCalledTimes(1);
  });

  it("deixa em paz cliques com Ctrl e links para nova aba", () => {
    const endereco = simularEndereco("/");
    render(
      <>
        <Clarity id="abc123" dominio={dominio} excluir={["/mapa"]} />
        <a href="/mapa/">mapa</a>
        <a href="/mapa/" target="_blank">mapa em nova aba</a>
      </>,
    );
    const [mapa, novaAba] = document.querySelectorAll("a");
    fireEvent.click(mapa!, { ctrlKey: true });
    fireEvent.click(novaAba!);
    expect(endereco.assign).not.toHaveBeenCalled();
  });

  it("não intercepta nada enquanto o Clarity não carregou", () => {
    const endereco = simularEndereco("/mapa/");
    render(
      <>
        <Clarity id="abc123" dominio={dominio} excluir={["/mapa"]} />
        <a href="/mapa/?linha=041">outra linha</a>
      </>,
    );
    fireEvent.click(document.querySelector("a")!);
    expect(endereco.assign).not.toHaveBeenCalled();
    expect(endereco.reload).not.toHaveBeenCalled();
  });

  it("recarrega ao voltar ou avançar para uma rota excluída", () => {
    const endereco = simularEndereco("/");
    render(<Clarity id="abc123" dominio={dominio} excluir={["/mapa"]} />);
    endereco.pathname = "/mapa/";
    window.dispatchEvent(new PopStateEvent("popstate"));
    expect(endereco.reload).toHaveBeenCalledTimes(1);
  });
});
