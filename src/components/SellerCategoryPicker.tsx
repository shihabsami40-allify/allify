import { useEffect, useMemo, useState } from "react";
import {
  Baby, CarFront, ChevronDown, ChevronLeft, ChevronRight, Dumbbell, Heart,
  Headphones, House, Search, Shirt, ShoppingBasket, Smartphone, Sparkles, Tv, Watch,
  type LucideIcon,
} from "lucide-react";

type Category = { id: string; slug: string; name_bn: string; parent_id: string | null; sort_order?: number | null };
type Props = {
  categories: Category[];
  value?: string;
  name?: string;
  onChange?: (value: string) => void;
  labelClassName?: string;
};

type CategoryGroup = { slug: string; name: string; icon: LucideIcon; legacy: string[] };

const categoryGroups: CategoryGroup[] = [
  { slug: "women-girls-fashion", name: "নারী ও মেয়েদের ফ্যাশন", icon: Shirt, legacy: ["clothing", "shoes"] },
  { slug: "men-boys-fashion", name: "পুরুষ ও ছেলেদের ফ্যাশন", icon: Heart, legacy: ["clothing", "shoes"] },
  { slug: "electronic-accessories", name: "ইলেকট্রনিক অ্যাকসেসরিজ", icon: Headphones, legacy: ["electronics-audio", "mobile"] },
  { slug: "electronics-device", name: "ইলেকট্রনিক ডিভাইস", icon: Smartphone, legacy: ["electronics"] },
  { slug: "tv-home-appliances", name: "টিভি ও হোম অ্যাপ্লায়েন্স", icon: Tv, legacy: ["electronics-tv", "electronics-appliances"] },
  { slug: "health-beauty", name: "স্বাস্থ্য ও সৌন্দর্য", icon: Sparkles, legacy: ["beauty"] },
  { slug: "watches-bags-jewellery", name: "ঘড়ি, ব্যাগ ও জুয়েলারি", icon: Watch, legacy: ["watches", "bags"] },
  { slug: "mother-baby", name: "মা ও শিশু", icon: Baby, legacy: [] },
  { slug: "groceries-pets", name: "গ্রোসারি ও পোষা প্রাণী", icon: ShoppingBasket, legacy: ["daily", "food-drinks"] },
  { slug: "home-lifestyle", name: "হোম ও লাইফস্টাইল", icon: House, legacy: ["home"] },
  { slug: "sports-outdoors", name: "স্পোর্টস ও আউটডোর", icon: Dumbbell, legacy: [] },
  { slug: "automotive-motorbike", name: "অটোমোটিভ ও মোটরবাইক", icon: CarFront, legacy: [] },
];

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
  const [activeSlug, setActiveSlug] = useState("");
  const [expandedIds, setExpandedIds] = useState<string[]>([]);
  const [currentParentId, setCurrentParentId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (!value) return;
    const path = getCategoryPath(categories, value);
    const root = path[0];
    const group = categoryGroups.find((item) => root && item.legacy.includes(root.slug));
    if (group) setActiveSlug(group.slug);
    setCurrentParentId(path.length > 2 ? path[path.length - 2].id : null);
    setExpandedIds(path.map((item) => item.id));
  }, [categories, value]);

  const activeGroup = categoryGroups.find((group) => group.slug === activeSlug);
  const rootCategories = useMemo(
    () => categories.filter((category) => !category.parent_id && !!activeGroup?.legacy.includes(category.slug))
      .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)),
    [categories, activeGroup],
  );

  const currentCategories = useMemo(() => {
    if (currentParentId) return categories.filter((category) => category.parent_id === currentParentId)
      .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
    return rootCategories;
  }, [categories, currentParentId, rootCategories]);

  const sections = useMemo(() => currentCategories.map((category) => ({
    ...category,
    children: categories.filter((item) => item.parent_id === category.id)
      .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)),
  })), [categories, currentCategories]);

  const selectedPath = getCategoryPath(categories, value);
  const filteredSections = sections.map((section) => ({
    ...section,
    children: section.children.filter((child) => {
      const query = searchTerm.trim().toLocaleLowerCase();
      return !query || child.name_bn.toLocaleLowerCase().includes(query);
    }),
  })).filter((section) => {
    const query = searchTerm.trim().toLocaleLowerCase();
    return !query || section.name_bn.toLocaleLowerCase().includes(query) || section.children.length > 0;
  });

  const chooseGroup = (slug: string) => {
    setActiveSlug(slug);
    setCurrentParentId(null);
    setExpandedIds([]);
    setSearchTerm("");
    onChange?.("");
  };

  const chooseCategory = (category: Category) => {
    const children = categories.filter((item) => item.parent_id === category.id);
    if (children.length) {
      setCurrentParentId(category.id);
      setExpandedIds([]);
      setSearchTerm("");
      return;
    }
    onChange?.(category.id);
    setExpandedIds((current) => current.includes(category.id) ? current : [...current, category.id]);
  };

  const goBack = () => {
    if (!currentParentId) {
      setActiveSlug("");
      setExpandedIds([]);
      return;
    }
    const parent = categories.find((item) => item.id === currentParentId);
    setCurrentParentId(parent?.parent_id ?? null);
    setSearchTerm("");
  };

  const currentParent = categories.find((item) => item.id === currentParentId);

  return (
    <div className={labelClassName}>
      <span>ক্যাটাগরি ও সাব-ক্যাটাগরি <span className="text-destructive">*</span></span>
      <div className="overflow-hidden rounded-xl border border-[#eadffb] bg-white">
        {!activeGroup ? (
          <div className="grid grid-cols-2 gap-0 sm:grid-cols-3">
            {categoryGroups.map((group) => {
              const Icon = group.icon;
              const available = categories.some((item) => !item.parent_id && group.legacy.includes(item.slug));
              return (
                <button key={group.slug} type="button" disabled={!available} onClick={() => chooseGroup(group.slug)}
                  className="flex min-h-[82px] flex-col items-center justify-center gap-2 border-b border-r border-[#eeeeee] px-2 py-3 text-center text-[#4b4650] transition hover:bg-[#faf7ff] disabled:opacity-40">
                  <Icon size={22} strokeWidth={1.7} className="text-[#5b16b9]" />
                  <span className="text-[11px] font-semibold leading-snug">{group.name}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2 border-b border-[#eeeeee] bg-[#fafafa] px-3 py-2.5">
              <button type="button" onClick={goBack} aria-label="পেছনে যান" className="grid h-8 w-8 shrink-0 place-items-center rounded-full hover:bg-[#f0eafa]">
                <ChevronLeft size={19} />
              </button>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-[#4b08b8]">{activeGroup.name}</p>
                <p className="truncate text-[10px] text-[#77717d]">{currentParent ? currentParent.name_bn : "ক্যাটাগরি বেছে নিন"}</p>
              </div>
              <button type="button" onClick={() => { setActiveSlug(""); setCurrentParentId(null); onChange?.(""); }} className="text-[10px] font-semibold text-[#5b16b9] underline">সব বিভাগ</button>
            </div>

            <div className="border-b border-[#eeeeee] px-3 py-2">
              <div className="flex items-center gap-2 rounded-lg border border-[#e8e3ec] bg-[#fafafa] px-2.5">
                <Search size={15} className="text-[#8a8490]" />
                <input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="সাব-ক্যাটাগরি খুঁজুন"
                  className="h-9 min-w-0 flex-1 bg-transparent text-xs outline-none" />
              </div>
            </div>

            {filteredSections.length ? (
              <div className="space-y-2.5 p-2.5">
                {filteredSections.map((section) => {
                  const expanded = expandedIds.includes(section.id);
                  const hasChildren = section.children.length > 0;
                  return (
                    <section key={section.id} className="overflow-hidden rounded-md border border-[#eeeeee]">
                      <button type="button" onClick={() => hasChildren
                        ? setExpandedIds((current) => expanded ? current.filter((id) => id !== section.id) : [...current, section.id])
                        : chooseCategory(section)}
                        aria-expanded={hasChildren ? expanded : undefined}
                        className={"flex min-h-11 w-full items-center justify-between gap-2 px-3 py-2.5 text-left " + (value === section.id ? "bg-[#f6efff]" : "bg-[#fafafa]")}>
                        <span className="text-xs font-bold text-[#333039]">{section.name_bn}</span>
                        {hasChildren ? expanded ? <ChevronDown size={17} /> : <ChevronRight size={17} /> : <span className="text-[10px] font-semibold text-[#5b16b9]">নির্বাচন</span>}
                      </button>
                      {hasChildren && expanded && (
                        <div className="grid grid-cols-3 gap-x-1.5 gap-y-2 border-t border-[#f0f0f0] px-1.5 py-3 sm:grid-cols-4 sm:gap-x-3 sm:px-3">
                          {section.children.map((child) => {
                            const childHasChildren = categories.some((item) => item.parent_id === child.id);
                            return (
                              <button key={child.id} type="button" onClick={() => chooseCategory(child)}
                                className={"flex min-w-0 flex-col items-center rounded-lg p-1 text-center transition hover:bg-[#faf7ff] " + (value === child.id ? "bg-[#f6efff] ring-1 ring-[#d7c1f3]" : "")}>
                                <span className="grid aspect-square w-full max-w-[76px] place-items-center rounded-md bg-[#f5f5f5] text-[#8a8490]">
                                  {childHasChildren ? <ChevronRight size={23} strokeWidth={1.5} /> : <ShoppingBasket size={25} strokeWidth={1.35} />}
                                </span>
                                <span className="mt-1.5 line-clamp-2 min-h-7 w-full text-[10px] leading-[1.35] text-[#514c56]">{child.name_bn}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </section>
                  );
                })}
              </div>
            ) : (
              <p className="p-5 text-center text-xs text-[#888]">এই বিভাগের অধীনে কোনো সাব-ক্যাটাগরি পাওয়া যায়নি।</p>
            )}
          </>
        )}

        {activeGroup && (
          <div className="border-t border-[#eeeeee] bg-[#fcfaff] px-3 py-2.5 text-[11px]">
            <span className="font-semibold text-[#4b08b8]">নির্বাচিত বিভাগ: </span>
            <span className="text-[#625b69]">{selectedPath.length ? selectedPath.map((item) => item.name_bn).join(" › ") : currentParent ? currentParent.name_bn : activeGroup.name}</span>
            {value && <button type="button" onClick={() => onChange?.("")} className="ml-2 font-semibold text-[#5b16b9] underline">পরিবর্তন</button>}
          </div>
        )}
      </div>
      <input type="hidden" name={name} value={value} />
      <span className="text-xs font-normal text-muted-foreground">ক্রেতার Category পেজের একই ক্যাটাগরি কাঠামো থেকে পণ্য নির্বাচন করুন।</span>
    </div>
  );
}
