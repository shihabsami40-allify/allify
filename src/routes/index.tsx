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

  return (
    <div className="min-h-screen" style={{ background: "#faf8ff", color: "#211532" }}>
      <div className="px-3 py-2 text-center text-[11px] font-medium tracking-wide" style={{ background: "#35077d", color: "#e9f2ed" }}>
        চট্টগ্রামের ব্যবসা, চট্টগ্রামের মানুষের জন্য — স্থানীয় কেনাকাটার নতুন ঠিকানা
      </div>

      <header className="sticky top-0 z-20 border-b bg-white/95 shadow-[0_5px_22px_rgba(18,59,50,0.045)] backdrop-blur" style={{ borderColor: "#eee7fb" }}>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3.5 md:gap-6 md:px-6">
          <a href="/" aria-label="ALLIFY হোম" className="flex shrink-0 items-center gap-2">
            <img src="/allify-logo.svg" alt="ALLIFY" className="h-10 w-10 rounded-lg object-contain md:h-12 md:w-12" />
            <span className="leading-none"><strong className="block text-[22px] font-black tracking-[.07em] text-[#4b08b8] md:text-[25px]">ALLIFY</strong><small className="mt-1 block text-[8px] font-semibold tracking-[.14em] text-[#766b8c]">ONE MARKETPLACE</small></span>
          </a>
          <form action="/search" className="order-3 flex w-full flex-1 rounded-2xl border p-1.5 shadow-sm md:order-none md:min-w-0" style={{ background: "#faf8ff", borderColor: "#eadffb" }}>
            <input name="q" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="পণ্য খুঁজুন" placeholder="পণ্য, দোকান বা ক্যাটাগরি খুঁজুন..." className="min-w-0 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-[#a49ab3]" />
            <button className="rounded-xl px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:brightness-110" style={{ background: "#4b08b8" }}>খুঁজুন</button>
          </form>
          <div className="ml-auto flex items-center gap-3 text-sm">
            <a href="/account" className="hidden sm:inline">অ্যাকাউন্ট</a>
            <a href="/cart" className="hidden sm:inline-flex rounded-lg px-3 py-2 font-semibold" style={{ background: "#f8f3ff", color: "#4b08b8" }}>🛒 কার্ট ({cartCount.toLocaleString("bn-BD")})</a>
          </div>
        </div>
        <nav className="mx-auto flex max-w-6xl gap-6 overflow-x-auto whitespace-nowrap px-4 pb-3.5 text-xs font-semibold md:px-6" style={{ color: "#625476" }}>
          <a href="/market">সব পণ্য</a>
          <a href="#local">স্থানীয় দোকান</a>
          <a href="#products">জনপ্রিয় পণ্য</a>
          <a href="/seller">বিক্রেতা হোন</a>
          <span>📍 চট্টগ্রাম জেলা</span>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-24 pt-5 md:px-6 md:pt-8">
        <section className="relative isolate grid min-h-[190px] overflow-hidden rounded-[24px] border border-white/10 px-5 py-5 text-white shadow-[0_16px_38px_rgba(18,59,50,0.16)] md:min-h-[340px] md:grid-cols-[1.05fr_.95fr] md:items-center md:rounded-[30px] md:px-12 md:py-10" style={{ background: "radial-gradient(circle at 82% 24%,rgba(217,243,106,.20),transparent 26%),radial-gradient(circle at 12% 100%,rgba(255,255,255,.08),transparent 36%),linear-gradient(125deg,#26005f 0%,#4b08b8 54%,#7418dc 100%)" }}>
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#f8c51c]/35 bg-white/[0.08] px-2.5 py-1 text-[9px] font-extrabold tracking-[.12em] shadow-sm" style={{ color: "#ffe477" }}><span className="h-1.5 w-1.5 rounded-full bg-[#f8c51c]" /> CHITTAGONG LOCAL MARKETPLACE</p>
            <h1 className="mt-2.5 max-w-xl text-[25px] font-black leading-[1.18] tracking-tight md:mt-5 md:text-[54px] md:leading-[1.15]">চট্টগ্রামের কেনাকাটা,<br className="hidden md:block" /> <span style={{ color: "#f8c51c" }}>এখন এক ঠিকানায়</span></h1>
            <p className="mt-2 max-w-xl text-[12px] leading-5 md:mt-4 md:text-base md:leading-8" style={{ color: "#eee5fb" }}>চট্টগ্রামের পরিচিত দোকান ও পছন্দের পণ্য—সব এক জায়গায়। সহজে পণ্য খুঁজুন, অর্ডার করুন এবং স্থানীয় ব্যবসার সঙ্গে যুক্ত থাকুন।</p>
            <div className="mt-3 flex flex-wrap items-center gap-2 md:mt-6 md:gap-3"><a href="/market" className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-extrabold md:gap-3 md:rounded-xl md:px-5 md:py-3.5 md:text-sm shadow-[0_10px_28px_rgba(217,243,106,.22)] transition hover:-translate-y-0.5" style={{ background: "#f8c51c", color: "#35105f" }}>কেনাকাটা শুরু করুন <span aria-hidden="true">↗</span></a><a href="/seller" className="inline-flex items-center rounded-lg border border-white/25 bg-white/[0.07] px-3 py-2.5 text-[10px] font-bold md:rounded-xl md:px-4 md:py-3.5 md:text-xs text-white transition hover:bg-white/15">বিক্রেতা হোন</a></div>
          </div>
          <div className="relative mt-5 flex min-h-[210px] w-full items-center justify-center md:mt-0 md:min-h-[300px]">
            <div className="relative grid h-44 w-44 shrink-0 place-items-center rounded-full border border-white/20 bg-white/[0.035] shadow-[0_0_70px_rgba(217,243,106,.10)] md:h-64 md:w-64" style={{ borderColor: "rgba(216,239,224,.28)" }}>
              <div className="absolute inset-4 rounded-full border border-dashed md:inset-5" style={{ borderColor: "rgba(216,239,224,.35)" }} />
              <div className="absolute inset-8 rounded-full border md:inset-10" style={{ borderColor: "rgba(216,239,224,.25)" }} />
              <div className="z-10 grid h-24 w-24 place-items-center rounded-[24px] border-4 border-white/20 text-5xl font-black shadow-2xl md:h-32 md:w-32 md:rounded-[28px]" style={{ background: "linear-gradient(145deg,#ffe477,#f8c51c)", color: "#4b08b8" }}>A</div>
              <span className="absolute right-0 top-5 rounded-xl border border-white/60 bg-white px-2.5 py-2 text-[10px] font-extrabold shadow-xl sm:px-3.5 sm:text-[11px] md:-right-5 md:top-8 md:px-3.5 md:py-2.5" style={{ color: "#4b08b8" }}>🏬 স্থানীয় দোকান</span>
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-xl border border-white/60 bg-white px-2.5 py-2 text-[10px] font-extrabold shadow-xl sm:px-3.5 sm:text-[11px] md:-bottom-2 md:-left-6 md:translate-x-0 md:px-3.5 md:py-2.5" style={{ color: "#4b08b8" }}>🛍️ সহজ অনলাইন অর্ডার</span>
              <span className="absolute left-0 top-1/2 -translate-y-1/2 rounded-xl bg-[#f8c51c] px-2.5 py-2 text-[10px] font-extrabold shadow-xl sm:px-3 sm:text-[11px] md:-left-5 md:px-3 md:py-2" style={{ color: "#4b08b8" }}>⌚ পছন্দের পণ্য</span>
            </div>
          </div>
        </section>

        <div id="products" className="mb-3 mt-6 flex items-end justify-between md:mb-4 md:mt-12">
          <div><h2 className="text-lg font-extrabold tracking-tight md:text-2xl">জনপ্রিয় পণ্য</h2><p className="mt-1 text-xs" style={{ color: "#766b8c" }}>ALLIFY-তে যা যা খুঁজে পেতে পারেন</p></div>
          <a href="/market" className="text-xs font-extrabold" style={{ color: "#5b16b9" }}>সব পণ্য →</a>
        </div>
        {prods.isLoading && <p className="py-6 text-center text-sm" style={{ color: "#766b8c" }}>পণ্য লোড হচ্ছে…</p>}
        {prods.error && <p className="rounded-xl bg-white p-5 text-sm text-red-600">পণ্য লোড করা যায়নি। অনুগ্রহ করে পরে আবার চেষ্টা করুন।</p>}
        <section className="grid grid-cols-3 gap-2 md:grid-cols-4 md:gap-4">
          {prods.data?.map((product) => (
            <article key={product.id} className="group overflow-hidden rounded-xl border bg-white shadow-[0_5px_18px_rgba(18,59,50,0.055)] md:rounded-[22px] transition duration-200 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(18,59,50,0.12)]" style={{ borderColor: "#eadffb" }}>
              <a href={"/product?slug=" + encodeURIComponent(product.slug)} className="block">
                <div className="grid aspect-square w-full place-items-center overflow-hidden bg-gradient-to-br from-[#fbf9ff] via-[#f6f0ff] to-[#eee5fb] p-1 md:p-3">
                  {product.product_images?.[0]?.url
                    ? <img src={product.product_images[0].url} alt={product.title_bn} loading="lazy" className="h-full w-full object-contain" onError={(e) => { e.currentTarget.style.display = "none"; }} />
                    : <span className="text-3xl md:text-5xl">🛍️</span>}
                </div>
              </a>
              <div className="p-2 md:p-3">
                <a href={"/product?slug=" + encodeURIComponent(product.slug)} className="block"><h3 className="line-clamp-2 min-h-8 text-[11px] font-bold leading-snug md:min-h-10 md:text-sm">{product.title_bn}</h3></a>
                <div className="mt-1.5 flex min-w-0 items-center justify-between gap-1 md:mt-2 md:gap-2">
                  <p className="shrink-0 text-xs font-black md:text-sm" style={{ color: "#4b08b8" }}>{bdt(product.price)}</p>
                  <a href={product.seller_stores?.slug ? "/store?slug=" + encodeURIComponent(product.seller_stores.slug) : "/market"} className="flex min-w-0 items-center justify-end gap-1 text-right text-[9px] hover:underline md:gap-1.5 md:text-[10px]" style={{ color: "#766b8c" }}>{product.seller_stores?.logo_url ? <img src={product.seller_stores.logo_url} alt="" loading="lazy" className="h-4 w-4 shrink-0 rounded-full border object-cover md:h-5 md:w-5" onError={(e) => { e.currentTarget.style.display = "none"; }} /> : <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full border text-[8px] font-bold md:h-5 md:w-5 md:text-[9px]" style={{ background: "#f8f3ff", color: "#4b08b8" }}>{(product.seller_stores?.name || "দ").slice(0,1)}</span>}<span className="min-w-0 truncate">{product.seller_stores?.name || "স্থানীয় দোকান"}</span></a>
                </div>
                {product.compare_price ? <s className="mt-0.5 block text-[9px] text-gray-400 md:text-[10px]">{bdt(product.compare_price)}</s> : null}
              </div>
              <div className="px-2 pb-2 md:px-3 md:pb-3">
                <button type="button" disabled={!canPurchaseProduct(product)} onClick={() => addToCart(product)} className="w-full rounded-lg border py-2 text-[10px] font-extrabold transition hover:bg-[#4b08b8] hover:text-white disabled:cursor-not-allowed disabled:opacity-50 md:rounded-xl md:py-2.5 md:text-xs" style={{ borderColor: "#d9c8f3", color: "#4b08b8" }}>{product.seller_stores?.is_demo ? "নমুনা পণ্য — অর্ডার বন্ধ" : "কার্টে যোগ করুন"}</button>
              </div>
            </article>
          ))}
          {!prods.isLoading && !prods.error && (prods.data?.length ?? 0) === 0 && <p className="col-span-full rounded-xl border bg-white p-7 text-center text-sm" style={{ borderColor: "#eee7fb", color: "#766b8c" }}>জনপ্রিয় পণ্য শিগগিরই এখানে দেখা যাবে।</p>}
        </section>

<section id="local" className="relative mt-8 flex items-center justify-between gap-3 overflow-hidden rounded-2xl border px-4 py-4 md:mt-10 md:rounded-[26px] md:px-8 md:py-6" style={{ background: "linear-gradient(110deg,#f7f0ff,#fff8dc)", borderColor: "#eadffb" }}>
          <div><strong className="text-xs md:text-base" style={{ color: "#4b08b8" }}>চট্টগ্রামের স্থানীয় ব্যবসাকে সমর্থন করুন</strong><span className="mt-1 block text-[10px] md:text-xs" style={{ color: "#827593" }}>স্থানীয় বিক্রেতাদের পণ্য আবিষ্কার করুন — এক প্ল্যাটফর্মে।</span></div>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-xl shadow-sm md:h-14 md:w-14 md:rounded-2xl md:text-3xl">📍</span>
        </section>

        <section id="seller" className="relative mt-12 flex flex-col items-start justify-between gap-5 overflow-hidden rounded-[28px] border border-white/10 px-6 py-8 text-white shadow-[0_20px_48px_rgba(18,59,50,0.18)] md:flex-row md:items-center md:px-9" style={{ background: "radial-gradient(circle at 92% 10%,rgba(217,243,106,.18),transparent 30%),linear-gradient(115deg,#26005f,#4b08b8)" }}>
          <div><h2 className="text-xl font-extrabold">আপনি কি চট্টগ্রামের ব্যবসায়ী?</h2><p className="mt-2 text-xs leading-6" style={{ color: "#eee5fb" }}>ALLIFY-তে আপনার দোকান যুক্ত করুন। প্রাথমিক পর্যায়ে বিক্রেতা নিবন্ধন সম্পূর্ণ ফ্রি।</p></div>
          <a href="/seller" className="shrink-0 rounded-xl px-5 py-3.5 text-xs font-extrabold shadow-lg transition hover:-translate-y-0.5" style={{ background: "#f8c51c", color: "#4b08b8" }}>বিক্রেতা হিসেবে যুক্ত হোন →</a>
        </section>
      </main>

      <footer className="px-5 py-9 text-white" style={{ background: "#1d0642" }}>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5">
          <div><b className="text-xl tracking-wider">ALLIFY</b><p className="mt-1 text-xs" style={{ color: "#d6c9eb" }}>Your Local Marketplace</p><p className="mt-2 text-xs" style={{ color: "#d6c9eb" }}>চট্টগ্রামের স্থানীয় ব্যবসার ডিজিটাল ঠিকানা।</p></div>
          <div className="flex flex-col items-start gap-2 text-xs sm:items-end">
            <span style={{ color: "#d6c9eb" }}>© ALLIFY · চট্টগ্রাম জেলা · ক্যাশ অন ডেলিভারি</span>
          </div>
        </div>
      </footer>

      <nav aria-label="মোবাইল নেভিগেশন" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(0,0,0,0.08)] backdrop-blur sm:hidden">
        <a href="/" aria-current="page" className="flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-bold" style={{ color: "#4b08b8" }}><span aria-hidden="true" className="text-lg leading-5">⌂</span><span>হোম</span></a>
        <a href="/category" className="flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px]" style={{ color: "#766b8c" }}><span aria-hidden="true" className="text-lg leading-5">▦</span><span>ক্যাটাগরি</span></a>
        <a href="/cart" className="flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px]" style={{ color: "#766b8c" }}><span aria-hidden="true" className="text-lg leading-5">🛒</span><span>কার্ট ({cartCount.toLocaleString("bn-BD")})</span></a>
        <a href="/account" className="flex min-h-14 flex-col items-center justify-center gap-0.5 text-[10px]" style={{ color: "#766b8c" }}><span aria-hidden="true" className="text-lg leading-5">♙</span><span>অ্যাকাউন্ট</span></a>

      </nav>
      {toast && <div role="status" className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-xl px-5 py-3 text-sm text-white shadow-xl" style={{ background: "#35077d" }}>{toast}</div>}
    </div>
  );
}
