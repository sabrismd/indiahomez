import Hero from "@/components/home/Hero";
import TrustMarquee from "@/components/home/TrustMarquee";
import Categories from "@/components/home/Categories";
import Featured from "@/components/home/Featured";
import WhySplit from "@/components/home/WhySplit";
import StatsBand from "@/components/home/StatsBand";
import Process from "@/components/home/Process";
import Testimonials from "@/components/home/Testimonials";
import CtaBand from "@/components/home/CtaBand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustMarquee />
      <Categories />
      <Featured />
      <WhySplit />
      <StatsBand />
      <Process />
      <Testimonials />
      <CtaBand />
    </>
  );
}
