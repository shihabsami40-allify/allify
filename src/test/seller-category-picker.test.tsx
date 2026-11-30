import { useState } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SellerCategoryPicker } from "@/components/SellerCategoryPicker";

const categories = [
  {
    id: "clothing",
    slug: "clothing",
    name_bn: "পোশাক",
    name_en: "Clothing",
    parent_id: null,
    sort_order: 1,
  },
  {
    id: "women",
    slug: "women-clothing",
    name_bn: "নারী পোশাক",
    name_en: "Women's Clothing",
    parent_id: "clothing",
    sort_order: 1,
  },
  {
    id: "saree",
    slug: "saree",
    name_bn: "শাড়ি",
    name_en: "Saree",
    parent_id: "women",
    sort_order: 1,
  },
  {
    id: "electronics",
    slug: "electronics",
    name_bn: "ইলেকট্রনিক্স",
    name_en: "Electronics",
    parent_id: null,
    sort_order: 2,
  },
  {
    id: "mobile",
    slug: "mobile-phones",
    name_bn: "মোবাইল ফোন",
    name_en: "Mobile Phones",
    parent_id: "electronics",
    sort_order: 1,
  },
];

function ControlledCategoryPicker() {
  const [value, setValue] = useState("");

  return (
    <>
      <SellerCategoryPicker categories={categories} value={value} onChange={setValue} />
      <output data-testid="selected-category">{value}</output>
    </>
  );
}

describe("SellerCategoryPicker", () => {
  it("drills into nested categories and exposes the selected leaf state", () => {
    render(<ControlledCategoryPicker />);

    fireEvent.click(screen.getByRole("button", { name: "পোশাক" }));
    fireEvent.click(screen.getByRole("button", { name: "নারী পোশাক" }));
    fireEvent.click(screen.getByRole("button", { name: /শাড়ি/ }));

    expect(screen.getByTestId("selected-category")).toHaveTextContent("saree");
    expect(screen.getByRole("button", { name: /শাড়ি নির্বাচিত/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(document.querySelector('input[name="category_id"]')).toHaveValue("saree");
  });

  it("searches English category names and keeps the chosen result selected", () => {
    render(<ControlledCategoryPicker />);

    const search = screen.getByRole("searchbox", { name: "ক্যাটাগরি খুঁজুন" });
    fireEvent.change(search, { target: { value: "mobile phones" } });
    fireEvent.click(screen.getByRole("button", { name: /মোবাইল ফোন/ }));

    expect(screen.getByTestId("selected-category")).toHaveTextContent("mobile");
    expect(screen.getByRole("button", { name: /মোবাইল ফোন নির্বাচিত/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("returns to the root category list with the labelled back control", () => {
    render(<ControlledCategoryPicker />);

    fireEvent.click(screen.getByRole("button", { name: "ইলেকট্রনিক্স" }));
    fireEvent.click(screen.getByRole("button", { name: "আগের ধাপে যান" }));

    expect(screen.getByRole("button", { name: "পোশাক" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "ইলেকট্রনিক্স" })).toBeInTheDocument();
  });
});
