import DailyEssentials from "@/components/daily-essentials/daily-essentials";
import FilterSection from "@/components/filter-section/filter-section";
import Footer from "@/components/footer/footer";
import Header from "@/components/nav-bar/header";
import SmartPhone from "@/components/smart-phone/smart-phone";
import ProductSwiper from "@/components/swiper/product-swiper";
import TopCategories from "@/components/top-categories/top-categories";

export default function Home() {
  return (
    <main className="bg-mainBackground min-h-screen w-screen overflow-auto relative overflow-hidden">
      <Header />
      <section>
        <FilterSection />
        <ProductSwiper />
      </section>
      <section>
        <SmartPhone />
        <TopCategories />
        <DailyEssentials />
      </section>
      <Footer />
    </main>
  );
}
