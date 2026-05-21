import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";

export function Contact() {
  return (
    <section
      className="bg-[linear-gradient(135deg,#0a8f7a,#087061)] text-white"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="mx-auto grid max-w-site grid-cols-[0.88fr_1.12fr] items-start gap-12 px-6 py-24 max-lg:grid-cols-1 max-sm:px-5 max-sm:py-16">
        <Reveal>
          <h2 id="contact-title" className="m-0 text-[clamp(32px,4vw,48px)] font-black leading-[1.12]">
            告诉我们你的家庭服务需求
          </h2>
          <p className="mt-5 max-w-[520px] text-lg leading-8 text-white/82">
            留下联系方式后，服务顾问会在工作时间尽快联系你，确认服务范围、可预约时间和详细报价。
          </p>
          <div className="mt-8 grid gap-3 text-[15px]">
            <span>客服电话：400-880-6618</span>
            <span>服务时间：08:00 - 21:00</span>
            <span>覆盖城市：上海、杭州、苏州、南京</span>
          </div>
        </Reveal>
        <Reveal>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
