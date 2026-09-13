// EARNETIX MASTER PRICING CONFIG

export const QUICK_EARN_PRICING = [
  {
    id: "social-media-engagement",
    name: "Social Media Engagement",
    description: "Like + Share + Repost + Comment",
    minPrice: 0.53,
    maxPrice: 0.53,
    currency: "USD",
  },
  {
    id: "content-creation",
    name: "Basic Content Creation",
    minPrice: 2.0,
    maxPrice: 2.10,
    currency: "USD",
  },
  {
    id: "reel-creation",
    name: "Reels Creation",
    minPrice: 5.25,
    maxPrice: 5.25,
    currency: "USD",
  },
  {
    id: "blog-writing",
    name: "Blog Writing",
    minPrice: 1.58,
    maxPrice: 3.15,
    currency: "USD",
  },
];

export const SKILL_PRICING = [
  {
    id: "graphic-design",
    name: "Graphic Designing",
    minPrice: 5.25,
    maxPrice: 26.25,
    currency: "USD",
  },
  {
    id: "video-editing",
    name: "Video Editing",
    minPrice: 10.50,
    maxPrice: 52.50,
    currency: "USD",
  },
  {
    id: "ai-prompt-engineering",
    name: "AI Prompt Engineering",
    minPrice: 15.75,
    maxPrice: 52.50,
    currency: "USD",
  },
  {
    id: "coding-programming",
    name: "Coding / Programming",
    minPrice: 21.00,
    maxPrice: 73.50,
    currency: "USD",
  },
  {
    id: "web-development",
    name: "Web Development",
    minPrice: 21.00,
    maxPrice: 84.00,
    currency: "USD",
  },
  {
    id: "app-development",
    name: "App Development",
    minPrice: 31.50,
    maxPrice: 105.00,
    currency: "USD",
  },
  {
    id: "ui-ux-design",
    name: "UI / UX Design",
    minPrice: 10.50,
    maxPrice: 52.50,
    currency: "USD",
  },
  {
    id: "digital-marketing",
    name: "Digital Marketing",
    minPrice: 10.50,
    maxPrice: 73.50,
    currency: "USD",
  },
  {
    id: "social-media-management",
    name: "Social Media Management",
    minPrice: 10.50,
    maxPrice: 73.50,
    currency: "USD",
  },
  {
    id: "content-writing",
    name: "Content Writing",
    minPrice: 5.25,
    maxPrice: 31.50,
    currency: "USD",
  },
];

// Default price for skills not individually configured
export const DEFAULT_SKILL_PRICING = {
  minPrice: 5.25,
  maxPrice: 105.00,
  currency: "USD",
};

export const SUBSCRIPTION_PLANS = [
  {
    id: "Basic Starter",
    name: "Basic Starter",
    monthlyPrice: 15,
    yearlyPrice: 150,
    lemonSqueezyMonthlyVariantId: 2115703,
    lemonSqueezyYearlyVariantId: 2115650,
    currency: "USD",
    verifiedBadge: false,
  },
  {
    id: "advanced",
    name: "Advanced",
    monthlyPrice: 30,
    yearlyPrice: 300,
lemonSqueezyMonthlyVariantId: 2115701,
lemonSqueezyYearlyVariantId: 2115715,
    currency: "USD",
    verifiedBadge: true,
  },
  {
    id: "pro",
    name: "Pro",
    monthlyPrice: 50,
    yearlyPrice: 500,
lemonSqueezyMonthlyVariantId: 2115718,
lemonSqueezyYearlyVariantId: 2115745,
    currency: "USD",
    verifiedBadge: true,
  },
];

export const WITHDRAWAL_RULES = {
  minimumWithdrawal: 50,
  reserveBalance: 50,
  currency: "USD",
};