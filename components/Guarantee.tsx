import { guarantees } from "@/lib/site-data";
import { MessageIcon, ShieldIcon, ToolsIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";

const iconMap = {
  shield: ShieldIcon,
  tools: ToolsIcon,
  message: MessageIcon
};

export function Guarantee() {
  return (
    <section id="guarantee" aria-labelledby="guarantee-title">
      <div className="section-inner">
        <Reveal className="section-head">
          <h2 id="guarantee-title">把信任做进每一次上门</h2>
          <p>人员筛选、工具卫生、售后保障都有明确制度，不靠口头承诺。</p>
        </Reveal>
        <div className="grid grid-cols-3 gap-5 rounded-lg bg-teal p-2 shadow-service max-lg:grid-cols-1">
          {guarantees.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <Reveal as="article" key={item.title} className="rounded-lg bg-white p-7">
                <div className="grid h-12 w-12 place-items-center rounded-lg bg-mint text-teal">
                  <Icon className="h-[25px] w-[25px]" />
                </div>
                <h3 className="mt-6 text-[22px] font-extrabold text-text">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-7 text-muted">{item.description}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
