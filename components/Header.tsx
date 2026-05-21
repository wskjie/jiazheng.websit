import Link from "next/link";
import { navItems } from "@/lib/site-data";
import { ButtonLink } from "@/components/ButtonLink";
import { BrandIcon } from "@/components/Icons";

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line/90 bg-white/90 backdrop-blur-[14px]">
      <nav
        aria-label="主导航"
        className="mx-auto flex min-h-[74px] max-w-site items-center justify-between gap-7 px-6 max-lg:gap-5 max-sm:min-h-[68px] max-sm:px-5"
      >
        <Link
          className="flex items-center gap-3 whitespace-nowrap text-[21px] font-extrabold tracking-normal max-sm:text-[19px]"
          href="#top"
          aria-label="悦净到家首页"
        >
          <span className="grid h-[38px] w-[38px] place-items-center rounded-lg bg-gradient-to-br from-teal to-teal-light text-white shadow-[0_10px_24px_rgba(10,143,122,0.22)]">
            <BrandIcon className="h-[22px] w-[22px]" />
          </span>
          悦净到家
        </Link>
        <div className="flex items-center gap-7 whitespace-nowrap text-[15px] text-[#36534d] max-lg:hidden">
          {navItems.map((item) => (
            <Link key={item.href} className="transition hover:text-teal" href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <ButtonLink href="#contact" variant="nav">
          立即预约
        </ButtonLink>
      </nav>
    </header>
  );
}
