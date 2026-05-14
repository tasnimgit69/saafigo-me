export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  detailImage?: string;
  author: {
    name: string;
    slug: string;
    avatar: string;
  };
  category: string;
  content?: string;
}

export function authorSlug(name: string): string {
  return name.toLowerCase().replace(/\s+/g, '-');
}

import { getImageSrc } from '../utils/imageMap';

export const blogPosts: BlogPost[] = [
  {
    slug: '12-powerful-integrations-addons-to-grow-your-business',
    title: '12 Powerful Integrations & Add-ons to Grow Your Business',
    excerpt: 'Discover the top integrations that will supercharge your SaaS workflow and drive measurable business growth.',
    date: 'Dec 15, 2024',
    readTime: '5 min read',
    image: 'blog-1.webp',
    detailImage: 'blog-details-1.webp',
    author: { name: 'Zoe Turner', slug: 'zoe-turner', avatar: 'team-image-1.webp' },
    category: 'Product',
    content: `
  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Unlocking the Potential of Varied Consulting Approaches</h3>
  <p>
    "Unlocking the Potential of Varied Consulting Approaches" delves into the transformative power of diverse methods in consultancy. This insightful piece explores how blending approaches can lead to innovative solutions, enhanced problem-solving, and ultimately, greater success in navigating complex challenges across industries. From traditional to cutting-edge methodologies, the article showcases the versatility of adopting a multi-faceted consulting strategy to unlock new opportunities and drive meaningful results.
  </p>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Innovative Strategies for Maximum Impact</h3>
  <p>
    In today's fast-paced digital world, staying ahead of the curve is essential. We pride ourselves on our innovative thinking and forward-looking approach. Our team is constantly exploring new trends to that your marketing efforts remain cutting-edge and impactful. From harnessing the power of AI and machine learning to leveraging the latest social media algorithms, we're always one step ahead.
  </p>

  <ul class="flex flex-col gap-16 my-24 p-0 list-none">
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Exploring new trends and emerging platforms
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Implementing data-driven decision-making processes
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Crafting dynamic and interactive content experiences
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Personalizing marketing efforts to target specific audience
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Leveraging the latest advancements in social media algorithms
    </li>
  </ul>

  <div class="w-full overflow-hidden my-64">
    <blockquote class="relative m-0 pt-[115px] pb-[40px] px-[20px] lg:px-[60px] border-none bg-[#ebeee9] rounded-[8px] text-center z-0">
      <img 
        src="${getImageSrc('quote-icon.svg')}" 
        alt="quote icon" 
        class="absolute top-[45px] left-1/2 -translate-x-1/2 w-[48px] h-auto"
      />
      <p class="text-[20px] lg:text-[26px] text-ink-heading font-normal not-italic leading-[1.6] m-0 relative z-10">
        “Embrace each moment with courage and determination, for it is through challenges that we grow. Remember, success is not measured by the absence of obstacles, but by the strength to overcome them.”
      </p>
    </blockquote>
  </div>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Harnessing the Power of Diversity</h3>
  <p>
    Diversity is at the core of our consulting philosophy. We recognize that effective marketing requires a multifaceted approach that embraces various channels, techniques, and perspectives. Whether it's strategy, social media management, or traditional advertising, we offer a diverse range of solutions objectives.
  </p>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Measurable Results, Every Time</h3>
  <p>
    We understand that ultimately, results matter. That's why all our consulting solutions are designed with this in mind. Whether it's increasing brand awareness, driving website traffic, or improving conversion rates, we provide transparent reporting and analytics to track the success of our strategies. You can see that your marketing investment will yield tangible results.
  </p>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Partner with Us Today</h3>
  <p>
    Experience the difference that diverse consulting solutions can make for your business. Partner with us and unlock the power of strategic marketing expertise tailored to your unique needs. Get in touch with us.
  </p>
    `
  },
  {
    slug: 'boost-team-efficiency-with-saas-collaboration-tools',
    title: 'Boost Team Efficiency with SaaS Collaboration Tools',
    excerpt: 'Learn the proven strategies top-performing sales teams use to close deals faster and hit their targets consistently.',
    date: 'December 9, 2024',
    readTime: '5 Min Read',
    image: 'blog-2.webp',
    detailImage: 'blog-details-2.webp',
    author: { name: 'Olivia Brooks', slug: 'olivia-brooks', avatar: 'team-image-2.webp' },
    category: 'Sales',
    content: `
  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Unlocking the Potential of Varied Consulting Approaches</h3>
  <p>
    "Unlocking the Potential of Varied Consulting Approaches" delves into the transformative power of diverse methods in consultancy. This insightful piece explores how blending approaches can lead to innovative solutions, enhanced problem-solving, and ultimately, greater success in navigating complex challenges across industries. From traditional to cutting-edge methodologies, the article showcases the versatility of adopting a multi-faceted consulting strategy to unlock new opportunities and drive meaningful results.
  </p>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Innovative Strategies for Maximum Impact</h3>
  <p>
    In today's fast-paced digital world, staying ahead of the curve is essential. We pride ourselves on our innovative thinking and forward-looking approach. Our team is constantly exploring new trends to that your marketing efforts remain cutting-edge and impactful. From harnessing the power of AI and machine learning to leveraging the latest social media algorithms, we're always one step ahead.
  </p>

  <ul class="flex flex-col gap-16 my-24 p-0 list-none">
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Exploring new trends and emerging platforms
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Implementing data-driven decision-making processes
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Crafting dynamic and interactive content experiences
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Personalizing marketing efforts to target specific audience
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Leveraging the latest advancements in social media algorithms
    </li>
  </ul>

  <div class="w-full overflow-hidden my-64">
    <blockquote class="relative m-0 pt-[115px] pb-[40px] px-[20px] lg:px-[60px] border-none bg-[#ebeee9] rounded-[8px] text-center z-0">
      <img 
        src="${getImageSrc('quote-icon.svg')}" 
        alt="quote icon" 
        class="absolute top-[45px] left-1/2 -translate-x-1/2 w-[48px] h-auto"
      />
      <p class="text-[20px] lg:text-[26px] text-ink-heading font-normal not-italic leading-[1.6] m-0 relative z-10">
        “Embrace each moment with courage and determination, for it is through challenges that we grow. Remember, success is not measured by the absence of obstacles, but by the strength to overcome them.”
      </p>
    </blockquote>
  </div>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Harnessing the Power of Diversity</h3>
  <p>
    Diversity is at the core of our consulting philosophy. We recognize that effective marketing requires a multifaceted approach that embraces various channels, techniques, and perspectives. Whether it's strategy, social media management, or traditional advertising, we offer a diverse range of solutions objectives.
  </p>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Measurable Results, Every Time</h3>
  <p>
    We understand that ultimately, results matter. That's why all our consulting solutions are designed with this in mind. Whether it's increasing brand awareness, driving website traffic, or improving conversion rates, we provide transparent reporting and analytics to track the success of our strategies. You can see that your marketing investment will yield tangible results.
  </p>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Partner with Us Today</h3>
  <p>
    Experience the difference that diverse consulting solutions can make for your business. Partner with us and unlock the power of strategic marketing expertise tailored to your unique needs. Get in touch with us.
  </p>
    `
  },
  {
    slug: 'saas-metrics-every-founder-should-track',
    title: 'SaaS Metrics Every Founder Should Track',
    excerpt: 'From MRR to churn rate — the essential KPIs that reveal the true health of your SaaS business.',
    date: 'Dec 5, 2024',
    readTime: '6 min read',
    image: 'blog-3.webp',
    detailImage: 'blog-details-3.webp',
    author: { name: 'Olivia Kim', slug: 'olivia-kim', avatar: 'team-image-4.webp' },
    category: 'Growth',
    content: `
  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Unlocking the Potential of Varied Consulting Approaches</h3>
  <p>
    "Unlocking the Potential of Varied Consulting Approaches" delves into the transformative power of diverse methods in consultancy. This insightful piece explores how blending approaches can lead to innovative solutions, enhanced problem-solving, and ultimately, greater success in navigating complex challenges across industries. From traditional to cutting-edge methodologies, the article showcases the versatility of adopting a multi-faceted consulting strategy to unlock new opportunities and drive meaningful results.
  </p>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Innovative Strategies for Maximum Impact</h3>
  <p>
    In today's fast-paced digital world, staying ahead of the curve is essential. We pride ourselves on our innovative thinking and forward-looking approach. Our team is constantly exploring new trends to that your marketing efforts remain cutting-edge and impactful. From harnessing the power of AI and machine learning to leveraging the latest social media algorithms, we're always one step ahead.
  </p>

  <ul class="flex flex-col gap-16 my-24 p-0 list-none">
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Exploring new trends and emerging platforms
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Implementing data-driven decision-making processes
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Crafting dynamic and interactive content experiences
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Personalizing marketing efforts to target specific audience
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Leveraging the latest advancements in social media algorithms
    </li>
  </ul>

  <div class="w-full overflow-hidden my-64">
    <blockquote class="relative m-0 pt-[115px] pb-[40px] px-[20px] lg:px-[60px] border-none bg-[#ebeee9] rounded-[8px] text-center z-0">
      <img 
        src="${getImageSrc('quote-icon.svg')}" 
        alt="quote icon" 
        class="absolute top-[45px] left-1/2 -translate-x-1/2 w-[48px] h-auto"
      />
      <p class="text-[20px] lg:text-[26px] text-ink-heading font-normal not-italic leading-[1.6] m-0 relative z-10">
        “Embrace each moment with courage and determination, for it is through challenges that we grow. Remember, success is not measured by the absence of obstacles, but by the strength to overcome them.”
      </p>
    </blockquote>
  </div>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Harnessing the Power of Diversity</h3>
  <p>
    Diversity is at the core of our consulting philosophy. We recognize that effective marketing requires a multifaceted approach that embraces various channels, techniques, and perspectives. Whether it's strategy, social media management, or traditional advertising, we offer a diverse range of solutions objectives.
  </p>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Measurable Results, Every Time</h3>
  <p>
    We understand that ultimately, results matter. That's why all our consulting solutions are designed with this in mind. Whether it's increasing brand awareness, driving website traffic, or improving conversion rates, we provide transparent reporting and analytics to track the success of our strategies. You can see that your marketing investment will yield tangible results.
  </p>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Partner with Us Today</h3>
  <p>
    Experience the difference that diverse consulting solutions can make for your business. Partner with us and unlock the power of strategic marketing expertise tailored to your unique needs. Get in touch with us.
  </p>
    `
  },
  {
    slug: 'building-a-customer-success-culture',
    title: 'Building a Customer Success Culture That Retains Users',
    excerpt: 'Customer success isn\'t a department — it\'s a company-wide mindset. Here\'s how to build it from the ground up.',
    date: 'Nov 28, 2024',
    readTime: '8 min read',
    image: 'blog-4.webp',
    detailImage: 'blog-details-4.webp',
    author: { name: 'Terry Berge', slug: 'terry-berge', avatar: 'team-image-3.webp' },
    category: 'Customer Success',
    content: `
  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Unlocking the Potential of Varied Consulting Approaches</h3>
  <p>
    "Unlocking the Potential of Varied Consulting Approaches" delves into the transformative power of diverse methods in consultancy. This insightful piece explores how blending approaches can lead to innovative solutions, enhanced problem-solving, and ultimately, greater success in navigating complex challenges across industries. From traditional to cutting-edge methodologies, the article showcases the versatility of adopting a multi-faceted consulting strategy to unlock new opportunities and drive meaningful results.
  </p>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Innovative Strategies for Maximum Impact</h3>
  <p>
    In today's fast-paced digital world, staying ahead of the curve is essential. We pride ourselves on our innovative thinking and forward-looking approach. Our team is constantly exploring new trends to that your marketing efforts remain cutting-edge and impactful. From harnessing the power of AI and machine learning to leveraging the latest social media algorithms, we're always one step ahead.
  </p>

  <ul class="flex flex-col gap-16 my-24 p-0 list-none">
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Exploring new trends and emerging platforms
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Implementing data-driven decision-making processes
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Crafting dynamic and interactive content experiences
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Personalizing marketing efforts to target specific audience
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Leveraging the latest advancements in social media algorithms
    </li>
  </ul>

  <div class="w-full overflow-hidden my-64">
    <blockquote class="relative m-0 pt-[115px] pb-[40px] px-[20px] lg:px-[60px] border-none bg-[#ebeee9] rounded-[8px] text-center z-0">
      <img 
        src="${getImageSrc('quote-icon.svg')}" 
        alt="quote icon" 
        class="absolute top-[45px] left-1/2 -translate-x-1/2 w-[48px] h-auto"
      />
      <p class="text-[20px] lg:text-[26px] text-ink-heading font-normal not-italic leading-[1.6] m-0 relative z-10">
        “Embrace each moment with courage and determination, for it is through challenges that we grow. Remember, success is not measured by the absence of obstacles, but by the strength to overcome them.”
      </p>
    </blockquote>
  </div>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Harnessing the Power of Diversity</h3>
  <p>
    Diversity is at the core of our consulting philosophy. We recognize that effective marketing requires a multifaceted approach that embraces various channels, techniques, and perspectives. Whether it's strategy, social media management, or traditional advertising, we offer a diverse range of solutions objectives.
  </p>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Measurable Results, Every Time</h3>
  <p>
    We understand that ultimately, results matter. That's why all our consulting solutions are designed with this in mind. Whether it's increasing brand awareness, driving website traffic, or improving conversion rates, we provide transparent reporting and analytics to track the success of our strategies. You can see that your marketing investment will yield tangible results.
  </p>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Partner with Us Today</h3>
  <p>
    Experience the difference that diverse consulting solutions can make for your business. Partner with us and unlock the power of strategic marketing expertise tailored to your unique needs. Get in touch with us.
  </p>
    `
  },
  {
    slug: 'the-future-of-ai-in-sales-management',
    title: 'The Future of AI in Sales Management',
    excerpt: 'How artificial intelligence is transforming the way sales teams operate, forecast, and close deals.',
    date: 'Nov 20, 2024',
    readTime: '9 min read',
    image: 'blog-5.webp',
    detailImage: 'blog-details-5.webp',
    author: { name: 'Zoe Turner', slug: 'zoe-turner', avatar: 'team-image-1.webp' },
    category: 'Technology',
    content: `
  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Unlocking the Potential of Varied Consulting Approaches</h3>
  <p>
    "Unlocking the Potential of Varied Consulting Approaches" delves into the transformative power of diverse methods in consultancy. This insightful piece explores how blending approaches can lead to innovative solutions, enhanced problem-solving, and ultimately, greater success in navigating complex challenges across industries. From traditional to cutting-edge methodologies, the article showcases the versatility of adopting a multi-faceted consulting strategy to unlock new opportunities and drive meaningful results.
  </p>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Innovative Strategies for Maximum Impact</h3>
  <p>
    In today's fast-paced digital world, staying ahead of the curve is essential. We pride ourselves on our innovative thinking and forward-looking approach. Our team is constantly exploring new trends to that your marketing efforts remain cutting-edge and impactful. From harnessing the power of AI and machine learning to leveraging the latest social media algorithms, we're always one step ahead.
  </p>

  <ul class="flex flex-col gap-16 my-24 p-0 list-none">
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Exploring new trends and emerging platforms
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Implementing data-driven decision-making processes
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Crafting dynamic and interactive content experiences
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Personalizing marketing efforts to target specific audience
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Leveraging the latest advancements in social media algorithms
    </li>
  </ul>

  <div class="w-full overflow-hidden my-64">
    <blockquote class="relative m-0 pt-[115px] pb-[40px] px-[20px] lg:px-[60px] border-none bg-[#ebeee9] rounded-[8px] text-center z-0">
      <img 
        src="${getImageSrc('quote-icon.svg')}" 
        alt="quote icon" 
        class="absolute top-[45px] left-1/2 -translate-x-1/2 w-[48px] h-auto"
      />
      <p class="text-[20px] lg:text-[26px] text-ink-heading font-normal not-italic leading-[1.6] m-0 relative z-10">
        “Embrace each moment with courage and determination, for it is through challenges that we grow. Remember, success is not measured by the absence of obstacles, but by the strength to overcome them.”
      </p>
    </blockquote>
  </div>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Harnessing the Power of Diversity</h3>
  <p>
    Diversity is at the core of our consulting philosophy. We recognize that effective marketing requires a multifaceted approach that embraces various channels, techniques, and perspectives. Whether it's strategy, social media management, or traditional advertising, we offer a diverse range of solutions objectives.
  </p>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Measurable Results, Every Time</h3>
  <p>
    We understand that ultimately, results matter. That's why all our consulting solutions are designed with this in mind. Whether it's increasing brand awareness, driving website traffic, or improving conversion rates, we provide transparent reporting and analytics to track the success of our strategies. You can see that your marketing investment will yield tangible results.
  </p>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Partner with Us Today</h3>
  <p>
    Experience the difference that diverse consulting solutions can make for your business. Partner with us and unlock the power of strategic marketing expertise tailored to your unique needs. Get in touch with us.
  </p>
    `
  },
  {
    slug: 'remote-team-productivity-tips',
    title: '10 Productivity Tips for Remote Sales Teams',
    excerpt: 'Working remotely shouldn\'t mean missing targets. These strategies will help your distributed team stay aligned and motivated.',
    date: 'Nov 15, 2024',
    readTime: '5 min read',
    image: 'blog-6.webp',
    detailImage: 'blog-details-6.webp',
    author: { name: 'Nolan Mitchell', slug: 'nolan-mitchell', avatar: 'team-image-2.webp' },
    category: 'Productivity',
    content: `
  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Unlocking the Potential of Varied Consulting Approaches</h3>
  <p>
    "Unlocking the Potential of Varied Consulting Approaches" delves into the transformative power of diverse methods in consultancy. This insightful piece explores how blending approaches can lead to innovative solutions, enhanced problem-solving, and ultimately, greater success in navigating complex challenges across industries. From traditional to cutting-edge methodologies, the article showcases the versatility of adopting a multi-faceted consulting strategy to unlock new opportunities and drive meaningful results.
  </p>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Innovative Strategies for Maximum Impact</h3>
  <p>
    In today's fast-paced digital world, staying ahead of the curve is essential. We pride ourselves on our innovative thinking and forward-looking approach. Our team is constantly exploring new trends to that your marketing efforts remain cutting-edge and impactful. From harnessing the power of AI and machine learning to leveraging the latest social media algorithms, we're always one step ahead.
  </p>

  <ul class="flex flex-col gap-16 my-24 p-0 list-none">
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Exploring new trends and emerging platforms
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Implementing data-driven decision-making processes
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Crafting dynamic and interactive content experiences
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Personalizing marketing efforts to target specific audience
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Leveraging the latest advancements in social media algorithms
    </li>
  </ul>

  <div class="w-full overflow-hidden my-64">
    <blockquote class="relative m-0 pt-[115px] pb-[40px] px-[20px] lg:px-[60px] border-none bg-[#ebeee9] rounded-[8px] text-center z-0">
      <img 
        src="${getImageSrc('quote-icon.svg')}" 
        alt="quote icon" 
        class="absolute top-[45px] left-1/2 -translate-x-1/2 w-[48px] h-auto"
      />
      <p class="text-[20px] lg:text-[26px] text-ink-heading font-normal not-italic leading-[1.6] m-0 relative z-10">
        “Embrace each moment with courage and determination, for it is through challenges that we grow. Remember, success is not measured by the absence of obstacles, but by the strength to overcome them.”
      </p>
    </blockquote>
  </div>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Harnessing the Power of Diversity</h3>
  <p>
    Diversity is at the core of our consulting philosophy. We recognize that effective marketing requires a multifaceted approach that embraces various channels, techniques, and perspectives. Whether it's strategy, social media management, or traditional advertising, we offer a diverse range of solutions objectives.
  </p>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Measurable Results, Every Time</h3>
  <p>
    We understand that ultimately, results matter. That's why all our consulting solutions are designed with this in mind. Whether it's increasing brand awareness, driving website traffic, or improving conversion rates, we provide transparent reporting and analytics to track the success of our strategies. You can see that your marketing investment will yield tangible results.
  </p>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Partner with Us Today</h3>
  <p>
    Experience the difference that diverse consulting solutions can make for your business. Partner with us and unlock the power of strategic marketing expertise tailored to your unique needs. Get in touch with us.
  </p>
    `
  },
  {
    slug: 'pricing-strategy-for-saas-products',
    title: 'Pricing Strategy for SaaS Products: A Complete Guide',
    excerpt: 'Value-based, cost-plus, competitive — find the pricing model that maximizes growth without leaving money on the table.',
    date: 'Nov 8, 2024',
    readTime: '10 min read',
    image: 'blog-7.webp',
    detailImage: 'blog-details-7.webp',
    author: { name: 'Olivia Kim', slug: 'olivia-kim', avatar: 'team-image-4.webp' },
    category: 'Business',
    content: `
  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Unlocking the Potential of Varied Consulting Approaches</h3>
  <p>
    "Unlocking the Potential of Varied Consulting Approaches" delves into the transformative power of diverse methods in consultancy. This insightful piece explores how blending approaches can lead to innovative solutions, enhanced problem-solving, and ultimately, greater success in navigating complex challenges across industries. From traditional to cutting-edge methodologies, the article showcases the versatility of adopting a multi-faceted consulting strategy to unlock new opportunities and drive meaningful results.
  </p>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Innovative Strategies for Maximum Impact</h3>
  <p>
    In today's fast-paced digital world, staying ahead of the curve is essential. We pride ourselves on our innovative thinking and forward-looking approach. Our team is constantly exploring new trends to that your marketing efforts remain cutting-edge and impactful. From harnessing the power of AI and machine learning to leveraging the latest social media algorithms, we're always one step ahead.
  </p>

  <ul class="flex flex-col gap-16 my-24 p-0 list-none">
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Exploring new trends and emerging platforms
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Implementing data-driven decision-making processes
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Crafting dynamic and interactive content experiences
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Personalizing marketing efforts to target specific audience
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Leveraging the latest advancements in social media algorithms
    </li>
  </ul>

  <div class="w-full overflow-hidden my-64">
    <blockquote class="relative m-0 pt-[115px] pb-[40px] px-[20px] lg:px-[60px] border-none bg-[#ebeee9] rounded-[8px] text-center z-0">
      <img 
        src="${getImageSrc('quote-icon.svg')}" 
        alt="quote icon" 
        class="absolute top-[45px] left-1/2 -translate-x-1/2 w-[48px] h-auto"
      />
      <p class="text-[20px] lg:text-[26px] text-ink-heading font-normal not-italic leading-[1.6] m-0 relative z-10">
        “Embrace each moment with courage and determination, for it is through challenges that we grow. Remember, success is not measured by the absence of obstacles, but by the strength to overcome them.”
      </p>
    </blockquote>
  </div>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Harnessing the Power of Diversity</h3>
  <p>
    Diversity is at the core of our consulting philosophy. We recognize that effective marketing requires a multifaceted approach that embraces various channels, techniques, and perspectives. Whether it's strategy, social media management, or traditional advertising, we offer a diverse range of solutions objectives.
  </p>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Measurable Results, Every Time</h3>
  <p>
    We understand that ultimately, results matter. That's why all our consulting solutions are designed with this in mind. Whether it's increasing brand awareness, driving website traffic, or improving conversion rates, we provide transparent reporting and analytics to track the success of our strategies. You can see that your marketing investment will yield tangible results.
  </p>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Partner with Us Today</h3>
  <p>
    Experience the difference that diverse consulting solutions can make for your business. Partner with us and unlock the power of strategic marketing expertise tailored to your unique needs. Get in touch with us.
  </p>
    `
  },
  {
    slug: 'onboarding-best-practices-for-saas',
    title: 'Onboarding Best Practices That Reduce Time-to-Value',
    excerpt: 'A great product means nothing if users can\'t get started fast. Build an onboarding flow that converts trial users into paying customers.',
    date: 'Nov 1, 2024',
    readTime: '7 min read',
    image: 'blog-8.webp',
    detailImage: 'blog-details-8.webp',
    author: { name: 'Terry Berge', slug: 'terry-berge', avatar: 'team-image-3.webp' },
    category: 'Product',
    content: `
  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Unlocking the Potential of Varied Consulting Approaches</h3>
  <p>
    "Unlocking the Potential of Varied Consulting Approaches" delves into the transformative power of diverse methods in consultancy. This insightful piece explores how blending approaches can lead to innovative solutions, enhanced problem-solving, and ultimately, greater success in navigating complex challenges across industries. From traditional to cutting-edge methodologies, the article showcases the versatility of adopting a multi-faceted consulting strategy to unlock new opportunities and drive meaningful results.
  </p>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Innovative Strategies for Maximum Impact</h3>
  <p>
    In today's fast-paced digital world, staying ahead of the curve is essential. We pride ourselves on our innovative thinking and forward-looking approach. Our team is constantly exploring new trends to that your marketing efforts remain cutting-edge and impactful. From harnessing the power of AI and machine learning to leveraging the latest social media algorithms, we're always one step ahead.
  </p>

  <ul class="flex flex-col gap-16 my-24 p-0 list-none">
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Exploring new trends and emerging platforms
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Implementing data-driven decision-making processes
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Crafting dynamic and interactive content experiences
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Personalizing marketing efforts to target specific audience
    </li>
    <li class="flex items-start gap-12 text-ink-body text-body">
      <div class="flex-shrink-0 w-24 h-24 mt-2">
        <img src="${getImageSrc('blog-list-icon.svg')}" alt="list icon" class="w-full h-full" />
      </div>
      Leveraging the latest advancements in social media algorithms
    </li>
  </ul>

  <div class="w-full overflow-hidden my-64">
    <blockquote class="relative m-0 pt-[115px] pb-[40px] px-[20px] lg:px-[60px] border-none bg-[#ebeee9] rounded-[8px] text-center z-0">
      <img 
        src="${getImageSrc('quote-icon.svg')}" 
        alt="quote icon" 
        class="absolute top-[45px] left-1/2 -translate-x-1/2 w-[48px] h-auto"
      />
      <p class="text-[20px] lg:text-[26px] text-ink-heading font-normal not-italic leading-[1.6] m-0 relative z-10">
        “Embrace each moment with courage and determination, for it is through challenges that we grow. Remember, success is not measured by the absence of obstacles, but by the strength to overcome them.”
      </p>
    </blockquote>
  </div>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Harnessing the Power of Diversity</h3>
  <p>
    Diversity is at the core of our consulting philosophy. We recognize that effective marketing requires a multifaceted approach that embraces various channels, techniques, and perspectives. Whether it's strategy, social media management, or traditional advertising, we offer a diverse range of solutions objectives.
  </p>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Measurable Results, Every Time</h3>
  <p>
    We understand that ultimately, results matter. That's why all our consulting solutions are designed with this in mind. Whether it's increasing brand awareness, driving website traffic, or improving conversion rates, we provide transparent reporting and analytics to track the success of our strategies. You can see that your marketing investment will yield tangible results.
  </p>

  <h3 class="lg:text-[32px] mt-20 lg:mt-[64px] text-ink-heading font-medium mt-0 mb-24">Partner with Us Today</h3>
  <p>
    Experience the difference that diverse consulting solutions can make for your business. Partner with us and unlock the power of strategic marketing expertise tailored to your unique needs. Get in touch with us.
  </p>
    `
  },
];
