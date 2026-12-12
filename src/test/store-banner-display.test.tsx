import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { StoreBannerDisplay } from "@/components/StoreBannerDisplay";

describe("StoreBannerDisplay", () => {
  it("shows the complete uploaded banner without cropping in compact cards", () => {
    render(
      <StoreBannerDisplay src="/sample-wide-banner.webp" alt="দোকানের ব্যানার" variant="card" />,
    );

    const image = screen.getByRole("img", { name: "দোকানের ব্যানার" });

    expect(image).toHaveClass("object-contain");
    expect(image).not.toHaveClass("object-cover");
    expect(image).toHaveAttribute("loading", "lazy");
    expect(image.parentElement).toHaveClass("h-[76px]", "sm:h-[92px]");
  });

  it("uses a bounded responsive frame for a public storefront banner", () => {
    render(
      <StoreBannerDisplay
        src="/sample-portrait-banner.webp"
        alt="দোকানের ব্যানার"
        variant="store"
      />,
    );

    const image = screen.getByRole("img", { name: "দোকানের ব্যানার" });

    expect(image).toHaveClass("object-contain");
    expect(image).toHaveAttribute("loading", "eager");
    expect(image.parentElement).toHaveClass("h-[clamp(112px,30vw,220px)]");
  });

  it("shows a themed fallback when a seller has not uploaded a banner", () => {
    render(
      <StoreBannerDisplay
        src="   "
        alt="দোকানের ব্যানার"
        variant="preview"
        fallbackText="ব্যানার নেই"
      />,
    );

    expect(screen.getByRole("status")).toHaveTextContent("ব্যানার নেই");
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("announces the fallback when an uploaded banner fails to load", () => {
    render(
      <StoreBannerDisplay
        src="/unavailable-banner.webp"
        alt="দোকানের ব্যানার"
        variant="preview"
        fallbackText="ব্যানার লোড হয়নি"
      />,
    );

    fireEvent.error(screen.getByRole("img", { name: "দোকানের ব্যানার" }));

    expect(screen.getByRole("status")).toHaveTextContent("ব্যানার লোড হয়নি");
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("retries with a new banner source after the previous image failed", () => {
    const { rerender } = render(
      <StoreBannerDisplay
        src="/unavailable-banner.webp"
        alt="দোকানের ব্যানার"
        variant="preview"
        fallbackText="ব্যানার লোড হয়নি"
      />,
    );

    fireEvent.error(screen.getByRole("img", { name: "দোকানের ব্যানার" }));
    expect(screen.getByRole("status")).toHaveTextContent("ব্যানার লোড হয়নি");

    rerender(
      <StoreBannerDisplay
        src="/replacement-banner.webp"
        alt="দোকানের ব্যানার"
        variant="preview"
        fallbackText="ব্যানার লোড হয়নি"
      />,
    );

    expect(screen.getByRole("img", { name: "দোকানের ব্যানার" })).toHaveAttribute(
      "src",
      "/replacement-banner.webp",
    );
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("shows the fallback when a previously failed banner is removed", () => {
    const { rerender } = render(
      <StoreBannerDisplay
        src="/unavailable-banner.webp"
        alt="দোকানের ব্যানার"
        variant="preview"
        fallbackText="ব্যানার লোড হয়নি"
      />,
    );

    fireEvent.error(screen.getByRole("img", { name: "দোকানের ব্যানার" }));

    rerender(
      <StoreBannerDisplay
        src={null}
        alt="দোকানের ব্যানার"
        variant="preview"
        fallbackText="ব্যানার নেই"
      />,
    );

    expect(screen.getByRole("status")).toHaveTextContent("ব্যানার নেই");
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("keeps the dashboard preview bounded and displays the complete image", () => {
    render(
      <StoreBannerDisplay
        src="/sample-square-banner.webp"
        alt="দোকানের ব্যানার প্রিভিউ"
        variant="preview"
      />,
    );

    const image = screen.getByRole("img", { name: "দোকানের ব্যানার প্রিভিউ" });

    expect(image).toHaveClass("object-contain");
    expect(image.parentElement).toHaveClass("max-h-[220px]");
  });
});
