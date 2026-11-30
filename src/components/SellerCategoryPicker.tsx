import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Search, Check, FolderTree } from "lucide-react";

type Category = {
  id: string;
  slug: string;
  name_bn: string;
  name_en?: string | null;
  parent_id: string | null;
  sort_order?: number | null;
};

type Props = {
  categories: Category[];
  value?: string;
  name?: string;
  onChange?: (value: string) => void;
  labelClassName?: string;
};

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

function sortCategories(items: Category[]) {
  return [...items].sort(
    (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0) || a.name_bn.localeCompare(b.name_bn, "bn"),
  );
}

export function SellerCategoryPicker({
  categories,
  value = "",
  name = "category_id",
  onChange,
  labelClassName = "block space-y-1 text-sm font-medium",
}: Props) {
  const [currentParentId, setCurrentParentId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const selectedPath = useMemo(
    () => getCategoryPath(categories, value),
    [categories, value],
  );

  useEffect(() => {
    if (!value) return;
    const selected = categories.find((category) => category.id === value);
    setCurrentParentId(selected?.parent_id ?? null);
  }, [categories, value]);

  const currentCategories = useMemo(
    () => sortCategories(categories.filter((category) => category.parent_id === currentParentId)),
    [categories, currentParentId],
  );

  const searchResults = useMemo(() => {
    const query = searchTerm.trim().toLocaleLowerCase();
    if (!query) return [];

    const normalize = (value: string) =>
      value.toLocaleLowerCase().replace(/[’']/g, "").replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim();
    const normalizedQuery = normalize(query);

    return categories
      .filter((category) => {
        const searchableNames = [category.name_bn, category.name_en ?? "", category.slug.replace(/[-_]+/g, " ")];
        return searchableNames.some((name) => normalize(name).includes(normalizedQuery));
      })
      .map((category) => ({
        category,
        path: getCategoryPath(categories, category.id),
        hasChildren: categories.some((item) => item.parent_id === category.id),
      }))
      .sort((a, b) => {
        const score = (category: Category) => {
          const names = [category.name_bn, category.name_en ?? "", category.slug.replace(/[-_]+/g, " ")];
          return names.some((name) => normalize(name) === normalizedQuery) ? 0 : 1;
        };
        return score(a.category) - score(b.category) || a.path.length - b.path.length;
      })
      .slice(0, 12);
  }, [categories, searchTerm]);

  const currentParent = categories.find((category) => category.id === currentParentId);

  const openCategory = (category: Category) => {
    const hasChildren = categories.some((item) => item.parent_id === category.id);
    if (hasChildren) {
      setCurrentParentId(category.id);
      setSearchTerm("");
      return;
    }
    onChange?.(category.id);
    setCurrentParentId(category.parent_id);
    setSearchTerm("");
  };

  const goToParent = () => {
    if (!currentParentId) return;
    const parent = categories.find((item) => item.id === currentParentId);
    setCurrentParentId(parent?.parent_id ?? null);
  };

  const goToPath = (index: number) => {
    const item = selectedPath[index];
    if (!item) return;
    setCurrentParentId(item.id);
    setSearchTerm("");
  };

  return (
    <div className={labelClassName}>
      <span>ক্যাটাগরি ও সাব-ক্যাটাগরি <span className="text-destructive">*</span></span>

      <div className="overflow-hidden rounded-xl border border-[#e8e0f2] bg-white">
        <div className="border-b border-[#eeeeee] p-3">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#4b08b8]">
            <FolderTree size={16} />
            পণ্যের সঠিক ক্যাটাগরি খুঁজুন
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-[#ded8e6] bg-[#fafafa] px-3 focus-within:border-[#7c3ac8]">
            <Search size={16} className="shrink-0 text-[#817989]" />
            <input
              type="search"
              autoComplete="off"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="বাংলা বা English-এ ক্যাটাগরি খুঁজুন"
              className="h-10 min-w-0 flex-1 bg-transparent text-sm outline-none"
              aria-label="ক্যাটাগরি খুঁজুন"
            />
            {searchTerm && (
              <button type="button" onClick={() => setSearchTerm("")} className="text-xs text-[#5b16b9]">
                মুছুন
              </button>
            )}
          </div>
        </div>

        {searchTerm.trim() ? (
          <div className="max-h-72 overflow-y-auto p-2">
            {searchResults.length ? searchResults.map(({ category, path, hasChildren }) => (
              <button
                key={category.id}
                type="button"
                onClick={() => openCategory(category)}
                aria-pressed={category.id === value}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-3 text-left transition hover:bg-[#f8f4ff]"
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium text-[#302b36]">{category.name_bn}</span>
                  <span className="mt-0.5 block truncate text-[11px] text-[#89828f]">
                    {path.map((item) => item.name_bn).join(" › ")}
                  </span>
                </span>
                {hasChildren ? <ChevronRight size={17} className="shrink-0 text-[#817989]" /> : <span className="text-[11px] font-semibold text-[#5b16b9]">নির্বাচন</span>}
              </button>
            )) : (
              <p className="p-5 text-center text-xs text-[#89828f]">এই নামে কোনো ক্যাটাগরি পাওয়া যায়নি। বাংলা বা English নাম দিয়ে চেষ্টা করুন।</p>
            )}
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2 border-b border-[#eeeeee] bg-[#faf9fc] px-3 py-2.5">
              {currentParentId ? (
                <button
                  type="button"
                  onClick={goToParent}
                  aria-label="আগের ধাপে যান"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full hover:bg-[#f0eafa]"
                >
                  <ChevronLeft size={19} />
                </button>
              ) : (
                <FolderTree size={17} className="ml-2 shrink-0 text-[#5b16b9]" />
              )}
              <span className="min-w-0 flex-1 truncate text-xs font-semibold text-[#4b08b8]">
                {currentParent ? currentParent.name_bn : "মূল ক্যাটাগরি"}
              </span>
              {currentParentId && (
                <button type="button" onClick={() => setCurrentParentId(null)} className="text-[11px] font-medium text-[#5b16b9]">
                  সব ক্যাটাগরি
                </button>
              )}
            </div>

            <div className="max-h-80 overflow-y-auto divide-y divide-[#f0edf3]">
              {currentCategories.length ? currentCategories.map((category) => {
                const hasChildren = categories.some((item) => item.parent_id === category.id);
                const selected = value === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => openCategory(category)}
                    className={"flex min-h-12 w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-[#faf7ff] " + (selected ? "bg-[#f5edff]" : "")}
                    aria-pressed={selected}
                  >
                    <span className={"grid h-7 w-7 shrink-0 place-items-center rounded-full " + (selected ? "bg-[#5b16b9] text-white" : "bg-[#f2eef6] text-[#786b83]")}>
                      {selected ? <Check size={15} /> : <FolderTree size={14} />}
                    </span>
                    <span className="min-w-0 flex-1 text-sm font-medium text-[#37313d]">{category.name_bn}</span>
                    {hasChildren ? (
                      <ChevronRight size={17} className="shrink-0 text-[#8b8491]" />
                    ) : (
                      <span className="text-[10px] font-semibold text-[#5b16b9]">{selected ? "নির্বাচিত" : "নির্বাচন"}</span>
                    )}
                  </button>
                );
              }) : (
                <p className="p-5 text-center text-xs text-[#89828f]">এই বিভাগের অধীনে কোনো ক্যাটাগরি পাওয়া যায়নি।</p>
              )}
            </div>
          </>
        )}

        {selectedPath.length > 0 && (
          <div className="border-t border-[#eae3f0] bg-[#fcfaff] px-3 py-3">
            <p className="mb-1 text-[10px] font-semibold text-[#817989]">নির্বাচিত ক্যাটাগরি</p>
            <div className="flex flex-wrap items-center gap-1 text-xs text-[#51485c]">
              {selectedPath.map((item, index) => (
                <span key={item.id} className="inline-flex items-center gap-1">
                  {index > 0 && <ChevronRight size={12} className="text-[#a49aaa]" />}
                  <button type="button" onClick={() => goToPath(index)} className={index === selectedPath.length - 1 ? "font-bold text-[#4b08b8]" : "hover:text-[#4b08b8]"}>
                    {item.name_bn}
                  </button>
                </span>
              ))}
              <button type="button" onClick={() => onChange?.("")} className="ml-auto text-[10px] font-semibold text-[#9a4262] underline">
                নির্বাচন বাতিল
              </button>
            </div>
          </div>
        )}
      </div>

      <input type="hidden" name={name} value={value} />
      <span className="text-xs font-normal text-muted-foreground">
        মূল ক্যাটাগরি থেকে ধাপে ধাপে সবচেয়ে নির্দিষ্ট সাব-ক্যাটাগরি নির্বাচন করুন।
      </span>
    </div>
  );
}
