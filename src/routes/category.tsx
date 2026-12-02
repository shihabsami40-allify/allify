import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft, Baby, ChevronDown, ChevronRight, Dumbbell, Headphones,
  Heart, House, Search, Shirt, ShoppingBasket, Smartphone, Sparkles,
  Tv, Watch, CarFront, type LucideIcon,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { fetchCachedCatalog } from "@/lib/catalog-cache";

export const Route = createFileRoute("/category")({ component: CategoryPage });

type Category = {
  id: string;
  slug: string;
  name_bn: string;
  name_en?: string | null;
  parent_id?: string | null;
  sort_order?: number | null;
};
type Product = {
  id: string;
  slug: string;
  title_bn: string;
  price: number;
  compare_price?: number | null;
  stock: number;
  category_id?: string | null;
  product_images?: { url: string }[];
  seller_stores?: { name?: string; slug?: string; is_demo?: boolean } | null;
};
type CategoryGroup = {
  slug: string;
  name: string;
  en: string;
  icon: LucideIcon;
  legacy: string[];
  all?: boolean;
};

const groups: CategoryGroup[] = [
  { slug: "just-for-you", name: "আপনার জন্য", en: "Just for You", icon: Sparkles, legacy: [], all: true },
  { slug: "women-girls-fashion", name: "নারী ও মেয়েদের ফ্যাশন", en: "Women's & Girls' Fashion", icon: Shirt, legacy: ["clothing", "shoes"] },
  { slug: "men-boys-fashion", name: "পুরুষ ও ছেলেদের ফ্যাশন", en: "Men's & Boys' Fashion", icon: Heart, legacy: ["clothing", "shoes"] },
  { slug: "electronic-accessories", name: "ইলেকট্রনিক অ্যাকসেসরিজ", en: "Electronic Accessories", icon: Headphones, legacy: ["electronics-audio", "mobile"] },
  { slug: "electronics-device", name: "ইলেকট্রনিক ডিভাইস", en: "Electronic Devices", icon: Smartphone, legacy: ["electronics"] },
  { slug: "tv-home-appliances", name: "টিভি ও হোম অ্যাপ্লায়েন্স", en: "TV & Home Appliances", icon: Tv, legacy: ["electronics-tv", "electronics-appliances"] },
  { slug: "health-beauty", name: "স্বাস্থ্য ও সৌন্দর্য", en: "Health & Beauty", icon: Sparkles, legacy: ["beauty"] },
  { slug: "watches-bags-jewellery", name: "ঘড়ি, ব্যাগ ও জুয়েলারি", en: "Watches, Bags & Jewellery", icon: Watch, legacy: ["watches", "bags"] },
  { slug: "mother-baby", name: "মা ও শিশু", en: "Mother & Baby", icon: Baby, legacy: [] },
  { slug: "groceries-pets", name: "গ্রোসারি ও পোষা প্রাণী", en: "Groceries & Pets", icon: ShoppingBasket, legacy: ["daily", "food-drinks"] },
  { slug: "home-lifestyle", name: "হোম ও লাইফস্টাইল", en: "Home & Lifestyle", icon: House, legacy: ["home"] },
  { slug: "sports-outdoors", name: "স্পোর্টস ও আউটডোর", en: "Sports & Outdoors", icon: Dumbbell, legacy: [] },
  { slug: "automotive-motorbike", name: "অটোমোটিভ ও মোটরবাইক", en: "অটোমোটিভ ও মোটরবাইক", icon: CarFront, legacy: [] },
];

function CategoryPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [activeSlug, setActiveSlug] = useState("just-for-you");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [openGroups, setOpenGroups] = useState<string[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [productsLoading, setProductsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("darazCategory");
    if (requested && groups.some((group) => group.slug === requested)) setActiveSlug(requested);
    const legacy = params.get("category");
    if (legacy) setSelectedCategory(legacy);

    (async () => {
      try {
        const loaded = await fetchCachedCatalog<Category[]>("categories:v1", async () => {
          const categoryResult = await supabase
            .from("categories")
            .select("id,slug,name_bn,name_en,parent_id,sort_order")
            .order("sort_order");
          if (categoryResult.error) throw categoryResult.error;
          return (categoryResult.data ?? []) as Category[];
        });
        if (!alive) return;
        setCategories(loaded);
        // The category browser does not display products until a subcategory is chosen.
        // Avoid downloading an unused product batch on the initial category-page visit.
        if (legacy) {
          const match = groups.find((group) => group.legacy.includes(legacy));
          if (match) setActiveSlug(match.slug);
          const selected = loaded.find((item) => item.slug === legacy);
          if (selected) {
            const cachedProducts = await fetchCachedCatalog<Product[]>("category-products:v1:" + selected.id, async () => {
              const productResult = await supabase
                .from("products")
                .select("id,slug,title_bn,price,compare_price,stock,category_id,product_images(url,sort_order),seller_stores!inner(name,slug,is_demo,status)")
                .eq("status", "active")
                .eq("seller_stores.status", "active")
                .eq("category_id", selected.id)
                .order("sort_order", { referencedTable: "product_images", ascending: true })
                .order("sold_count", { ascending: false })
                .limit(100);
              if (productResult.error) throw productResult.error;
              return (productResult.data ?? []) as Product[];
            });
            if (!alive) return;
            setProducts(cachedProducts);
          }
        }
        const initialGroup = groups.find((group) => group.slug === requested) ?? groups[0];
        const initialRoots = loaded.filter((item) => initialGroup.all ? !item.parent_id : initialGroup.legacy.includes(item.slug));
        const firstRoot = initialRoots[0];
        const firstChild = firstRoot ? loaded.find((item) => item.parent_id === firstRoot.id) : undefined;
        if (firstChild) setOpenGroups([firstChild.id]);
      } catch (e: unknown) {
        if (alive) setError(e instanceof Error ? e.message : "ক্যাটাগরি লোড করা যায়নি। আবার চেষ্টা করুন।");
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => { alive = false; };
  }, []);

  const activeGroup = groups.find((group) => group.slug === activeSlug) ?? groups[0];
  const rootCategories = useMemo(
    () => categories.filter((category) => activeGroup.all ? !category.parent_id : activeGroup.legacy.includes(category.slug)),
    [categories, activeGroup],
  );
  const accordionGroups = useMemo(() => {
    const result: { id: string; title: string; cards: Category[]; category?: Category }[] = [];
    for (const root of rootCategories) {
      const children = categories.filter((item) => item.parent_id === root.id);
      const nested = children.some((child) => categories.some((item) => item.parent_id === child.id));
      if (nested) {
        for (const child of children) {
          // Keep the same hierarchy as Product Add: a second-level category is selectable,
          // and its own children are available as the next precise category choice.
          const exactChildren = categories.filter((item) => item.parent_id === child.id);
          result.push({ id: child.id, title: child.name_bn, cards: exactChildren, category: child });
        }
      } else if (children.length) {
        result.push({ id: root.id, title: root.name_bn, cards: children });
      } else {
        result.push({ id: root.id, title: root.name_bn, cards: [root] });
      }
    }
    return result;
  }, [categories, rootCategories]);

  const visibleIds = useMemo(() => {
    const seen = new Set<string>();
    const queue = [...rootCategories.map((item) => item.id)];
    while (queue.length) {
      const parentId = queue.shift()!;
      if (seen.has(parentId)) continue;
      seen.add(parentId);
      for (const category of categories) if (category.parent_id === parentId) queue.push(category.id);
    }
    return seen;
  }, [categories, rootCategories]);

  const filteredProducts = useMemo(() => {
    const selected = categories.find((category) => category.slug === selectedCategory);
    return products.filter((product) => {
      if (!product.category_id || !visibleIds.has(product.category_id)) return false;
      // Match the exact category selected by the seller in Product Add.
      return !selected || product.category_id === selected.id;
    });
  }, [categories, products, selectedCategory, visibleIds]);

  const visibleGroups = accordionGroups.map((group) => ({
    ...group,
    cards: group.cards.filter((item) => {
      const q = searchTerm.trim().toLocaleLowerCase();
      return !q || item.name_bn.toLocaleLowerCase().includes(q) || (item.name_en ?? "").toLocaleLowerCase().includes(q);
    }),
  })).filter((group) => {
    const q = searchTerm.trim().toLocaleLowerCase();
    return group.cards.length > 0 || (!q && group.title.length > 0);
  });

  const chooseGroup = (slug: string) => {
    setActiveSlug(slug);
    setSelectedCategory("");
    const params = new URLSearchParams(window.location.search);
    params.set("darazCategory", slug);
    params.delete("category");
    window.history.replaceState({}, "", "/category?" + params.toString());
    const group = groups.find((item) => item.slug === slug);
    const roots = categories.filter((item) => group?.all ? !item.parent_id : group?.legacy.includes(item.slug));
    const firstChild = roots[0] && categories.find((item) => item.parent_id === roots[0].id);
    setOpenGroups(firstChild ? [firstChild.id] : roots[0] ? [roots[0].id] : []);
  };

  const chooseSubcategory = async (category: Category) => {
    setSelectedCategory(category.slug);
    const params = new URLSearchParams(window.location.search);
    params.set("category", category.slug);
    params.delete("darazCategory");
    window.history.replaceState({}, "", "/category?" + params.toString());

    // Use the exact category_id saved by Product Add; do not mix in child categories.
    setProductsLoading(true);
    try {
      const cachedProducts = await fetchCachedCatalog<Product[]>("category-products:v1:" + category.id, async () => {
        const { data, error: productError } = await supabase
          .from("products")
          .select("id,slug,title_bn,price,compare_price,stock,category_id,product_images(url,sort_order),seller_stores!inner(name,slug,is_demo,status)")
          .eq("status", "active")
          .eq("seller_stores.status", "active")
          .eq("category_id", category.id)
          .order("sort_order", { referencedTable: "product_images", ascending: true })
          .order("sold_count", { ascending: false })
          .limit(100);
        if (productError) throw productError;
        return (data ?? []) as Product[];
      });
      setProducts(cachedProducts);
    } catch (e) {
      console.error("Category products could not be loaded", e);
      setProducts([]);
    } finally {
      setProductsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#24212a]">
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-[#eeeeee] bg-white px-3 shadow-[0_1px_5px_rgba(0,0,0,0.04)] sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <a href="/" aria-label="হোমে ফিরে যান" className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-[#34303a] hover:bg-[#f5f5f5]"><ArrowLeft size={21} strokeWidth={2.2} /></a>
          <h1 className="truncate text-[17px] font-bold text-[#29252e]">Categories</h1>
        </div>
        <button type="button" aria-label="ক্যাটাগরি খুঁজুন" onClick={() => setSearchOpen((value) => !value)} className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-[#49444f] hover:bg-[#f5f5f5]"><Search size={21} /></button>
      </header>

      {searchOpen && <div className="sticky top-14 z-30 border-b border-[#eeeeee] bg-white px-3 py-2">
        <input autoFocus value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="ক্যাটাগরি বা সাব-ক্যাটাগরি খুঁজুন" className="h-10 w-full rounded-lg border border-[#e5e1e8] bg-[#f8f8f8] px-3 text-sm outline-none focus:border-[#6d28d9]" />
      </div>}

      {loading ? <div className="p-10 text-center text-sm text-[#888]">ক্যাটাগরি লোড হচ্ছে…</div> :
        error ? <div role="alert" className="m-4 rounded-xl border border-red-200 bg-white p-5 text-sm text-red-700">{error} <button onClick={() => window.location.reload()} className="ml-2 underline">আবার চেষ্টা করুন</button></div> :
        <main className="mx-auto grid min-h-[calc(100vh-56px)] max-w-6xl grid-cols-[27%_73%] sm:grid-cols-[230px_minmax(0,1fr)]">
          <aside aria-label="মূল ক্যাটাগরি" className="sticky top-14 h-[calc(100vh-56px)] overflow-y-auto border-r border-[#eeeeee] bg-[#f5f5f5]">
            {groups.map((group) => {
              const active = activeGroup.slug === group.slug;
              const Icon = group.icon;
              return <button key={group.slug} type="button" onClick={() => chooseGroup(group.slug)} aria-pressed={active} className={"relative flex min-h-[88px] w-full flex-col items-center justify-center gap-1.5 border-b border-[#eaeaea] px-1.5 py-3 text-center transition " + (active ? "bg-white font-bold text-[#4b08b8]" : "bg-[#f5f5f5] font-medium text-[#55515b] hover:bg-white/70")}>
                {active && <span className="absolute inset-y-0 left-0 w-[3px] bg-[#f3c51b]" />}
                <Icon size={23} strokeWidth={1.7} />
                <span className="line-clamp-3 text-[10px] leading-[1.35] sm:text-xs">{group.en}</span>
              </button>;
            })}
          </aside>

          <section className="min-w-0 bg-white px-2.5 py-3 sm:px-5 sm:py-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[10px] font-medium text-[#99949e]">BROWSE CATEGORY</p>
                <h2 className="mt-0.5 truncate text-sm font-bold text-[#302b35] sm:text-base">{activeGroup.en}</h2>
              </div>
              <span className="shrink-0 text-[10px] text-[#99949e]">{accordionGroups.reduce((sum, item) => sum + item.cards.length, 0)} subcategories</span>
            </div>

            {visibleGroups.length ? <div className="space-y-2.5">
              {visibleGroups.map((group) => {
                const expanded = openGroups.includes(group.id);
                return <section key={group.id} className="overflow-hidden rounded-md border border-[#eeeeee] bg-white">
                  <button type="button" onClick={() => group.category ? chooseSubcategory(group.category) : setOpenGroups((current) => expanded ? current.filter((id) => id !== group.id) : [...current, group.id])} aria-expanded={group.category ? undefined : expanded} className={"flex min-h-11 w-full items-center justify-between gap-2 px-3 py-2.5 text-left " + (selectedCategory === group.category?.slug ? "bg-[#f6efff]" : "bg-[#fafafa]")}>
                    <span className="line-clamp-2 text-xs font-bold text-[#333039] sm:text-sm">{group.title}</span>
                    {group.category ? <ChevronRight size={17} className="shrink-0 text-[#77717d]" /> : expanded ? <ChevronDown size={17} className="shrink-0 text-[#77717d]" /> : <ChevronRight size={17} className="shrink-0 text-[#77717d]" />}
                  </button>
                  {(expanded && !group.category || group.category && group.cards.length > 0) && <div className="grid grid-cols-3 gap-x-1.5 gap-y-3 border-t border-[#f0f0f0] px-1.5 py-3 sm:gap-x-3 sm:px-3">
                    {group.cards.map((category) => <button key={category.id} type="button" onClick={() => chooseSubcategory(category)} className={"flex min-w-0 flex-col items-center rounded-lg p-1 text-center transition hover:bg-[#faf7ff] " + (selectedCategory === category.slug ? "bg-[#f6efff] ring-1 ring-[#d7c1f3]" : "")}>
                      <span className="grid aspect-square w-full max-w-[92px] place-items-center rounded-md bg-[#f5f5f5] text-[#8a8490]">
                        <ShoppingBasket size={27} strokeWidth={1.35} />
                      </span>
                      <span className="mt-1.5 line-clamp-2 min-h-7 w-full text-[10px] leading-[1.35] text-[#514c56] sm:text-xs">{category.name_bn}</span>
                    </button>)}
                  </div>}
                </section>;
              })}
            </div> : <div className="rounded-lg bg-[#fafafa] p-5 text-center text-xs text-[#888]">কোনো সাব-ক্যাটাগরি পাওয়া যায়নি।</div>}

            {selectedCategory && <section className="mt-6 border-t border-[#eeeeee] pt-4">
              <div className="mb-3 flex items-center justify-between gap-2">
                <div><h3 className="text-sm font-bold text-[#332d38]">এই ক্যাটাগরির পণ্য</h3><p className="mt-1 text-[10px] text-[#99949e]">আপনার পছন্দের পণ্য বেছে নিন</p></div>
                <button type="button" onClick={() => { setSelectedCategory(""); const params = new URLSearchParams(window.location.search); params.delete("category"); window.history.replaceState({}, "", "/category" + (params.size ? "?" + params.toString() : "")); }} className="text-[10px] font-semibold text-[#5b16b9] underline">সব দেখুন</button>
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
                {productsLoading ? <p className="col-span-full rounded-lg bg-[#fafafa] p-4 text-center text-xs text-[#888]">পণ্য লোড হচ্ছে…</p> : filteredProducts.map((product) => <article key={product.id} className="overflow-hidden rounded-lg border border-[#eeeeee] bg-white">
                  <a href={"/product?slug=" + encodeURIComponent(product.slug)} className="block">
                    <div className="grid aspect-square w-full place-items-center overflow-hidden bg-[#f5f5f5] p-3">
                      {product.product_images?.[0]?.url ? <img src={product.product_images[0].url} alt={product.title_bn} loading="lazy" className="h-full w-full object-contain" onError={(event) => { event.currentTarget.style.display = "none"; }} /> : <ShoppingBasket size={38} className="text-[#b5afb9]" />}
                    </div>
                  </a>
                  <div className="p-2.5">
                    <a href={"/product?slug=" + encodeURIComponent(product.slug)} className="line-clamp-2 min-h-9 text-xs font-semibold text-[#39343e]">{product.title_bn}</a>
                    <p className="mt-1.5 text-sm font-bold text-[#4b08b8]">৳ {Number(product.price || 0).toLocaleString("bn-BD")}</p>
                    {product.compare_price ? <s className="text-[10px] text-[#a49ab3]">৳ {Number(product.compare_price).toLocaleString("bn-BD")}</s> : null}
                    <p className="mt-1 text-[10px] text-[#888]">{product.seller_stores?.name || "স্থানীয় দোকান"}</p>
                  </div>
                </article>)}
              </div>
              {!productsLoading && !filteredProducts.length && <p className="rounded-lg bg-[#fafafa] p-4 text-center text-xs text-[#888]">এই ক্যাটাগরিতে এখনো কোনো পণ্য যোগ করা হয়নি।</p>}
            </section>}
          </section>
        </main>}
    </div>
  );
}
