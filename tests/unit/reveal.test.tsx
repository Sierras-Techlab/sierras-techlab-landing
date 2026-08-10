import { act, render, screen } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";
import { Reveal } from "@/components/motion/Reveal";

let intersectionCallback: IntersectionObserverCallback;
const observe = vi.fn();
const unobserve = vi.fn();
const disconnect = vi.fn();

beforeEach(() => {
  observe.mockClear();
  unobserve.mockClear();
  disconnect.mockClear();

  class MockIntersectionObserver {
    constructor(callback: IntersectionObserverCallback) {
      intersectionCallback = callback;
    }

    observe = observe;
    unobserve = unobserve;
    disconnect = disconnect;
  }

  vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
});

it("revela el contenido una sola vez al intersectar", () => {
  render(
    <Reveal>
      <p>Contenido</p>
    </Reveal>,
  );

  const wrapper = screen.getByText("Contenido").parentElement!;
  expect(wrapper).toHaveClass("reveal-ready");
  expect(wrapper).not.toHaveClass("is-revealed");

  act(() => {
    intersectionCallback(
      [{ isIntersecting: true } as IntersectionObserverEntry],
      {} as IntersectionObserver,
    );
  });

  expect(wrapper).toHaveClass("is-revealed");
  expect(unobserve).toHaveBeenCalledWith(wrapper);
  expect(unobserve).toHaveBeenCalledTimes(1);
});
