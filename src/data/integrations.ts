export interface IntegrationFeature {
  title: string;
  description: string;
}

export interface IntegrationContent {
  tagline: string;
  intro: string;
  keyFeaturesIntro: string;
  features: IntegrationFeature[];
  closingTitle: string;
  closingText: string;
}

export interface IntegrationItem {
  slug: string;
  icon: string;
  title: string;
  description: string;
  content: IntegrationContent;
}

export const integrationsPage = {
  hero: {
    heading: 'Integrate Your',
    headingHighlight: 'Existing',
    headingEnd: 'Software.',
  },
  heading: 'Integrations',
  subheading: 'Streamline HR processes and empower your team with our products. Effortlessly manage employee data, and more.',
  items: [
    {
      slug: 'buildo',
      icon: 'integration-12.svg',
      title: 'Buildo',
      description: 'We understand the importance of social engagement and real-time communication. With our seamless Twitter integration, we empower you to effortlessly share your updates, tweets, and engage with your audience directly.',
      content: {
        tagline: 'Stay Connected, Share Your Updates Seamlessly',
        intro: 'We understand the importance of social engagement and real-time communication. With our seamless Twitter integration, we empower you to effortlessly share your updates, tweets, and engage with your audience directly on your website.',
        keyFeaturesIntro: 'Bring the power of real-time social interaction directly to your website with Saafigo\'s seamless integration. This feature allows you to share updates, showcase tweets, and engage with your audience effortlessly. By integrating Twitter directly into your site, you create an interactive and socially connected environment that keeps your visitors engaged and your online presence vibrant.',
        features: [
          {
            title: 'Live Saafigo Feed',
            description: 'Elevate your website\'s interactivity with a live Twitter feed embedded directly on your site. Showcase your latest tweets, conversations, and trending topics in real-time, providing visitors with an engaging and dynamic experience.',
          },
          {
            title: 'Customizable Display Options',
            description: 'Customize how your Twitter feed is displayed on your website. Choose from various layout options, color schemes, and tweet styles to seamlessly integrate your Twitter updates with your overall website design.',
          },
          {
            title: 'One-Click Tweeting',
            description: 'Enable visitors to engage with your tweets with just one click. Whether they want to retweet, reply, or like, our integration ensures that interactions happen seamlessly, enhancing user engagement on your site.',
          },
          {
            title: 'Automated Updates',
            description: 'Your website stays in sync with your Twitter account in real-time. Any new tweets or updates you add to Twitter are automatically reflected on your website, keeping your online presence lively and up-to-date.',
          },
          {
            title: 'Responsive Design',
            description: 'Your Twitter feed looks stunning on every device. Saafigo ensures a responsive design, allowing visitors to seamlessly explore your tweets on desktops, tablets, and smartphones.',
          },
        ],
        closingTitle: 'Why Integrate This Software?',
        closingText: 'Bring the power of real-time social interaction directly to your website with Saafigo\'s seamless Twitter integration. With Twitter integration, you not only share your updates but also provide visitors with an interactive and socially connected experience.',
      },
    },
    {
      slug: 'uxfinity',
      icon: 'integration-11.svg',
      title: 'UXfinity',
      description: 'Unlock the full potential of your design workflow with UXfinity. Connect your existing tools and systems to automate tasks and elevate your user experience seamlessly.',
      content: {
        tagline: 'Design Smarter, Deliver Faster',
        intro: 'UXfinity brings your design and product teams into perfect alignment. By integrating directly with Saafigo, you can manage feedback, track design iterations, and ship polished experiences without ever leaving your workflow.',
        keyFeaturesIntro: 'Saafigo\'s UXfinity integration bridges the gap between design and delivery. From wireframes to production-ready components, every stage of your design process is connected, traceable, and collaborative.',
        features: [
          {
            title: 'Real-Time Design Sync',
            description: 'Keep your design assets and product data in sync across both platforms automatically. Any updates made in UXfinity are instantly reflected in Saafigo, ensuring your team always works with the latest version.',
          },
          {
            title: 'Collaborative Feedback Loops',
            description: 'Enable stakeholders to review and comment on designs directly within the workflow. Feedback is captured, tracked, and resolved without switching between tools, saving hours of back-and-forth.',
          },
          {
            title: 'Component Library Access',
            description: 'Access your UXfinity component library directly from Saafigo. Build consistent, on-brand interfaces by pulling approved components into your projects with a single click.',
          },
          {
            title: 'Version History & Rollback',
            description: 'Never lose progress again. The integration maintains a full version history of your design files, allowing you to compare versions and roll back to any previous state instantly.',
          },
          {
            title: 'Responsive Preview Mode',
            description: 'Preview how your designs render across different screen sizes directly from Saafigo. Ensure pixel-perfect responsiveness before handing off to development.',
          },
        ],
        closingTitle: 'Why Integrate UXfinity?',
        closingText: 'UXfinity integration with Saafigo transforms how your team designs and ships products. By connecting design workflows with business operations, you eliminate friction, accelerate delivery, and consistently produce experiences your users love.',
      },
    },
    {
      slug: 'techcraze',
      icon: 'integration-10.svg',
      title: 'TechCraze',
      description: 'Unlock the full potential of your tech stack with TechCraze. Connect existing tools and systems to automate tasks and supercharge your engineering team\'s productivity.',
      content: {
        tagline: 'Power Your Stack, Automate Everything',
        intro: 'TechCraze is the engineering integration built for speed. Connect your development environment to Saafigo and unlock automated pipelines, real-time monitoring, and seamless team coordination — all in one place.',
        keyFeaturesIntro: 'Saafigo\'s TechCraze integration gives your engineering team a unified command center. From CI/CD pipelines to incident management, every technical workflow is wired together and visible across your organization.',
        features: [
          {
            title: 'CI/CD Pipeline Integration',
            description: 'Connect your build and deployment pipelines directly to Saafigo. Trigger deployments, monitor build status, and receive instant notifications when releases go live or fail — without leaving your dashboard.',
          },
          {
            title: 'Real-Time Error Monitoring',
            description: 'Surface errors and exceptions from TechCraze directly in Saafigo. Your team gets instant alerts with full stack traces, enabling rapid diagnosis and resolution before customers are impacted.',
          },
          {
            title: 'Automated Workflow Triggers',
            description: 'Set up rules that automatically trigger actions in Saafigo based on events in TechCraze. Create tickets, notify team members, or update records the moment a deployment completes or an alert fires.',
          },
          {
            title: 'Unified Reporting Dashboard',
            description: 'Combine engineering metrics from TechCraze with business data in Saafigo. Generate comprehensive reports that connect technical performance with revenue impact, giving leadership full visibility.',
          },
          {
            title: 'Team Access Controls',
            description: 'Manage who sees what with granular permission settings. Define access levels per team or role, ensuring engineers, managers, and executives each see the data relevant to their responsibilities.',
          },
        ],
        closingTitle: 'Why Integrate TechCraze?',
        closingText: 'TechCraze integration with Saafigo closes the loop between engineering and business. When your technical infrastructure is connected to your sales and customer success operations, every team moves faster, smarter, and in the same direction.',
      },
    },
    {
      slug: 'saasto',
      icon: 'integration-9.svg',
      title: 'Saasto',
      description: 'Unlock the full potential of your SaaS operations with Saasto. Connect existing tools and systems to automate tasks and streamline your revenue workflows.',
      content: {
        tagline: 'Streamline Revenue, Scale With Confidence',
        intro: 'Saasto is purpose-built for SaaS revenue teams. By integrating with Saafigo, you get a complete view of your subscription metrics, customer health, and expansion opportunities — all feeding directly into your sales and success workflows.',
        keyFeaturesIntro: 'Saafigo\'s Saasto integration puts your MRR, churn risk, and expansion signals front and center. Your revenue team gets actionable intelligence based on live subscription data, so every conversation is perfectly timed.',
        features: [
          {
            title: 'Live Subscription Metrics',
            description: 'Pull real-time MRR, ARR, churn rate, and NRR data from Saasto into Saafigo. Your entire revenue team works from a single source of truth, eliminating discrepancies between reports.',
          },
          {
            title: 'Churn Risk Alerts',
            description: 'Receive automatic alerts when Saasto detects a customer at risk of churning. Saafigo creates a task for the account owner instantly, giving your team the head start needed to intervene effectively.',
          },
          {
            title: 'Expansion Revenue Signals',
            description: 'Identify upsell and cross-sell opportunities based on product usage patterns from Saasto. Saafigo surfaces these signals in the right rep\'s queue at exactly the right moment in the customer lifecycle.',
          },
          {
            title: 'Automated Renewal Workflows',
            description: 'Trigger renewal sequences in Saafigo automatically when contracts approach their end dates in Saasto. Never miss a renewal window again with hands-free workflow automation.',
          },
          {
            title: 'Revenue Forecasting',
            description: 'Combine Saasto\'s subscription data with Saafigo\'s pipeline metrics to build accurate, data-driven revenue forecasts. Give leadership reliable numbers they can plan and hire against.',
          },
        ],
        closingTitle: 'Why Integrate Saasto?',
        closingText: 'Saasto integration with Saafigo gives your revenue team the intelligence and automation needed to operate at scale. With subscription data driving every workflow, you stop reacting to churn and start preventing it — while capturing every growth opportunity along the way.',
      },
    },
    {
      slug: 'wizmo',
      icon: 'integration-8.svg',
      title: 'Wizmo',
      description: 'Unlock the full potential of your analytics with Wizmo. Connect existing data sources and systems to automate reporting and surface insights that drive decisions.',
      content: {
        tagline: 'Turn Data Into Decisions, Instantly',
        intro: 'Wizmo transforms raw data into clear, actionable intelligence. Integrated with Saafigo, your team gets live dashboards, automated reports, and smart alerts that surface the metrics that matter — right when they matter most.',
        keyFeaturesIntro: 'Saafigo\'s Wizmo integration makes business intelligence a team sport. Whether you\'re tracking pipeline health, customer satisfaction, or operational efficiency, every metric is connected, visible, and ready to drive action.',
        features: [
          {
            title: 'Live Analytics Dashboard',
            description: 'Embed Wizmo\'s analytics directly inside Saafigo\'s interface. Your team sees real-time data without switching tools, keeping everyone focused on performance and moving in the same direction.',
          },
          {
            title: 'Automated Report Delivery',
            description: 'Schedule Wizmo reports to be delivered automatically to stakeholders at whatever cadence works for your business. Daily, weekly, or monthly — the right people get the right numbers without lifting a finger.',
          },
          {
            title: 'Custom Metric Alerts',
            description: 'Define thresholds for the metrics that matter most to your team. Wizmo fires an alert in Saafigo the moment a KPI crosses your defined boundary, allowing instant response before small issues become big problems.',
          },
          {
            title: 'Cross-Platform Data Blending',
            description: 'Combine data from Wizmo with records in Saafigo to create unified views that span your entire business. Understand how marketing spend connects to closed deals, or how support tickets correlate to churn.',
          },
          {
            title: 'One-Click Export',
            description: 'Export any Wizmo report or dataset directly from Saafigo in your preferred format. Share insights with leadership, clients, or investors in seconds — no data wrangling required.',
          },
        ],
        closingTitle: 'Why Integrate Wizmo?',
        closingText: 'Wizmo integration with Saafigo turns your business data into your team\'s greatest competitive advantage. When every decision is backed by real-time intelligence and every insight is automatically actionable, your organization moves faster and with more confidence than ever before.',
      },
    },
    {
      slug: 'seavia',
      icon: 'integration-7.svg',
      title: 'Seavia',
      description: 'Unlock the full potential of customer communication with Seavia. Connect existing messaging tools and systems to automate outreach and keep every conversation in sync.',
      content: {
        tagline: 'Unify Every Customer Conversation',
        intro: 'Seavia brings all of your customer communication channels into one place. Integrated with Saafigo, your team can track every touchpoint, automate follow-ups, and ensure no customer message ever falls through the cracks.',
        keyFeaturesIntro: 'Saafigo\'s Seavia integration creates a complete communication record for every customer. From first contact to renewal, every message, call, and interaction is logged, searchable, and tied to the right account.',
        features: [
          {
            title: 'Omnichannel Inbox',
            description: 'Manage emails, live chats, and in-app messages from Seavia in a unified inbox inside Saafigo. Your team responds faster because every conversation is in one place, with full context from the customer\'s history.',
          },
          {
            title: 'Automated Follow-Up Sequences',
            description: 'Trigger personalized follow-up messages in Seavia automatically based on customer actions tracked in Saafigo. Whether it\'s a demo completed or a trial expiring, the right message goes out at exactly the right time.',
          },
          {
            title: 'Conversation History Sync',
            description: 'Every Seavia conversation is automatically synced to the corresponding Saafigo account record. New reps and account managers have complete context from day one, without asking customers to repeat themselves.',
          },
          {
            title: 'Response Time Tracking',
            description: 'Monitor how quickly your team responds to customer messages across all channels. Saafigo surfaces response time metrics from Seavia, helping you maintain SLA compliance and a high standard of customer care.',
          },
          {
            title: 'Smart Routing & Assignment',
            description: 'Route incoming messages from Seavia to the right team member in Saafigo automatically based on account ownership, topic, or availability. No more missed messages or manual reassignment.',
          },
        ],
        closingTitle: 'Why Integrate Seavia?',
        closingText: 'Seavia integration with Saafigo ensures your customer relationships are built on clear, consistent, and timely communication. When every conversation is connected to your business data, your team delivers personalized experiences at scale — and customers feel it.',
      },
    },
    {
      slug: 'intario',
      icon: 'integration-6.svg',
      title: 'Intario',
      description: 'Unlock the full potential of project management with Intario. Connect existing workflows and systems to automate task creation and keep every project on track.',
      content: {
        tagline: 'Keep Every Project On Track, Automatically',
        intro: 'Intario connects your project management workflows directly to Saafigo. From deal closed to project kicked off, every milestone, task, and deadline flows automatically — ensuring nothing slips and every team delivers on time.',
        keyFeaturesIntro: 'Saafigo\'s Intario integration eliminates the handoff friction between sales, operations, and delivery. When a deal closes in Saafigo, the right project structure spins up in Intario immediately — with all the context your team needs to start strong.',
        features: [
          {
            title: 'Automated Project Creation',
            description: 'The moment a deal closes in Saafigo, Intario automatically creates a new project with the appropriate template, team assignments, and timeline. Your delivery team starts working within minutes, not days.',
          },
          {
            title: 'Milestone Sync',
            description: 'Keep project milestones in Intario synchronized with deal stages in Saafigo. Stakeholders get a real-time view of where each client engagement stands without having to chase down project managers for updates.',
          },
          {
            title: 'Task Automation',
            description: 'Define rules that create tasks in Intario based on triggers in Saafigo. Customer request logged? Contract signed? Renewal approaching? The right tasks appear in the right team\'s queue automatically.',
          },
          {
            title: 'Unified Timeline View',
            description: 'View project timelines from Intario alongside account data in Saafigo. Your leadership team gets a complete picture of capacity, workload, and delivery risk across all active client engagements.',
          },
          {
            title: 'Progress Reporting',
            description: 'Pull project progress data from Intario into Saafigo reports automatically. Share polished project status summaries with clients and internal stakeholders without manually compiling information from multiple systems.',
          },
        ],
        closingTitle: 'Why Integrate Intario?',
        closingText: 'Intario integration with Saafigo closes the gap between winning business and delivering on your promises. When sales and delivery are operating from the same connected system, your customers experience a seamless journey — and your team operates at its best.',
      },
    },
    {
      slug: 'ajency',
      icon: 'integration-5.svg',
      title: 'Ajency',
      description: 'Unlock the full potential of agency operations with Ajency. Connect existing tools and systems to automate client management and deliver exceptional results at scale.',
      content: {
        tagline: 'Run Your Agency at Full Speed',
        intro: 'Ajency is the operations backbone for high-growth agencies. Integrated with Saafigo, your team manages clients, campaigns, and billing in one unified system — so you can focus on the work that wins awards and renews contracts.',
        keyFeaturesIntro: 'Saafigo\'s Ajency integration connects your client relationships with your operations. From onboarding new accounts to tracking campaign performance, every process is automated and every stakeholder has the visibility they need.',
        features: [
          {
            title: 'Client Onboarding Automation',
            description: 'Trigger a structured onboarding workflow in Ajency automatically when a new client is created in Saafigo. Intake forms, kickoff scheduling, and welcome sequences run on autopilot from day one.',
          },
          {
            title: 'Campaign Performance Tracking',
            description: 'Surface campaign results from Ajency directly in Saafigo account records. Your team reviews performance data alongside client communication history, making every conversation more informed and productive.',
          },
          {
            title: 'Billing & Invoice Sync',
            description: 'Sync contract values, retainer schedules, and invoice status between Saafigo and Ajency automatically. Eliminate billing errors and ensure your finance team always has accurate, up-to-date revenue data.',
          },
          {
            title: 'Resource Allocation Visibility',
            description: 'See how your team\'s time is being allocated across client accounts from within Saafigo. Identify overloaded accounts, underutilized capacity, and resourcing gaps before they affect delivery quality.',
          },
          {
            title: 'Client Health Scoring',
            description: 'Combine Ajency\'s delivery data with Saafigo\'s relationship signals to calculate a real-time client health score. Flag at-risk accounts early and take proactive steps to strengthen relationships before issues escalate.',
          },
        ],
        closingTitle: 'Why Integrate Ajency?',
        closingText: 'Ajency integration with Saafigo gives your agency a single operating system that connects business development with delivery. When client relationships and operational data live in one place, your team makes better decisions, delivers better results, and builds the kind of long-term client partnerships that fuel sustainable growth.',
      },
    },
    {
      slug: 'quirify',
      icon: 'integration-4.svg',
      title: 'Quirify',
      description: 'Unlock the full potential of customer feedback with Quirify. Connect existing survey tools and systems to automate NPS collection and surface insights that improve retention.',
      content: {
        tagline: 'Capture Feedback, Act on It Instantly',
        intro: 'Quirify makes collecting and acting on customer feedback effortless. Integrated with Saafigo, every survey response is automatically linked to the right account, scored, and turned into a prioritized action item for your team.',
        keyFeaturesIntro: 'Saafigo\'s Quirify integration transforms customer feedback from a passive metric into an active driver of retention and growth. Every NPS score, CSAT response, and open-ended comment flows directly into your workflow — no manual data entry required.',
        features: [
          {
            title: 'Automated NPS Surveys',
            description: 'Trigger NPS surveys in Quirify automatically based on customer milestones tracked in Saafigo. Onboarding complete, feature activated, or first renewal approaching — the right survey goes out at the right moment.',
          },
          {
            title: 'Response-Based Routing',
            description: 'When a detractor responds in Quirify, Saafigo immediately creates a priority task for the account owner. Promoters can be automatically enrolled in referral or upsell sequences — turning satisfaction into revenue.',
          },
          {
            title: 'Feedback Trend Analysis',
            description: 'Track NPS and satisfaction trends over time for individual accounts and your entire customer base. Identify which product changes, team actions, or onboarding improvements have the biggest impact on sentiment.',
          },
          {
            title: 'Account Health Integration',
            description: 'Incorporate Quirify feedback scores into your Saafigo customer health model. Accounts with declining satisfaction are automatically flagged for proactive outreach before churn becomes a risk.',
          },
          {
            title: 'Closed-Loop Reporting',
            description: 'Report on how feedback has been received, actioned, and resolved across all accounts. Demonstrate to leadership and customers that you listen, respond, and improve — building lasting trust.',
          },
        ],
        closingTitle: 'Why Integrate Quirify?',
        closingText: 'Quirify integration with Saafigo ensures your voice of customer program is connected to the workflows that can act on it. When feedback drives action automatically, customers feel heard and your team retains more revenue with less effort.',
      },
    },
    {
      slug: 'vidion',
      icon: 'integration-3.svg',
      title: 'Vidion',
      description: 'Unlock the full potential of video engagement with Vidion. Connect existing video tools and systems to automate hosting, tracking, and personalized video outreach.',
      content: {
        tagline: 'Engage Prospects With the Power of Video',
        intro: 'Vidion brings personalized video into every stage of your sales and customer success process. Integrated with Saafigo, your team sends, tracks, and follows up on video messages automatically — creating human connections that text simply cannot match.',
        keyFeaturesIntro: 'Saafigo\'s Vidion integration makes video a first-class citizen in your outreach strategy. From prospecting to onboarding, every video touchpoint is tracked, attributed, and connected to the outcomes that matter.',
        features: [
          {
            title: 'One-Click Video Sending',
            description: 'Record and send personalized video messages directly from a Saafigo contact or deal record using Vidion. Your reps deliver a human touch in seconds, with no switching between tools or manual link copying.',
          },
          {
            title: 'View Tracking & Alerts',
            description: 'Know the exact moment a prospect watches your video. Vidion sends a real-time alert to Saafigo when a video is opened and completed, giving your rep the perfect trigger to follow up while engagement is at its peak.',
          },
          {
            title: 'Video Performance Analytics',
            description: 'Track which videos drive the most engagement, replies, and closed deals. Vidion\'s analytics surface the content and approaches that actually work, helping your team continuously improve its outreach.',
          },
          {
            title: 'Automated Video Sequences',
            description: 'Build multi-step outreach sequences that include personalized video touchpoints at key stages. Vidion and Saafigo work together to send the right video to the right person at exactly the right time.',
          },
          {
            title: 'Branded Video Pages',
            description: 'Every video sent through Vidion is hosted on a fully branded landing page. Prospects land on a professional, customized experience that reinforces your brand while they watch — leaving a lasting impression.',
          },
        ],
        closingTitle: 'Why Integrate Vidion?',
        closingText: 'Vidion integration with Saafigo gives your team a powerful edge in a crowded inbox. Video breaks through the noise, builds trust faster than text, and creates the kind of memorable first impressions that convert prospects into customers and customers into loyal advocates.',
      },
    },
    {
      slug: 'constia',
      icon: 'integration-2.svg',
      title: 'Constia',
      description: 'It offers seamless integration with your existing design tools, enhancing your creative workflow and streamlining collaboration between design and business operations.',
      content: {
        tagline: 'Connect Your Creative Workflow to Business Outcomes',
        intro: 'Constia bridges the gap between your creative operations and your business data. Integrated with Saafigo, every design request, brand asset, and creative campaign is connected to the accounts and deals they support — giving your team full context and visibility.',
        keyFeaturesIntro: 'Saafigo\'s Constia integration ensures your creative team is never working in a vacuum. Every design brief is linked to a customer or deal, every asset is version-controlled, and every deliverable is tracked against the business objective it was built to serve.',
        features: [
          {
            title: 'Design Request Automation',
            description: 'Create design requests in Constia automatically when a deal reaches a specific stage in Saafigo. Proposal graphics, sales decks, and onboarding materials are requested and assigned the moment they\'re needed.',
          },
          {
            title: 'Brand Asset Library',
            description: 'Access your full Constia brand asset library from within Saafigo. Reps and customer success managers can pull approved logos, templates, and materials directly into their workflow without contacting the design team.',
          },
          {
            title: 'Approval Workflow Integration',
            description: 'Route design deliverables through Constia\'s approval process and surface the status in Saafigo. Stakeholders know exactly where assets stand without chasing down designers or digging through email threads.',
          },
          {
            title: 'Campaign Asset Tracking',
            description: 'Link every creative asset produced in Constia to the campaign or account it supports in Saafigo. Measure which creative investments generate the best results and inform future design decisions with real data.',
          },
          {
            title: 'Version Control & History',
            description: 'Every design iteration in Constia is automatically versioned and linked to the corresponding Saafigo record. Review the creative evolution of any account or campaign from a single, organized timeline.',
          },
        ],
        closingTitle: 'Why Integrate Constia?',
        closingText: 'Constia integration with Saafigo ensures your creative operations are a strategic asset, not an administrative burden. When design and business data work together, your team produces work that\'s not just beautiful — it\'s precisely aligned with the goals that drive revenue.',
      },
    },
    {
      slug: 'saasonic',
      icon: 'integration-1.svg',
      title: 'SaaSonic',
      description: 'Unlock the full potential of your SaaS platform with SaaSonic. Connect existing tools and systems to automate onboarding, track product adoption, and accelerate growth.',
      content: {
        tagline: 'Accelerate Adoption, Drive Product-Led Growth',
        intro: 'SaaSonic connects your product\'s usage data directly to Saafigo, enabling your revenue team to act on behavioral signals in real time. From onboarding automation to expansion triggers, every product interaction becomes an opportunity to deliver value and grow revenue.',
        keyFeaturesIntro: 'Saafigo\'s SaaSonic integration transforms product usage data into a revenue engine. Your sales and success teams see exactly how customers engage with your product — and use those signals to deliver perfectly timed, highly relevant outreach.',
        features: [
          {
            title: 'Product Usage Tracking',
            description: 'Surface real-time feature adoption and session data from SaaSonic directly inside Saafigo account records. Your team knows which customers are power users and which ones haven\'t logged in — before it becomes a churn risk.',
          },
          {
            title: 'Onboarding Milestone Triggers',
            description: 'Automatically trigger onboarding sequences in Saafigo when a new customer completes key setup steps in SaaSonic. Deliver perfectly timed guidance that accelerates time-to-value and reduces early churn.',
          },
          {
            title: 'Feature Adoption Alerts',
            description: 'Get notified in Saafigo when a high-value feature is activated or abandoned by a customer. Your success team can reach out with a personalized tip or offer additional training at exactly the right moment.',
          },
          {
            title: 'Expansion Opportunity Detection',
            description: 'SaaSonic identifies accounts approaching usage limits or actively using features associated with higher-tier plans. Saafigo surfaces these signals as expansion opportunities in the right rep\'s queue, automatically.',
          },
          {
            title: 'Health Score Calculation',
            description: 'Combine SaaSonic\'s product engagement data with Saafigo\'s relationship signals to calculate a comprehensive customer health score. Identify at-risk accounts early and intervene with the right action before it\'s too late.',
          },
        ],
        closingTitle: 'Why Integrate SaaSonic?',
        closingText: 'SaaSonic integration with Saafigo is the foundation of a true product-led growth strategy. When your entire revenue team can see and act on product behavior in real time, you deliver the right experience to every customer at every stage of their journey — accelerating growth and reducing churn at the same time.',
      },
    },
  ] satisfies IntegrationItem[],
};
