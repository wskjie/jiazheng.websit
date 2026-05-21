export type ImageSource = {
  src: string;
  alt: string;
};

export const navItems = [
  { href: "#services", label: "服务项目" },
  { href: "#process", label: "预约流程" },
  { href: "#guarantee", label: "保障承诺" },
  { href: "#pricing", label: "价格套餐" },
  { href: "#contact", label: "联系我们" }
] as const;

export const proofItems = [
  { value: "12年", label: "家庭服务经验" },
  { value: "98%", label: "客户好评率" },
  { value: "2小时", label: "最快响应上门" }
] as const;

export const services = [
  {
    title: "家庭保洁",
    description: "日常清洁、开荒保洁、厨房油污、卫生间精细清洁。",
    image: {
      src: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=800&q=80",
      alt: "家庭深度保洁"
    }
  },
  {
    title: "家电清洗",
    description: "油烟机、空调、冰箱、洗衣机拆洗消毒，工具独立包装。",
    image: {
      src: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80",
      alt: "厨房家电清洗"
    }
  },
  {
    title: "月嫂育儿",
    description: "新生儿护理、产后照护、辅食安排，经验背景可核验。",
    image: {
      src: "https://images.unsplash.com/photo-1542385151-efd9000785a0?auto=format&fit=crop&w=800&q=80",
      alt: "育儿嫂陪伴孩子"
    }
  },
  {
    title: "老人陪护",
    description: "日间陪伴、助餐助洁、康复提醒，为长辈提供稳定照看。",
    image: {
      src: "/assets/elder-care.png",
      alt: "老人居家陪护"
    }
  }
] as const;

export const steps = [
  {
    number: "01",
    title: "提交需求",
    description: "选择服务类型、房屋面积、期望时间和特殊说明。"
  },
  {
    number: "02",
    title: "专员确认",
    description: "客服核对服务范围与报价，避免到场后临时加价。"
  },
  {
    number: "03",
    title: "阿姨上门",
    description: "服务人员带齐工具，按标准流程施工并同步进度。"
  },
  {
    number: "04",
    title: "验收回访",
    description: "当场验收，不满意可申请返工，服务后还有回访记录。"
  }
] as const;

export const guarantees = [
  {
    icon: "shield",
    title: "身份与技能核验",
    description: "上岗前完成身份、健康、背景和技能评估，服务档案可追踪。"
  },
  {
    icon: "tools",
    title: "工具分区消毒",
    description: "厨房、卫生间、客厅工具分色使用，减少交叉污染。"
  },
  {
    icon: "message",
    title: "售后无忧响应",
    description: "服务完成后48小时内可反馈问题，专员协助复核和安排返工。"
  }
] as const;

export const reviews = [
  {
    name: "陈女士 · 三口之家",
    body: "厨房重油污清得很细，阿姨会先确认重点区域，结束后客服还打电话回访。"
  },
  {
    name: "周先生 · 双职工家庭",
    body: "每周固定保洁很省心，时间稳定，报价也清楚，家里老人也能放心开门。"
  },
  {
    name: "林女士 · 独居长辈",
    body: "老人陪护阿姨很耐心，会提醒吃药和散步，服务记录也会及时同步给家属。"
  },
  {
    name: "许先生 · 新房入住",
    body: "开荒保洁做得比预期细，玻璃、柜体和地面都处理得很干净，入住轻松很多。"
  }
] as const;

export const plans = [
  {
    title: "单次保洁",
    description: "适合临时清洁、搬家前后、节前整理。",
    price: "¥168",
    suffix: "起",
    items: ["2小时标准清洁", "厨房与卫生间重点处理", "服务完成现场验收"],
    cta: "预约咨询",
    featured: false
  },
  {
    title: "月度无忧",
    description: "适合固定家庭维护，每周上门一次。",
    price: "¥599",
    suffix: "/月起",
    items: ["每月4次标准保洁", "固定服务人员优先安排", "专属客服跟进体验"],
    cta: "立即预约",
    featured: true
  },
  {
    title: "专项护理",
    description: "适合家电清洗、老人陪护、月嫂育儿。",
    price: "面议",
    items: ["按家庭情况匹配人员", "服务方案与报价先确认", "长期服务可试用更换"],
    cta: "获取方案",
    featured: false
  }
] as const;

export const serviceOptions = ["家庭保洁", "家电清洗", "月嫂育儿", "老人陪护"] as const;
