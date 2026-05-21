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
    service: "厨房深度保洁",
    location: "滨江花园",
    date: "2026.04",
    body: "厨房油烟机外壳和灶台缝隙清得很细，阿姨到之前会先确认重点区域。结束后客服还打电话回访，发现一处水槽边角没擦到，第二天就安排补处理。"
  },
  {
    name: "周先生 · 双职工家庭",
    service: "每周固定保洁",
    location: "万科城",
    date: "2026.03",
    body: "我们夫妻都上班，最看重准时和稳定。现在固定周五下午来，阿姨会按上次记录继续做，报价也清楚，家里老人开门接待也放心。"
  },
  {
    name: "林女士 · 独居长辈",
    service: "老人日间陪护",
    location: "南湖社区",
    date: "2026.02",
    body: "陪护阿姨很耐心，会提醒我妈妈吃药、喝水和下楼走一圈。每天服务记录会同步到群里，饭量、情绪和血压都写得明白，我们在外地也踏实很多。"
  },
  {
    name: "许先生 · 新房入住",
    service: "新房开荒",
    location: "融创中心",
    date: "2026.01",
    body: "开荒保洁做得比预期细，玻璃胶痕、柜体浮灰和地面水泥点都处理了。师傅还提醒哪些地方刚装修不能用强清洁剂，入住前省了很多心。"
  },
  {
    name: "吴女士 · 二胎妈妈",
    service: "月嫂育儿",
    location: "星河湾",
    date: "2025.12",
    body: "月嫂不是只照顾宝宝，也会教家里人怎么拍嗝、洗澡和观察黄疸。晚上交接很清楚，宝宝作息慢慢稳定下来，我坐月子轻松了不少。"
  },
  {
    name: "郭先生 · 养宠家庭",
    service: "全屋除尘",
    location: "金地悦府",
    date: "2025.11",
    body: "家里有猫，沙发底和窗帘附近总是毛絮多。阿姨自带除尘工具，清洁前会问宠物用品哪些不能动，做完没有刺鼻味道，这点很加分。"
  },
  {
    name: "赵女士 · 父母同住",
    service: "家电清洗",
    location: "绿城桂语",
    date: "2025.10",
    body: "空调拆洗过程会拍照给我们看，滤网和出风口前后对比很明显。师傅把地面垫好，清洗完还试机确认，没有留下水渍。"
  },
  {
    name: "马先生 · 临时搬家",
    service: "搬家后整理",
    location: "保利天汇",
    date: "2025.09",
    body: "临时约的搬家后整理，客服先把时间和小时数说清楚，没有现场乱加价。衣柜、厨房和阳台按我们习惯分类，晚上回家终于能直接住。"
  },
  {
    name: "何女士 · 远程下单",
    service: "节前大扫除",
    location: "中海国际",
    date: "2025.09",
    body: "我人不在本地，钥匙托给物业。阿姨进门、重点清洁和完工都会拍照确认，客服也会汇总问题点，整个过程比想象中透明。"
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
