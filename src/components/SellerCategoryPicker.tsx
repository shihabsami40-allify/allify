import { useEffect, useState } from "react";

type Category = { id: string; name_bn: string; parent_id: string | null };

type Props = {
  categories: Category[];
  value?: string;
  name?: string;
  onChange?: (value: string) => void;
  labelClassName?: string;
};

const field = "w-full rounded-lg border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary";

function getCategoryPath(categories: Category[], value: string) {
  const path: Category[] = [];
  let current = categories.find((category) => category.id === value);
  const seen = new Set<string>();
  while (current && !seen.has(current.id)) {
    seen.add(current.id);
    path.unshift(current);
    current = categories.find((category) => category.id === current?.parent_id);
  }
  return path;
}

export function SellerCategoryPicker({
  categories,
  value = "",
  name = "category_id",
  onChange,
  labelClassName = "block space-y-1 text-sm font-medium",
}: Props) {
  const [rootId, setRootId] = useState("");
  const [secondId, setSecondId] = useState("");
  const [selectedValue, setSelectedValue] = useState("");

  useEffect(() => {
    const path = getCategoryPath(categories, value);
    const root = path[0];
    const second = path[1];
    const third = path[2];
    const rootHasChildren = !!root && categories.some((category) => category.parent_id === root.id);
    const secondHasChildren = !!second && categories.some((category) => category.parent_id === second.id);
    setRootId(root?.id ?? "");
    setSecondId(second?.id ?? "");
    // A category with children is a grouping only; products must be assigned to its most specific child.
    setSelectedValue(rootHasChildren && path.length === 1 || secondHasChildren && path.length === 2 ? "" : (third?.id ?? second?.id ?? root?.id ?? ""));
  }, [categories, value]);

  const root = categories.find((category) => category.id === rootId);
  const rootChildren = categories.filter((category) => category.parent_id === rootId);
  const second = categories.find((category) => category.id === secondId);
  const secondChildren = categories.filter((category) => category.parent_id === secondId);
  const selectedPath = getCategoryPath(categories, selectedValue);

  const changeValue = (nextValue: string) => {
    setSelectedValue(nextValue);
    onChange?.(nextValue);
  };

  return (
    <div className={labelClassName}>
      <span>ক্যাটাগরি ও সাব-ক্যাটাগরি <span className="text-destructive">*</span></span>
      <div className="rounded-xl border border-[#eadffb] bg-[#fcfaff] p-3 space-y-3">
        <label className="block space-y-1">
          <span className="text-xs font-medium text-muted-foreground">১. মূল ক্যাটাগরি</span>
          <select
            aria-label="মূল ক্যাটাগরি"
            required
            className={field}
            value={rootId}
            onChange={(event) => {
              const nextRootId = event.target.value;
              const children = categories.filter((category) => category.parent_id === nextRootId);
              setRootId(nextRootId);
              setSecondId("");
              changeValue(nextRootId && children.length === 0 ? nextRootId : "");
            }}
          >
            <option value="">মূল ক্যাটাগরি বেছে নিন</option>
            {categories.filter((category) => !category.parent_id).map((category) => (
              <option key={category.id} value={category.id}>{category.name_bn}</option>
            ))}
          </select>
        </label>
        {rootChildren.length > 0 && (
          <label className="block space-y-1">
            <span className="text-xs font-medium text-muted-foreground">২. সাব-ক্যাটাগরি</span>
            <select
              aria-label="সাব-ক্যাটাগরি"
              required
              className={field}
              value={secondId}
              onChange={(event) => {
                const nextId = event.target.value;
                const children = categories.filter((category) => category.parent_id === nextId);
                setSecondId(nextId);
                changeValue(nextId && children.length === 0 ? nextId : "");
              }}
            >
              <option value="">সাব-ক্যাটাগরি বেছে নিন</option>
              {rootChildren.map((child) => (
                <option key={child.id} value={child.id}>{child.name_bn}</option>
              ))}
            </select>
          </label>
        )}
        {secondId && secondChildren.length > 0 && (
          <label className="block space-y-1">
            <span className="text-xs font-medium text-muted-foreground">৩. নির্দিষ্ট সাব-ক্যাটাগরি</span>
            <select
              aria-label="নির্দিষ্ট সাব-ক্যাটাগরি"
              required
              className={field}
              value={selectedValue}
              onChange={(event) => changeValue(event.target.value)}
            >
              <option value="">নির্দিষ্ট সাব-ক্যাটাগরি বেছে নিন</option>
              {secondChildren.map((child) => (
                <option key={child.id} value={child.id}>{child.name_bn}</option>
              ))}
            </select>
          </label>
        )}
        <div className="rounded-lg bg-white px-3 py-2 text-xs">
          <span className="font-semibold text-[#4b08b8]">নির্বাচিত বিভাগ: </span>
          <span className="text-muted-foreground">{selectedPath.length ? selectedPath.map((item) => item.name_bn).join(" › ") : "এখনো সম্পূর্ণ নির্বাচন হয়নি"}</span>
        </div>
      </div>
      <input type="hidden" name={name} value={selectedValue} />
      <span className="text-xs font-normal text-muted-foreground">ক্রেতারা যেন সঠিক সাব-ক্যাটাগরিতে পণ্যটি খুঁজে পান, তাই সবচেয়ে নির্দিষ্ট বিভাগটি নির্বাচন করুন।</span>
    </div>
  );
}
