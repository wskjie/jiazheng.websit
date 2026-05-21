"use client";

import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import { serviceOptions } from "@/lib/site-data";
import { cn } from "@/lib/utils";

function getTomorrowDate() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const year = tomorrow.getFullYear();
  const month = String(tomorrow.getMonth() + 1).padStart(2, "0");
  const day = String(tomorrow.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function ContactForm() {
  const defaultDate = useMemo(() => getTomorrowDate(), []);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <form className="rounded-lg bg-white p-7 shadow-service" onSubmit={handleSubmit}>
      <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
        <Field label="姓名">
          <input type="text" name="name" placeholder="请输入称呼" />
        </Field>
        <Field label="手机号">
          <input type="tel" name="phone" placeholder="用于确认预约" />
        </Field>
        <Field label="服务类型">
          <select name="service" defaultValue={serviceOptions[0]}>
            {serviceOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </Field>
        <Field label="预约时间">
          <input type="date" name="date" defaultValue={defaultDate} />
        </Field>
        <Field label="服务地址" full>
          <input type="text" name="address" placeholder="请输入小区或街道" />
        </Field>
        <Field label="需求说明" full>
          <textarea name="message" placeholder="例如：两室一厅，重点清洁厨房和卫生间" />
        </Field>
      </div>
      <button
        className={cn("btn btn-primary mt-4 w-full", submitted && "bg-teal hover:bg-teal")}
        type="submit"
        disabled={submitted}
      >
        {submitted ? "已提交，顾问将联系您" : "提交预约"}
      </button>
      <p className="mt-3 text-sm leading-6 text-muted">提交后不会立即产生费用，顾问确认方案后再安排上门。</p>
    </form>
  );
}

function Field({
  label,
  children,
  full = false
}: {
  label: string;
  children: ReactNode;
  full?: boolean;
}) {
  return (
    <label className={cn("grid gap-2 text-[15px] font-bold text-text", full && "col-span-2 max-sm:col-span-1")}>
      {label}
      <span className="[&>input]:min-h-[46px] [&>input]:w-full [&>input]:rounded-lg [&>input]:border [&>input]:border-line [&>input]:bg-soft [&>input]:px-4 [&>input]:font-sans [&>input]:text-[15px] [&>input]:font-normal [&>input]:text-text [&>input]:outline-none [&>input]:transition [&>input:focus]:border-teal [&>input:focus]:bg-white [&>select]:min-h-[46px] [&>select]:w-full [&>select]:rounded-lg [&>select]:border [&>select]:border-line [&>select]:bg-soft [&>select]:px-4 [&>select]:font-sans [&>select]:text-[15px] [&>select]:font-normal [&>select]:text-text [&>select]:outline-none [&>select]:transition [&>select:focus]:border-teal [&>select:focus]:bg-white [&>textarea]:min-h-[112px] [&>textarea]:w-full [&>textarea]:resize-y [&>textarea]:rounded-lg [&>textarea]:border [&>textarea]:border-line [&>textarea]:bg-soft [&>textarea]:px-4 [&>textarea]:py-3 [&>textarea]:font-sans [&>textarea]:text-[15px] [&>textarea]:font-normal [&>textarea]:text-text [&>textarea]:outline-none [&>textarea]:transition [&>textarea:focus]:border-teal [&>textarea:focus]:bg-white">
        {children}
      </span>
    </label>
  );
}
