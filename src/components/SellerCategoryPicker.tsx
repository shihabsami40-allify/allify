import { useEffect, useMemo, useState } from "react";

type Category = { id: string; slug: string; name_bn: string; parent_id: string | null };

type Props = {
  categories: Category[];
  value?: string;
  name?: string;
  onChange?: (value: string) => void;
  labelClassName?: string;
};

// Keep this list and its legacy mappings identical to the Daraz-style groups on /category.
// The seller form only exposes categories already present in the shared categories table.
const categoryGroups = [
  { slug: "women-girls-fashion", name: "Women's & Girls' Fashion", legacy: ["clothing", "shoes"] },
  { slug: "health-beauty", name: "Health & Beauty", legacy: ["beauty"] },
  { slug: "watches-bags-jewellery", name: "Watches, Bags, Jewellery", legacy: ["watches", "bags"] },
  { slug: "men-boys-fashion", name: "Men's & Boys' Fashion", legacy: ["clothing", "shoes"] },
  { slug: "mother-baby", name: "Mother & Baby", legacy: [] },
  { slug: "electronics-device", name: "Electronics Device", legacy: ["electronics"] },
  { slug: "tv-home-appliances", name: "TV & Home Appliances", legacy: ["electronics-tv", "electronics-appliances"] },
  { slug: "electronic-accessories", name: "Electronic Accessories", legacy: ["electronics-audio", "mobile"] },
  { slug: "groceries-pets", name: "Groceries & Pets", legacy: ["daily", "food-drinks"] },
  { slug: "home-lifestyle", name: "Home & Lifestyle", legacy: ["home"] },
  { slug: "sports-outdoors", name: "Sports & Outdoors", legacy: [] },
  { slug: "automotive-motorbike", name: "Automotive & Motorbike", legacy: [] },
] as const;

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
  const [groupSlug, setGroupSlug] = useState("");
  const [pathIds, setPathIds] = useState<string[]>([]);

  useEffect(() => {
    // Empty form value is expected while a seller is choosing a parent level.
    // Do not clear the in-progress path until a leaf category is selected.
    if (!value) return;
    const path = getCategoryPath(categories, value);
    const root = path[0];
    const matchingGroup = categoryGroups.find((group) => root && group.legacy.some((slug) => slug === root.slug));
    if (matchingGroup) setGroupSlug(matchingGroup.slug);
    setPathIds(path.map((category) => category.id));
  }, [categories, value]);

  const activeGroup = categoryGroups.find((group) => group.slug === groupSlug);
  const rootOptions = useMemo(
    () => categories.filter((category) => !category.parent_id && !!activeGroup?.legacy.some((slug) => slug === category.slug)),
    [categories, activeGroup],
  );

  const levels = useMemo(() => {
    const result: Category[][] = [];
    let options = rootOptions;
    for (let depth = 0; depth <= pathIds.length; depth += 1) {
      if (!options.length) break;
      result.push(options);
      const selected = options.find((category) => category.id === pathIds[depth]);
      if (!selected) break;
      options = categories.filter((category) => category.parent_id === selected.id);
    }
    return result;
  }, [categories, pathIds, rootOptions]);

  const selectedPath = getCategoryPath(categories, value);
  const changeGroup = (nextSlug: string) => {
    setGroupSlug(nextSlug);
    setPathIds([]);
    onChange?.("");
  };

  const changeLevel = (depth: number, nextId: string) => {
    const nextPath = [...pathIds.slice(0, depth), ...(nextId ? [nextId] : [])];
    setPathIds(nextPath);
    const selected = categories.find((category) => category.id === nextId);
    const hasChildren = !!selected && categories.some((category) => category.parent_id === selected.id);
    onChange?.(nextId && !hasChildren ? nextId : "");
  };

  const levelLabels = ["২. ক্যাটাগরি", "৩. সাব-ক্যাটাগরি", "৪. নির্দিষ্ট সাব-ক্যাটাগরি"];

  return (
    <div className={labelClassName}>
      <span>ক্যাটাগরি ও সাব-ক্যাটাগরি <span className="text-destructive">*</span></span>
      <div className="rounded-xl border border-[#eadffb] bg-[#fcfaff] p-3 space-y-3">
        <label className="block space-y-1">
          <span className="text-xs font-medium text-muted-foreground">১. দারাজের মূল ক্যাটাগরি</span>
          <select
            aria-label="দারাজের মূল ক্যাটাগরি"
            required
            className={field}
            value={groupSlug}
            onChange={(event) => changeGroup(event.target.value)}
          >
            <option value="">মূল ক্যাটাগরি বেছে নিন</option>
            {categoryGroups.map((group) => (
              <option key={group.slug} value={group.slug}>{group.name}</option>
            ))}
          </select>
        </label>

        {activeGroup && levels.map((options, depth) => (
          <label key={depth} className="block space-y-1">
            <span className="text-xs font-medium text-muted-foreground">{levelLabels[Math.min(depth, levelLabels.length - 1)] ?? `${depth + 2}. সাব-ক্যাটাগরি`}</span>
            <select
              aria-label={depth === 0 ? "ক্যাটাগরি" : `সাব-ক্যাটাগরি ${depth}`}
              required
              className={field}
              value={pathIds[depth] ?? ""}
              onChange={(event) => changeLevel(depth, event.target.value)}
            >
              <option value="">{depth === 0 ? "ক্যাটাগরি বেছে নিন" : "সাব-ক্যাটাগরি বেছে নিন"}</option>
              {options.map((category) => (
                <option key={category.id} value={category.id}>{category.name_bn}</option>
              ))}
            </select>
          </label>
        ))}

        {activeGroup && rootOptions.length === 0 && (
          <p className="rounded-lg bg-white px-3 py-2 text-xs text-muted-foreground">এই মূল ক্যাটাগরির অধীনে Category পেজে এখন কোনো ক্যাটাগরি নেই।</p>
        )}

        <div className="rounded-lg bg-white px-3 py-2 text-xs">
          <span className="font-semibold text-[#4b08b8]">নির্বাচিত বিভাগ: </span>
          <span className="text-muted-foreground">
            {activeGroup ? activeGroup.name : "মূল ক্যাটাগরি বেছে নিন"}
            {selectedPath.length ? ` › ${selectedPath.map((item) => item.name_bn).join(" › ")}` : ""}
          </span>
        </div>
      </div>
      <input type="hidden" name={name} value={value} />
      <span className="text-xs font-normal text-muted-foreground">ক্রেতারা Category পেজে যে একই বিভাগ দেখেন, এখানেও সেই বিভাগ থেকেই পণ্য যোগ হবে।</span>
    </div>
  );
}
