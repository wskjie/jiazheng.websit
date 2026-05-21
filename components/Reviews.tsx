import { Reveal } from "@/components/Reveal";
import { ReviewsCarousel } from "@/components/ReviewsCarousel";
import { SiteImage } from "@/components/SiteImage";

export function Reviews() {
  return (
    <section className="bg-white" aria-labelledby="reviews-title">
      <div className="section-inner grid grid-cols-[1.04fr_0.96fr] items-center gap-14 max-lg:grid-cols-1 max-lg:gap-8">
        <div>
          <Reveal className="section-head">
            <h2 id="reviews-title">真实家庭的使用反馈</h2>
          </Reveal>
          <Reveal>
            <ReviewsCarousel />
          </Reveal>
        </div>
        <Reveal className="overflow-hidden rounded-lg shadow-service">
          <div className="relative aspect-[0.92/1] min-h-[520px] w-full max-lg:aspect-[16/10] max-lg:min-h-0">
            <SiteImage
              src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=82"
              alt="干净温暖的客厅"
              sizes="(max-width: 980px) 100vw, 500px"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
