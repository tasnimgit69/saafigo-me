const features = [
  'Business construction solution',
  'Free on-site viewing',
  'Demo architecture project',
  '24/7 consultant services',
];

export const pricing = {
  heading: 'Flexible Pricing Options',
  subheading: "Explore our journey, values, and mission. Learn how we're shaping the future through innovation, collaboration, and a commitment to excellence.",
  plans: {
    monthly: [
      {
        name: 'Basic Plan',
        price: '$45',
        period: 'month',
        icon: 'pricing-icon-1.svg',
        features,
        highlight: false,
        cta: { label: 'Purchase Plan', href: '/contact-us' },
      },
      {
        name: 'Standard Plan',
        price: '$95',
        period: 'month',
        icon: 'pricing-icon-2.svg',
        features,
        highlight: true,
        cta: { label: 'Purchase Plan', href: '/contact-us' },
      },
      {
        name: 'Premium Plan',
        price: '$198',
        period: 'month',
        icon: 'pricing-icon-3.svg',
        features,
        highlight: false,
        cta: { label: 'Purchase Plan', href: '/contact-us' },
      },
    ],
    annually: [
      {
        name: 'Basic Plan',
        price: '$500',
        period: 'year',
        icon: 'pricing-icon-1.svg',
        features,
        highlight: false,
        cta: { label: 'Purchase Plan', href: '/contact-us' },
      },
      {
        name: 'Standard Plan',
        price: '$1100',
        period: 'year',
        icon: 'pricing-icon-2.svg',
        features,
        highlight: true,
        cta: { label: 'Purchase Plan', href: '/contact-us' },
      },
      {
        name: 'Premium Plan',
        price: '$2300',
        period: 'year',
        icon: 'pricing-icon-3.svg',
        features,
        highlight: false,
        cta: { label: 'Purchase Plan', href: '/contact-us' },
      },
    ],
  },
};
