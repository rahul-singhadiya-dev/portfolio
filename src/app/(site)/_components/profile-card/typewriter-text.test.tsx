// @vitest-environment jsdom
import { act, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { TypewriterText } from "./typewriter-text";

const useReducedMotionMock = vi.fn(() => false);

vi.mock("motion/react", async () => {
  const actual = await vi.importActual<typeof import("motion/react")>("motion/react");
  return {
    ...actual,
    useReducedMotion: () => useReducedMotionMock(),
    m: {
      span: ({ children, className }: { children: React.ReactNode; className?: string }) => (
        <span className={className}>{children}</span>
      ),
    },
  };
});

describe("TypewriterText", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    useReducedMotionMock.mockReturnValue(false);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders visually hidden full phrase list for screen readers", () => {
    const { getByText } = render(
      <TypewriterText phrases={["WEB APPS", "REST APIS"]} />,
    );
    expect(getByText("WEB APPS, REST APIS.").className).toContain("sr-only");
  });

  it("renders static first phrase when reduced motion is enabled", () => {
    useReducedMotionMock.mockReturnValue(true);
    const { container } = render(
      <TypewriterText phrases={["BUILDING PLATFORMS", "CLOUD SERVICES"]} />,
    );
    const visible = container.querySelector("p[aria-hidden='true']");
    expect(visible?.textContent).toBe("BUILDING\u00A0PLATFORMS");
  });

  it("types characters progressively after start delay", () => {
    const { container } = render(<TypewriterText phrases={["AB"]} />);
    act(() => {
      vi.advanceTimersByTime(400);
    });
    act(() => {
      vi.advanceTimersByTime(55);
    });
    act(() => {
      vi.advanceTimersByTime(55);
    });
    const visible = container.querySelector("p[aria-hidden='true']");
    expect(visible?.textContent).toBe("AB");
  });
});
