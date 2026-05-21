import { plans } from "@/lib/site-data";
import { ButtonLink } from "@/components/ButtonLink";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title">
      <div className="section-inner">
        <Reveal className="section-head">
          <h2 id="pricing-title">价格套餐清晰透明</h2>
          <p>按需选择单次、周期或专项服务，复杂情况可先上门评估。</p>
        </Reveal>
        <div className="grid grid-cols-3 gap-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {plans.map((plan) => {
            const suffix = "suffix" in plan ? plan.suffix : "";

            return (
              <Reveal
                as="article"
                className={cn(
                  "rounded-lg border bg-white p-7 shadow-soft",
                  plan.featured ? "border-teal shadow-service" : "border-line"
                )}
                key={plan.title}
              >
                <h3 className="m-0 text-[24px] font-extrabold text-text">{plan.title}</h3>
                <p className="mt-3 min-h-[54px] text-[15px] leading-7 text-muted">{plan.description}</p>
                <div className="my-6 text-[38px] font-black leading-none text-teal">
                  {plan.price} {suffix ? <small className="text-base font-bold text-muted">{suffix}</small> : null}
                </div>
                <ul className="mb-7 grid gap-3 pl-0 text-[15px] text-[#36534d]">
                  {plan.items.map((item) => (
                    <li className="flex gap-3" key={item}>
                      <span className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-coral" />
                      {item}
                    </li>
                  ))}
                </ul>
                <ButtonLink href="#contact" variant={plan.featured ? "primary" : "secondary"} className="w-full">
                  {plan.cta}
                </ButtonLink>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
