import { services } from "@/lib/site-data";
import { Reveal } from "@/components/Reveal";
import { SiteImage } from "@/components/SiteImage";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title">
      <div className="section-inner">
        <Reveal className="section-head">
          <h2 id="services-title">覆盖家庭日常与专项护理的家政服务</h2>
          <p>按场景匹配服务人员，服务前明确项目、时长、工具和验收标准。</p>
        </Reveal>
        <div className="grid grid-cols-4 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {services.map((service) => (
            <Reveal
              as="article"
              key={service.title}
              className="overflow-hidden rounded-lg border border-line bg-white shadow-soft transition duration-200 hover:-translate-y-1 hover:shadow-service"
            >
              <div className="relative h-[210px] overflow-hidden bg-soft">
                <SiteImage {...service.image} sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 25vw" />
              </div>
              <div className="p-6">
                <h3 className="m-0 text-[22px] font-extrabold text-text">{service.title}</h3>
                <p className="mt-3 text-[15px] leading-7 text-muted">{service.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
