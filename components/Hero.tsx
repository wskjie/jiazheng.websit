import { proofItems } from "@/lib/site-data";
import { ButtonLink } from "@/components/ButtonLink";
import { ArrowRightIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { SiteImage } from "@/components/SiteImage";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-[linear-gradient(90deg,#fff_0%,#fff_52%,#f4fbf8_52%,#f4fbf8_100%)] after:pointer-events-none after:absolute after:bottom-[-1px] after:right-0 after:h-[92px] after:w-full after:bg-[linear-gradient(180deg,rgba(255,255,255,0),#fff)] max-lg:bg-white"
    >
      <div className="relative z-[1] mx-auto grid min-h-[calc(100vh-74px)] max-w-site grid-cols-[minmax(0,0.94fr)_minmax(420px,1.06fr)] items-center gap-[58px] px-6 pb-[58px] pt-[74px] max-lg:min-h-0 max-lg:grid-cols-1 max-lg:gap-9 max-lg:pb-16 max-lg:pt-16 max-sm:px-5 max-sm:pb-14 max-sm:pt-12">
        <Reveal className="max-w-[590px]">
          <h1
            id="hero-title"
            className="m-0 max-w-[570px] text-[clamp(40px,5vw,68px)] font-black leading-[1.06] tracking-normal text-text max-sm:text-[40px]"
          >
            把安心的家政服务送到家
          </h1>
          <p className="mt-6 max-w-[530px] text-[19px] leading-[1.8] text-muted max-sm:text-[17px]">
            严选阿姨、透明报价、准时上门。从日常保洁到老人陪护，悦净到家用标准化服务照顾每一个家的细节。
          </p>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <ButtonLink href="#contact">
              立即预约
              <ArrowRightIcon className="h-[18px] w-[18px]" />
            </ButtonLink>
            <ButtonLink href="#pricing" variant="secondary">
              查看套餐
            </ButtonLink>
          </div>
          <div
            className="mt-11 grid max-w-[520px] grid-cols-3 gap-px overflow-hidden rounded-lg border border-line bg-line shadow-soft max-sm:grid-cols-1"
            aria-label="服务数据"
          >
            {proofItems.map((item) => (
              <div key={item.label} className="bg-white px-5 py-5">
                <strong className="block text-[30px] leading-none text-teal">{item.value}</strong>
                <span className="mt-2 block text-sm text-muted">{item.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal className="relative min-h-[520px] max-lg:min-h-[460px] max-sm:min-h-[390px]">
          <div className="absolute inset-x-0 top-[18px] overflow-hidden rounded-lg shadow-service max-sm:top-0">
            <div className="relative aspect-[1.04/1] w-full">
              <SiteImage
                src="/assets/hero-housekeeping-cn.png"
                alt="中国家政服务人员在明亮客厅中整理清洁"
                priority
                sizes="(max-width: 980px) 100vw, 560px"
              />
            </div>
          </div>
          <div className="absolute left-[-18px] top-[60px] rounded-lg bg-white px-5 py-4 shadow-service max-sm:left-0 max-sm:top-5">
            <strong className="block text-2xl text-teal">6,800+</strong>
            <span className="block max-w-[170px] text-sm leading-6 text-muted">家庭正在使用悦净到家服务</span>
          </div>
          <div className="absolute bottom-[36px] right-[-10px] max-w-[260px] rounded-lg bg-teal p-5 text-white shadow-[0_20px_44px_rgba(10,143,122,0.22)] max-sm:bottom-5 max-sm:right-0">
            <strong className="block text-[18px]">全程可追踪</strong>
            <span className="mt-1 block text-sm leading-6 text-white/85">
              预约、派单、服务确认、售后回访，每一步都有专人跟进。
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
