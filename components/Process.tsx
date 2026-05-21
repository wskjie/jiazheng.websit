import { steps } from "@/lib/site-data";
import { Reveal } from "@/components/Reveal";
import { SiteImage } from "@/components/SiteImage";

export function Process() {
  return (
    <section className="bg-soft" id="process" aria-labelledby="process-title">
      <div className="section-inner grid grid-cols-[0.9fr_1.1fr] items-center gap-14 max-lg:grid-cols-1 max-lg:gap-8">
        <Reveal className="overflow-hidden rounded-lg shadow-service">
          <div className="relative aspect-[0.88/1] min-h-[520px] w-full max-lg:aspect-[16/10] max-lg:min-h-0">
            <SiteImage
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=82"
              alt="整洁明亮的家庭空间"
              sizes="(max-width: 980px) 100vw, 500px"
            />
          </div>
        </Reveal>
        <div>
          <Reveal className="section-head">
            <h2 id="process-title">四步完成预约，上门前心里有数</h2>
          </Reveal>
          <div className="grid gap-4">
            {steps.map((step) => (
              <Reveal
                as="article"
                key={step.number}
                className="grid grid-cols-[72px_1fr] gap-5 rounded-lg border border-line bg-white p-5 shadow-soft max-sm:grid-cols-1"
              >
                <div className="text-[28px] font-black leading-none text-coral">{step.number}</div>
                <div>
                  <h3 className="m-0 text-xl font-extrabold text-text">{step.title}</h3>
                  <p className="mt-2 text-[15px] leading-7 text-muted">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
