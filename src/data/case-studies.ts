export interface CaseStudy {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  client: string;
  year: string;
  // Detail page fields (optional — only populated for case studies with full content)
  date?: string;
  budget?: string;
  detailImage?: string;
  projectOverview?: string[];
  galleryImages?: string[];
  stepByStep?: {
    intro: string;
    items: string[];
  };
  otherSpecialty?: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'leveraging-analytics-to-drive-growth-and-improve-experience',
    title: 'Leveraging Analytics to Drive Growth and Improve Experience',
    excerpt: 'How we helped a fintech startup increase MRR by 3x in 6 months through strategic sales optimization.',
    category: 'Fintech',
    image: 'case-study-1.webp',
    client: 'AscendIT Corporation',
    year: '2024',
    date: 'Sep 26, 2024',
    budget: '$220,000',
    detailImage: 'case-study-details-1.webp',
    projectOverview: [
      'A SaaS provider specializing in project management tools for small and medium-sized enterprises, faced significant challenges in reducing customer churn, expanding its user base, and boosting monthly recurring revenue. Despite a robust product offering, many users found the platform complex, leading to low retention rates after trial periods. The primary challenge was the platform\'s complexity which deterred users from fully adopting its features. Limited onboarding resources compounded the issue, leaving users unclear about how to maximize the software\'s potential.',
      'Furthermore, the company lacked actionable insights into user behavior, which hindered efforts to address pain points effectively. We initiated a comprehensive redesign of its platform with a focus on modularity and simplicity. The interface was restructured to allow users to customize their experience by selecting only the features they needed.',
    ],
    galleryImages: ['case-study-gallery-1.webp', 'case-study-gallery-2.webp'],
    stepByStep: {
      intro: 'A focus on user-centric design, proactive onboarding, and data-driven decision-making enabled Taskly to overcome its challenges and achieve sustainable growth. By prioritizing customer needs and continuously refining its offerings, the company set a strong foundation for long-term success.',
      items: [
        'Enhanced user satisfaction with frequent feedback indicating improved ease of use.',
        'Strengthened customer trust through timely support and engagement.',
        'User-centric design fosters better adoption and retention.',
        'Long-term incentives strengthen loyalty and recurring revenue streams.',
      ],
    },
    otherSpecialty: 'The main goal of a digital agency is to help their clients achieve their online objectives and reach their target audience effectively. They do this by creating and implementing strategies that leverage various digital channels to improve brand awareness, drive traffic, and generate leads or sales for their clients.',
  },
  {
    slug: 'the-power-of-loyalty-programs-to-improve-retention-in-saas',
    title: 'The Power of Loyalty Programs to Improve Retention in SaaS',
    excerpt: 'A complete CRM overhaul for a mid-market SaaS company that transformed their customer retention strategy.',
    category: 'Enterprise',
    image: 'case-study-2.webp',
    client: 'CloudBase Corp.',
    year: '2024',
    date: 'Sep 26, 2024',
    budget: '$220,000',
    detailImage: 'case-study-details-2.webp',
    projectOverview: [
      'A SaaS provider specializing in project management tools for small and medium-sized enterprises, faced significant challenges in reducing customer churn, expanding its user base, and boosting monthly recurring revenue. Despite a robust product offering, many users found the platform complex, leading to low retention rates after trial periods. The primary challenge was the platform\'s complexity which deterred users from fully adopting its features. Limited onboarding resources compounded the issue, leaving users unclear about how to maximize the software\'s potential.',
      'Furthermore, the company lacked actionable insights into user behavior, which hindered efforts to address pain points effectively. We initiated a comprehensive redesign of its platform with a focus on modularity and simplicity. The interface was restructured to allow users to customize their experience by selecting only the features they needed.',
    ],
    galleryImages: ['case-study-gallery-1.webp', 'case-study-gallery-2.webp'],
    stepByStep: {
      intro: 'A focus on user-centric design, proactive onboarding, and data-driven decision-making enabled Taskly to overcome its challenges and achieve sustainable growth. By prioritizing customer needs and continuously refining its offerings, the company set a strong foundation for long-term success.',
      items: [
        'Enhanced user satisfaction with frequent feedback indicating improved ease of use.',
        'Strengthened customer trust through timely support and engagement.',
        'User-centric design fosters better adoption and retention.',
        'Long-term incentives strengthen loyalty and recurring revenue streams.',
      ],
    },
    otherSpecialty: 'The main goal of a digital agency is to help their clients achieve their online objectives and reach their target audience effectively. They do this by creating and implementing strategies that leverage various digital channels to improve brand awareness, drive traffic, and generate leads or sales for their clients.',
  },
  {
    slug: 'unlocking-growth-insights-from-a-successful-saas-redesign',
    title: 'Unlocking Growth: Insights from a Successful SaaS Redesign',
    excerpt: 'Implementing PLG motions to reduce CAC by 60% while doubling the monthly active user base.',
    category: 'Growth',
    image: 'case-study-3.webp',
    client: 'DeployHQ',
    year: '2024',
    date: 'Sep 26, 2024',
    budget: '$220,000',
    detailImage: 'case-study-details-3.webp',
    projectOverview: [
      'A SaaS provider specializing in project management tools for small and medium-sized enterprises, faced significant challenges in reducing customer churn, expanding its user base, and boosting monthly recurring revenue. Despite a robust product offering, many users found the platform complex, leading to low retention rates after trial periods. The primary challenge was the platform\'s complexity which deterred users from fully adopting its features. Limited onboarding resources compounded the issue, leaving users unclear about how to maximize the software\'s potential.',
      'Furthermore, the company lacked actionable insights into user behavior, which hindered efforts to address pain points effectively. We initiated a comprehensive redesign of its platform with a focus on modularity and simplicity. The interface was restructured to allow users to customize their experience by selecting only the features they needed.',
    ],
    galleryImages: ['case-study-gallery-1.webp', 'case-study-gallery-2.webp'],
    stepByStep: {
      intro: 'A focus on user-centric design, proactive onboarding, and data-driven decision-making enabled Taskly to overcome its challenges and achieve sustainable growth. By prioritizing customer needs and continuously refining its offerings, the company set a strong foundation for long-term success.',
      items: [
        'Enhanced user satisfaction with frequent feedback indicating improved ease of use.',
        'Strengthened customer trust through timely support and engagement.',
        'User-centric design fosters better adoption and retention.',
        'Long-term incentives strengthen loyalty and recurring revenue streams.',
      ],
    },
    otherSpecialty: 'The main goal of a digital agency is to help their clients achieve their online objectives and reach their target audience effectively. They do this by creating and implementing strategies that leverage various digital channels to improve brand awareness, drive traffic, and generate leads or sales for their clients.',
  },
  {
    slug: 'simplifying-platforms-for-customer-retention-and-growth-goals',
    title: 'Simplifying Platforms for Customer Retention and Growth Goals',
    excerpt: 'How a distributed team achieved 150% of quota through new coaching frameworks and tooling.',
    category: 'Sales',
    image: 'case-study-4.webp',
    client: 'NomadWork',
    year: '2023',
    date: 'Sep 26, 2024',
    budget: '$220,000',
    detailImage: 'case-study-details-4.webp',
    projectOverview: [
      'A SaaS provider specializing in project management tools for small and medium-sized enterprises, faced significant challenges in reducing customer churn, expanding its user base, and boosting monthly recurring revenue. Despite a robust product offering, many users found the platform complex, leading to low retention rates after trial periods. The primary challenge was the platform\'s complexity which deterred users from fully adopting its features. Limited onboarding resources compounded the issue, leaving users unclear about how to maximize the software\'s potential.',
      'Furthermore, the company lacked actionable insights into user behavior, which hindered efforts to address pain points effectively. We initiated a comprehensive redesign of its platform with a focus on modularity and simplicity. The interface was restructured to allow users to customize their experience by selecting only the features they needed.',
    ],
    galleryImages: ['case-study-gallery-1.webp', 'case-study-gallery-2.webp'],
    stepByStep: {
      intro: 'A focus on user-centric design, proactive onboarding, and data-driven decision-making enabled Taskly to overcome its challenges and achieve sustainable growth. By prioritizing customer needs and continuously refining its offerings, the company set a strong foundation for long-term success.',
      items: [
        'Enhanced user satisfaction with frequent feedback indicating improved ease of use.',
        'Strengthened customer trust through timely support and engagement.',
        'User-centric design fosters better adoption and retention.',
        'Long-term incentives strengthen loyalty and recurring revenue streams.',
      ],
    },
    otherSpecialty: 'The main goal of a digital agency is to help their clients achieve their online objectives and reach their target audience effectively. They do this by creating and implementing strategies that leverage various digital channels to improve brand awareness, drive traffic, and generate leads or sales for their clients.',
  },
  {
    slug: 'from-idea-to-market-leader-a-startups-journey-to-success',
    title: "From Idea to Market Leader: A Startup's Journey to Success",
    excerpt: 'Redesigning the onboarding flow to cut time-to-value from 14 days to 3 days for new users.',
    category: 'Product',
    image: 'case-study-5.webp',
    client: 'Launchpad SaaS',
    year: '2023',
    date: 'Sep 26, 2024',
    budget: '$220,000',
    detailImage: 'case-study-details-5.webp',
    projectOverview: [
      'A SaaS provider specializing in project management tools for small and medium-sized enterprises, faced significant challenges in reducing customer churn, expanding its user base, and boosting monthly recurring revenue. Despite a robust product offering, many users found the platform complex, leading to low retention rates after trial periods. The primary challenge was the platform\'s complexity which deterred users from fully adopting its features. Limited onboarding resources compounded the issue, leaving users unclear about how to maximize the software\'s potential.',
      'Furthermore, the company lacked actionable insights into user behavior, which hindered efforts to address pain points effectively. We initiated a comprehensive redesign of its platform with a focus on modularity and simplicity. The interface was restructured to allow users to customize their experience by selecting only the features they needed.',
    ],
    galleryImages: ['case-study-gallery-1.webp', 'case-study-gallery-2.webp'],
    stepByStep: {
      intro: 'A focus on user-centric design, proactive onboarding, and data-driven decision-making enabled Taskly to overcome its challenges and achieve sustainable growth. By prioritizing customer needs and continuously refining its offerings, the company set a strong foundation for long-term success.',
      items: [
        'Enhanced user satisfaction with frequent feedback indicating improved ease of use.',
        'Strengthened customer trust through timely support and engagement.',
        'User-centric design fosters better adoption and retention.',
        'Long-term incentives strengthen loyalty and recurring revenue streams.',
      ],
    },
    otherSpecialty: 'The main goal of a digital agency is to help their clients achieve their online objectives and reach their target audience effectively. They do this by creating and implementing strategies that leverage various digital channels to improve brand awareness, drive traffic, and generate leads or sales for their clients.',
  },
  {
    slug: 'data-driven-strategies-to-enhance-retention-and-drive-revenue',
    title: 'Data-Driven Strategies to Enhance Retention and Drive Revenue',
    excerpt: 'Creating a repeatable expansion motion that grew NRR from 95% to 128% in one fiscal year.',
    category: 'Revenue',
    image: 'case-study-6.webp',
    client: 'Gridline Analytics',
    year: '2023',
    date: 'Sep 26, 2024',
    budget: '$220,000',
    detailImage: 'case-study-details-6.webp',
    projectOverview: [
      'A SaaS provider specializing in project management tools for small and medium-sized enterprises, faced significant challenges in reducing customer churn, expanding its user base, and boosting monthly recurring revenue. Despite a robust product offering, many users found the platform complex, leading to low retention rates after trial periods. The primary challenge was the platform\'s complexity which deterred users from fully adopting its features. Limited onboarding resources compounded the issue, leaving users unclear about how to maximize the software\'s potential.',
      'Furthermore, the company lacked actionable insights into user behavior, which hindered efforts to address pain points effectively. We initiated a comprehensive redesign of its platform with a focus on modularity and simplicity. The interface was restructured to allow users to customize their experience by selecting only the features they needed.',
    ],
    galleryImages: ['case-study-gallery-1.webp', 'case-study-gallery-2.webp'],
    stepByStep: {
      intro: 'A focus on user-centric design, proactive onboarding, and data-driven decision-making enabled Taskly to overcome its challenges and achieve sustainable growth. By prioritizing customer needs and continuously refining its offerings, the company set a strong foundation for long-term success.',
      items: [
        'Enhanced user satisfaction with frequent feedback indicating improved ease of use.',
        'Strengthened customer trust through timely support and engagement.',
        'User-centric design fosters better adoption and retention.',
        'Long-term incentives strengthen loyalty and recurring revenue streams.',
      ],
    },
    otherSpecialty: 'The main goal of a digital agency is to help their clients achieve their online objectives and reach their target audience effectively. They do this by creating and implementing strategies that leverage various digital channels to improve brand awareness, drive traffic, and generate leads or sales for their clients.',
  },
  {
    slug: 'customer-centric-focus-for-achieving-sustainable-saas-growth',
    title: 'Customer-Centric Focus for Achieving Sustainable SaaS Growth',
    excerpt: 'Integrating AI scoring models to prioritize the sales pipeline and increase close rates by 35%.',
    category: 'Technology',
    image: 'case-study-7.webp',
    client: 'Prospect AI',
    year: '2023',
    date: 'Sep 26, 2024',
    budget: '$220,000',
    detailImage: 'case-study-details-7.webp',
    projectOverview: [
      'A SaaS provider specializing in project management tools for small and medium-sized enterprises, faced significant challenges in reducing customer churn, expanding its user base, and boosting monthly recurring revenue. Despite a robust product offering, many users found the platform complex, leading to low retention rates after trial periods. The primary challenge was the platform\'s complexity which deterred users from fully adopting its features. Limited onboarding resources compounded the issue, leaving users unclear about how to maximize the software\'s potential.',
      'Furthermore, the company lacked actionable insights into user behavior, which hindered efforts to address pain points effectively. We initiated a comprehensive redesign of its platform with a focus on modularity and simplicity. The interface was restructured to allow users to customize their experience by selecting only the features they needed.',
    ],
    galleryImages: ['case-study-gallery-1.webp', 'case-study-gallery-2.webp'],
    stepByStep: {
      intro: 'A focus on user-centric design, proactive onboarding, and data-driven decision-making enabled Taskly to overcome its challenges and achieve sustainable growth. By prioritizing customer needs and continuously refining its offerings, the company set a strong foundation for long-term success.',
      items: [
        'Enhanced user satisfaction with frequent feedback indicating improved ease of use.',
        'Strengthened customer trust through timely support and engagement.',
        'User-centric design fosters better adoption and retention.',
        'Long-term incentives strengthen loyalty and recurring revenue streams.',
      ],
    },
    otherSpecialty: 'The main goal of a digital agency is to help their clients achieve their online objectives and reach their target audience effectively. They do this by creating and implementing strategies that leverage various digital channels to improve brand awareness, drive traffic, and generate leads or sales for their clients.',
  },
  {
    slug: 'scaling-platforms-with-a-strategic-approach-to-retention-goals',
    title: 'Scaling Platforms with a Strategic Approach to Retention Goals',
    excerpt: 'Building a proactive CS function from scratch that drove a 92% gross retention rate.',
    category: 'Customer Success',
    image: 'case-study-8.webp',
    client: 'PeopleFirst HR',
    year: '2023',
    date: 'Sep 26, 2024',
    budget: '$220,000',
    detailImage: 'case-study-details-8.webp',
    projectOverview: [
      'A SaaS provider specializing in project management tools for small and medium-sized enterprises, faced significant challenges in reducing customer churn, expanding its user base, and boosting monthly recurring revenue. Despite a robust product offering, many users found the platform complex, leading to low retention rates after trial periods. The primary challenge was the platform\'s complexity which deterred users from fully adopting its features. Limited onboarding resources compounded the issue, leaving users unclear about how to maximize the software\'s potential.',
      'Furthermore, the company lacked actionable insights into user behavior, which hindered efforts to address pain points effectively. We initiated a comprehensive redesign of its platform with a focus on modularity and simplicity. The interface was restructured to allow users to customize their experience by selecting only the features they needed.',
    ],
    galleryImages: ['case-study-gallery-1.webp', 'case-study-gallery-2.webp'],
    stepByStep: {
      intro: 'A focus on user-centric design, proactive onboarding, and data-driven decision-making enabled Taskly to overcome its challenges and achieve sustainable growth. By prioritizing customer needs and continuously refining its offerings, the company set a strong foundation for long-term success.',
      items: [
        'Enhanced user satisfaction with frequent feedback indicating improved ease of use.',
        'Strengthened customer trust through timely support and engagement.',
        'User-centric design fosters better adoption and retention.',
        'Long-term incentives strengthen loyalty and recurring revenue streams.',
      ],
    },
    otherSpecialty: 'The main goal of a digital agency is to help their clients achieve their online objectives and reach their target audience effectively. They do this by creating and implementing strategies that leverage various digital channels to improve brand awareness, drive traffic, and generate leads or sales for their clients.',
  },
];
