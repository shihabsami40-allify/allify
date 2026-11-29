import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { canPurchaseProduct, sanitizeStoredCart, type StoredCartLine } from "@/lib/cart-validation";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ALLIFY — Your Local Marketplace" },
      { name: "description", content: "চট্টগ্রামের স্থানীয় দোকান থেকে পোশাক, জুতা, ঘড়ি, ব্যাগ ও নিত্যপ্রয়োজনীয় পণ্য কিনুন।" },
      { property: "og:title", content: "ALLIFY — Your Local Marketplace" },
      { property: "og:description", content: "চট্টগ্রামের স্থানীয় ব্যবসার ডিজিটাল ঠিকানা।" },
      { property: "og:type", content: "website" },
      { name: "theme-color", content: "#4b08b8" },
    ],
  }),
  component: Index,
});

type StoreProduct = {
  id: string;
  slug: string;
  title_bn: string;
  price: number;
  compare_price?: number | null;
  stock: number;
  category_id?: string | null;
  product_images?: { url: string }[];
  seller_stores?: { id?: string; name: string; slug?: string; logo_url?: string | null; is_demo?: boolean } | null;
};

const bdt = (n: number) => "৳ " + Number(n || 0).toLocaleString("bn-BD");


function Index() {
  const [cartCount, setCartCount] = useState(0);
  const [toast, setToast] = useState("");
  const [search, setSearch] = useState("");



  const cats = useQuery({
    queryKey: ["homepage-categories-v1"],
    queryFn: async () => {
      const { data, error } = await supabase.from("categories").select("id,slug,name_bn,name_en,sort_order").order("sort_order").limit(12);
      if (error) throw error;
      return data ?? [];
    },
    staleTime: 300_000,
    gcTime: 600_000,
    retry: 1,
  });

  const prods = useQuery({
    queryKey: ["popular-active-store-products-v2"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("id,slug,title_bn,price,compare_price,stock,category_id,product_images(url,sort_order),seller_stores!inner(id,name,slug,logo_url,is_demo,status)")
        .eq("status", "active")
        .eq("seller_stores.status", "active")
        .order("sort_order", { referencedTable: "product_images", ascending: true })
        .order("sold_count", { ascending: false })
        .limit(12);
      if (error) throw error;
      return (data ?? []) as StoreProduct[];
    },
    staleTime: 60_000,
    gcTime: 300_000,
    retry: 1,
  });

  useEffect(() => {
    const update = () => {
      try {
        const saved = JSON.parse(localStorage.getItem("allify-cart") || "[]");
        const safeCart = sanitizeStoredCart(saved);
        setCartCount(safeCart.reduce((n, row) => n + row.quantity, 0));
        localStorage.setItem("allify-cart", JSON.stringify(safeCart));
      } catch {
        setCartCount(0);
      }
    };
    update();
    window.addEventListener("storage", update);
    return () => window.removeEventListener("storage", update);
  }, []);

  const addToCart = (product: StoreProduct) => {
    if (!canPurchaseProduct(product)) {
      setToast(product.seller_stores?.is_demo ? "নমুনা পণ্য — অর্ডার বন্ধ" : "এই পণ্যটি বর্তমানে স্টকে নেই");
      window.setTimeout(() => setToast(""), 2200);
      return;
    }
    try {
      const saved = JSON.parse(localStorage.getItem("allify-cart") || "[]");
      const next = sanitizeStoredCart(saved);
      const found = next.find((row: any) => row.product?.id === product.id);
      const stockLimit = Math.max(0, Math.min(99, Number(product.stock) || 0));
      if (stockLimit < 1) {
        setToast("এই পণ্যটি বর্তমানে স্টকে নেই");
        window.setTimeout(() => setToast(""), 2200);
        return;
      }
      if (found) {
        if (Number(found.quantity || 0) >= stockLimit) {
          setToast("স্টকে থাকা সর্বোচ্চ পরিমাণ কার্টে যোগ করা হয়েছে");
          window.setTimeout(() => setToast(""), 2200);
          return;
        }
        found.quantity = Number(found.quantity || 0) + 1;
      } else next.push({ product: product as StoredCartLine["product"], quantity: 1 });
      localStorage.setItem("allify-cart", JSON.stringify(next));
      setCartCount(next.reduce((n: number, row: any) => n + Number(row.quantity || 0), 0));
      setToast("পণ্যটি কার্টে যোগ হয়েছে");
      window.setTimeout(() => setToast(""), 2200);
    } catch {
      setToast("কার্টে পণ্য যোগ করা যায়নি। আবার চেষ্টা করুন।");
      window.setTimeout(() => setToast(""), 2500);
    }
  };

  const categoryIcons: Record<string,string> = {
    "পোশাক":"👕","জুতা":"👟","ঘড়ি":"⌚","ব্যাগ":"👜","ইলেকট্রনিক্স":"🎧",
    "মোবাইল":"📱","সৌন্দর্য":"✨","গৃহস্থালি":"🏠","খেলাধুলা":"⚽","শিশু":"🧸",
    "ফ্যাশন":"👗","নিত্যপ্রয়োজনীয়":"🛒"
  };

  return (
    <div className="min-h-screen bg-[#faf8ff] text-[#211532]">
      <div className="bg-gradient-to-r from-[#26005f] via-[#4c08b8] to-[#26005f] px-3 py-2 text-center text-[10px] font-semibold tracking-wide text-white md:text-xs">
        ✦ চট্টগ্রামের ক্রেতা ও বিক্রেতাদের জন্য এক মার্কেটপ্লেস ✦
      </div>

      <header className="sticky top-0 z-30 border-b border-[#eee7fb] bg-white/95 shadow-[0_8px_28px_rgba(55,12,120,.07)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-3 py-2.5 md:flex-nowrap md:gap-5 md:px-6">
          <a href="/" aria-label="ALLIFY হোম" className="flex shrink-0 items-center gap-2">
            <img src="/allify-logo.svg" alt="ALLIFY" className="h-11 w-11 rounded-xl object-contain md:h-14 md:w-14" />
            <span className="leading-none">
              <strong className="block text-[22px] font-black tracking-[.07em] text-[#4b08b8] md:text-[26px]">ALLIFY</strong>
              <small className="mt-1 block text-[8px] font-semibold tracking-[.14em] text-[#766b8c]">ONE MARKETPLACE</small>
            </span>
          </a>

          <form action="/search" className="order-3 flex w-full flex-1 items-center rounded-2xl border border-[#e7ddf7] bg-[#faf8ff] p-1.5 shadow-inner md:order-none md:min-w-0">
            <span className="pl-2 text-lg text-[#8b70b7]" aria-hidden="true">⌕</span>
            <input name="q" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="পণ্য খুঁজুন" placeholder="পণ্য, দোকান বা ক্যাটাগরি খুঁজুন..." className="min-w-0 flex-1 bg-transparent px-2.5 py-1.5 text-sm outline-none placeholder:text-[#a49ab3]" />
            <button className="rounded-xl bg-gradient-to-r from-[#4b08b8] to-[#7418dc] px-4 py-2.5 text-xs font-extrabold text-white shadow-[0_5px_14px_rgba(75,8,184,.22)] transition hover:brightness-110 md:px-6">খুঁজুন</button>
          </form>

          <div className="ml-auto flex items-center gap-2 text-xs font-bold md:gap-3">
            <a href="/account" className="hidden rounded-xl px-3 py-2.5 text-[#4b08b8] transition hover:bg-[#f5efff] sm:inline-flex">অ্যাকাউন্ট</a>
            <a href="/cart" className="inline-flex items-center gap-2 rounded-xl border border-[#eadffb] bg-[#f8f3ff] px-3 py-2.5 text-[#4b08b8] transition hover:border-[#cdb4f4]">
              <span aria-hidden="true">🛒</span><span>কার্ট</span><span className="rounded-full bg-[#f8c51c] px-2 py-0.5 text-[10px] text-[#35105f]">{cartCount.toLocaleString("bn-BD")}</span>
            </a>
          </div>
        </div>
        <nav className="mx-auto flex max-w-7xl items-center gap-5 overflow-x-auto whitespace-nowrap px-4 pb-3 text-[11px] font-bold text-[#625476] md:gap-8 md:px-6 md:text-xs">
          <a href="/market" className="text-[#4b08b8]">সব পণ্য</a>
          <a href="#categories" className="transition hover:text-[#4b08b8]">ক্যাটাগরি</a>
          <a href="#products" className="transition hover:text-[#4b08b8]">জনপ্রিয় পণ্য</a>
          <a href="#seller" className="transition hover:text-[#4b08b8]">বিক্রেতা হোন</a>
          <span className="ml-auto hidden items-center gap-1 text-[#84799a] sm:inline-flex">⌖ চট্টগ্রাম জেলা</span>
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-3 pb-28 pt-4 md:px-6 md:pt-7">
        <section className="relative isolate overflow-hidden rounded-[25px] border border-[#6d2bd0]/20 bg-[linear-gradient(120deg,#26005f_0%,#4b08b8_48%,#7418dc_100%)] px-5 py-6 text-white shadow-[0_22px_55px_rgba(63,10,143,.22)] md:grid md:min-h-[350px] md:grid-cols-[1.1fr_.9fr] md:items-center md:rounded-[34px] md:px-12 md:py-10">
          <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border-[24px] border-[#f8c51c]/20 md:h-96 md:w-96" />
          <div className="pointer-events-none absolute -bottom-28 left-[34%] h-64 w-64 rounded-full bg-[#a64aff]/20 blur-3xl" />
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#f8d85a]/40 bg-white/10 px-3 py-1.5 text-[9px] font-extrabold tracking-[.13em] text-[#ffe477] md:text-[10px]">✦ CHATTOGRAM LOCAL MARKETPLACE</span>
            <h1 className="mt-4 max-w-2xl text-[27px] font-black leading-[1.22] tracking-tight md:mt-5 md:text-[52px] md:leading-[1.13]">Shop Smarter,<br /><span className="text-[#ffdc42]">Live Better!</span></h1>
            <p className="mt-3 max-w-xl text-[12px] leading-6 text-white/80 md:mt-4 md:text-base md:leading-8">চট্টগ্রামের পরিচিত দোকান ও পছন্দের পণ্য—সব এক মার্কেটপ্লেসে। সহজে খুঁজুন, পছন্দ করুন এবং অর্ডার করুন।</p>
            <div className="mt-5 flex flex-wrap gap-2.5 md:mt-7 md:gap-3">
              <a href="/market" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#ffdc42] to-[#f5a900] px-5 py-3 text-xs font-black text-[#32105f] shadow-[0_9px_24px_rgba(248,197,28,.24)] transition hover:-translate-y-0.5 md:px-6 md:py-3.5 md:text-sm">কেনাকাটা শুরু করুন <span aria-hidden="true">↗</span></a>
              <a href="/seller" className="inline-flex items-center rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-xs font-bold text-white transition hover:bg-white/20 md:px-5 md:py-3.5">বিক্রেতা হিসেবে যুক্ত হোন</a>
            </div>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[10px] font-semibold text-white/75 md:mt-7 md:text-xs">
              <span>✓ বিস্তৃত পণ্যের সংগ্রহ</span><span>✓ নিরাপদ কেনাকাটা</span><span>✓ চট্টগ্রামভিত্তিক মার্কেটপ্লেস</span>
            </div>
          </div>
          <div className="relative z-10 mt-5 flex min-h-[150px] items-center justify-center md:mt-0 md:min-h-[280px]">
            <div className="absolute h-44 w-44 rounded-full border border-white/20 bg-white/[.06] shadow-[0_0_80px_rgba(248,197,28,.16)] md:h-64 md:w-64" />
            <div className="absolute h-36 w-36 rounded-full border border-dashed border-[#ffdc42]/60 md:h-56 md:w-56" />
            <img src="/allify-logo.svg" alt="" aria-hidden="true" className="relative z-10 h-36 w-36 drop-shadow-[0_18px_28px_rgba(0,0,0,.28)] md:h-56 md:w-56" />
            <span className="absolute right-0 top-2 rounded-xl border border-white/70 bg-white px-3 py-2 text-[10px] font-extrabold text-[#4b08b8] shadow-xl md:right-4 md:top-6 md:text-xs">🛍️ পছন্দের পণ্য</span>
            <span className="absolute bottom-0 left-0 rounded-xl border border-[#ffe477]/60 bg-[#ffdc42] px-3 py-2 text-[10px] font-extrabold text-[#35105f] shadow-xl md:bottom-5 md:left-3 md:text-xs">চট্টগ্রামের এক বাজার</span>
          </div>
        </section>

        <section className="mt-7 md:mt-11" id="categories">
          <div className="mb-3 flex items-end justify-between md:mb-5">
            <div><p className="text-[9px] font-extrabold tracking-[.16em] text-[#8c70b5] md:text-[10px]">EXPLORE COLLECTIONS</p><h2 className="mt-1 text-lg font-black text-[#291344] md:text-2xl">ক্যাটাগরি থেকে খুঁজুন</h2><p className="mt-1 text-[10px] text-[#8c829b] md:text-xs">আপনার পছন্দের পণ্য এক জায়গায়</p></div>
            <a href="/category" className="rounded-lg px-2 py-2 text-[10px] font-extrabold text-[#5b16b9] hover:bg-[#f2eaff] md:text-xs">সব ক্যাটাগরি →</a>
          </div>
          <div className="grid grid-cols-4 gap-2 md:grid-cols-6 md:gap-3">
            {cats.isLoading && <p className="col-span-full py-5 text-center text-xs text-[#8c829b]">ক্যাটাগরি লোড হচ্ছে…</p>}
            {cats.error && <p className="col-span-full py-5 text-center text-xs text-red-600">ক্যাটাগরি লোড করা যায়নি।</p>}
            {cats.data?.map((cat) => (
              <a key={cat.id} href={"/category?category=" + encodeURIComponent(cat.slug)} className="group rounded-2xl border border-[#eee5fa] bg-white px-1.5 py-3 text-center shadow-[0_4px_16px_rgba(62,16,120,.045)] transition duration-200 hover:-translate-y-1 hover:border-[#cdb4f4] hover:shadow-[0_12px_24px_rgba(62,16,120,.10)] md:rounded-[22px] md:px-3 md:py-5">
                <span className="mx-auto mb-2 grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-[#f7efff] to-[#ece0ff] text-xl shadow-inner transition group-hover:scale-105 md:mb-3 md:h-14 md:w-14 md:text-[28px]">{categoryIcons[cat.name_bn] || "🛍️"}</span>
                <b className="block truncate text-[10px] font-extrabold text-[#382052] md:text-sm">{cat.name_bn}</b>
                <small className="mt-1 hidden text-[10px] text-[#9589a7] md:block">{cat.name_en || "Explore products"}</small>
              </a>
            ))}
            {!cats.isLoading && !cats.error && (cats.data?.length ?? 0) === 0 && <p className="col-span-full rounded-2xl border border-[#eee5fa] bg-white p-5 text-center text-xs text-[#8c829b]">ক্যাটাগরি শিগগিরই যোগ করা হবে।</p>}
          </div>
        </section>

        <section id="products" className="mt-8 md:mt-12">
          <div className="mb-3 flex items-end justify-between md:mb-5">
            <div><p className="text-[9px] font-extrabold tracking-[.16em] text-[#8c70b5] md:text-[10px]">TRENDING NOW</p><h2 className="mt-1 text-lg font-black text-[#291344] md:text-2xl">জনপ্রিয় পণ্য</h2><p className="mt-1 text-[10px] text-[#8c829b] md:text-xs">ALLIFY-তে যা যা খুঁজে পেতে পারেন</p></div>
            <a href="/market" className="rounded-lg px-2 py-2 text-[10px] font-extrabold text-[#5b16b9] hover:bg-[#f2eaff] md:text-xs">সব পণ্য →</a>
          </div>
          {prods.isLoading && <p className="py-8 text-center text-xs text-[#8c829b]">পণ্য লোড হচ্ছে…</p>}
          {prods.error && <p className="rounded-2xl border border-red-100 bg-white p-5 text-sm text-red-600">পণ্য লোড করা যায়নি। অনুগ্রহ করে পরে আবার চেষ্টা করুন।</p>}
          <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-3 md:grid-cols-4 md:gap-4">
            {prods.data?.map((product) => (
              <article key={product.id} className="group overflow-hidden rounded-2xl border border-[#eee5fa] bg-white shadow-[0_5px_20px_rgba(62,16,120,.05)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(62,16,120,.12)]">
                <a href={"/product?slug=" + encodeURIComponent(product.slug)} className="block">
                  <div className="grid aspect-square w-full place-items-center overflow-hidden bg-gradient-to-br from-[#fbf9ff] via-[#f6f0ff] to-[#eee5fb] p-1.5 md:p-3">
                    {product.product_images?.[0]?.url ? <img src={product.product_images[0].url} alt={product.title_bn} loading="lazy" className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.04]" onError={(e) => { e.currentTarget.style.display = "none"; }} /> : <span className="text-3xl md:text-5xl">🛍️</span>}
                  </div>
                </a>
                <div className="p-2.5 md:p-3.5">
                  <a href={"/product?slug=" + encodeURIComponent(product.slug)} className="block"><h3 className="line-clamp-2 min-h-8 text-[10px] font-bold leading-snug text-[#30203f] md:min-h-10 md:text-sm">{product.title_bn}</h3></a>
                  <div className="mt-2 flex min-w-0 items-center justify-between gap-1.5">
                    <p className="shrink-0 text-xs font-black text-[#4b08b8] md:text-base">{bdt(product.price)}</p>
                    <a href={product.seller_stores?.slug ? "/store?slug=" + encodeURIComponent(product.seller_stores.slug) : "/market"} className="flex min-w-0 items-center justify-end gap-1 text-right text-[8px] text-[#8b8099] hover:underline md:text-[10px]">{product.seller_stores?.logo_url ? <img src={product.seller_stores.logo_url} alt="" loading="lazy" className="h-4 w-4 shrink-0 rounded-full border border-[#eee5fa] object-cover" onError={(e) => { e.currentTarget.style.display = "none"; }} /> : <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full border border-[#eee5fa] bg-[#f7f0ff] text-[8px] font-bold text-[#4b08b8]">{(product.seller_stores?.name || "দ").slice(0,1)}</span>}<span className="min-w-0 truncate">{product.seller_stores?.name || "স্থানীয় দোকান"}</span></a>
                  </div>
                  {product.compare_price ? <s className="mt-1 block text-[9px] text-[#a49ab3] md:text-[10px]">{bdt(product.compare_price)}</s> : null}
                </div>
                <div className="px-2.5 pb-2.5 md:px-3.5 md:pb-3.5">
                  <button type="button" disabled={!canPurchaseProduct(product)} onClick={() => addToCart(product)} className="w-full rounded-xl border border-[#d9c8f3] bg-[#f8f3ff] py-2.5 text-[9px] font-extrabold text-[#4b08b8] transition hover:border-[#4b08b8] hover:bg-[#4b08b8] hover:text-white disabled:cursor-not-allowed disabled:opacity-50 md:text-xs">{product.seller_stores?.is_demo ? "নমুনা পণ্য — অর্ডার বন্ধ" : "কার্টে যোগ করুন"}</button>
                </div>
              </article>
            ))}
            {!prods.isLoading && !prods.error && (prods.data?.length ?? 0) === 0 && <p className="col-span-full rounded-2xl border border-[#eee5fa] bg-white p-7 text-center text-sm text-[#8c829b]">জনপ্রিয় পণ্য শিগগিরই এখানে দেখা যাবে।</p>}
          </div>
        </section>

        <section id="local" className="relative mt-8 flex items-center justify-between gap-3 overflow-hidden rounded-2xl border border-[#eee5fa] bg-gradient-to-r from-[#f7f0ff] via-white to-[#fff8dc] px-4 py-4 md:mt-10 md:rounded-[26px] md:px-8 md:py-6">
          <div><strong className="text-xs font-extrabold text-[#3b176b] md:text-base">চট্টগ্রামের স্থানীয় ব্যবসাকে সমর্থন করুন</strong><span className="mt-1 block text-[10px] text-[#827593] md:text-xs">স্থানীয় বিক্রেতাদের পণ্য আবিষ্কার করুন — এক প্ল্যাটফর্মে।</span></div>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-xl text-[#5b16b9] shadow-sm md:h-14 md:w-14 md:rounded-2xl md:text-3xl">⌖</span>
        </section>

        <section id="seller" className="relative mt-9 flex flex-col items-start justify-between gap-5 overflow-hidden rounded-[26px] border border-white/15 bg-[linear-gradient(115deg,#26005f,#4b08b8_62%,#6d16c9)] px-5 py-7 text-white shadow-[0_20px_48px_rgba(55,8,120,.20)] md:mt-12 md:flex-row md:items-center md:rounded-[30px] md:px-10 md:py-9">
          <div><p className="text-[9px] font-extrabold tracking-[.15em] text-[#ffdf55]">GROW WITH ALLIFY</p><h2 className="mt-2 text-xl font-black md:text-2xl">আপনি কি চট্টগ্রামের ব্যবসায়ী?</h2><p className="mt-2 max-w-2xl text-xs leading-6 text-white/75 md:text-sm">ALLIFY-তে আপনার দোকান যুক্ত করুন। প্রাথমিক পর্যায়ে বিক্রেতা নিবন্ধন সম্পূর্ণ ফ্রি। নিজের দোকান ও পণ্য এক লিংকেই ক্রেতাদের দেখান।</p></div>
          <a href="/seller" className="shrink-0 rounded-xl bg-gradient-to-r from-[#ffdc42] to-[#f5a900] px-5 py-3.5 text-xs font-black text-[#32105f] shadow-[0_9px_24px_rgba(248,197,28,.22)] transition hover:-translate-y-0.5">বিক্রেতা হিসেবে যুক্ত হোন →</a>
        </section>
      </main>

      <footer className="mt-5 bg-[#1d0642] px-5 pb-24 pt-9 text-white md:pb-10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-3"><img src="/allify-logo.svg" alt="ALLIFY" className="h-12 w-12 rounded-xl" /><div><b className="text-xl font-black tracking-wider">ALLIFY</b><p className="mt-1 text-[10px] text-white/55">One Marketplace. Endless Possibilities.</p><p className="mt-1 text-xs text-white/65">চট্টগ্রামের স্থানীয় ব্যবসার ডিজিটাল ঠিকানা।</p></div></div>
          <div className="flex flex-col gap-2 text-xs text-white/55 sm:items-end"><span>© ALLIFY · চট্টগ্রাম জেলা · ক্যাশ অন ডেলিভারি</span><a href="/seller" className="font-bold text-[#ffdc42]">আপনার দোকান যুক্ত করুন →</a></div>
        </div>
      </footer>

      <nav aria-label="মোবাইল নেভিগেশন" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-[#e9def8] bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-5px_20px_rgba(55,8,120,.10)] backdrop-blur-xl sm:hidden">
        <a href="/" aria-current="page" className="flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-extrabold text-[#4b08b8]"><span aria-hidden="true" className="text-lg leading-5">⌂</span><span>হোম</span></a>
        <a href="/category" className="flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] text-[#8a7c9e]"><span aria-hidden="true" className="text-lg leading-5">▦</span><span>ক্যাটাগরি</span></a>
        <a href="/cart" className="flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] text-[#8a7c9e]"><span aria-hidden="true" className="text-lg leading-5">🛒</span><span>কার্ট ({cartCount.toLocaleString("bn-BD")})</span></a>
        <a href="/account" className="flex min-h-14 flex-col items-center justify-center gap-0.5 text-[10px] text-[#8a7c9e]"><span aria-hidden="true" className="text-lg leading-5">♙</span><span>অ্যাকাউন্ট</span></a>
      </nav>
      {toast && <div role="status" className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-[#35105f] px-5 py-3 text-sm font-semibold text-white shadow-xl sm:bottom-5">{toast}</div>}
    </div>
  );
}
