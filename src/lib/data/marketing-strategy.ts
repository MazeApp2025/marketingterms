import type { Term } from '../marketing-data';

export const marketingStrategyTerms: Term[] = [
  {
    id: 'agile-marketing',
    term: 'Agile Marketing',
    category: 'Marketing Strategy Terms',
    definition:
      'A marketing approach that is based on the principles of agile software development. It emphasizes collaboration, flexibility, and continuous improvement.',
    example:
      'Using sprints to plan and execute marketing campaigns, and holding daily stand-up meetings to track progress.',
    misunderstanding:
      'Agile marketing is not just for tech companies. It can be used by any organization that wants to be more responsive and adaptive to change.',
    relatedTerms: ['digital-marketing', 'scrum', 'kanban'],
  },
  {
    id: 'growth-hacking',
    term: 'Growth Hacking',
    category: 'Marketing Strategy Terms',
    definition:
      'A marketing approach that focuses on rapid experimentation and finding creative ways to grow a business quickly.',
    example:
      'Using A/B testing to optimize landing pages, and leveraging social media to generate viral marketing campaigns.',
    misunderstanding:
      'Growth hacking is not a magic bullet. It requires a lot of hard work, experimentation, and data analysis.',
    relatedTerms: ['digital-marketing', 'a-b-testing', 'viral-marketing'],
  },
  {
    id: 'go-to-market-strategy',
    term: 'Go-to-Market (GTM) Strategy',
    category: 'Marketing Strategy Terms',
    definition:
      'An action plan that specifies how a company will reach target customers and achieve competitive advantage. It outlines the strategy for launching a new product or service into the market.',
    example:
      "A SaaS company's GTM strategy for a new product might involve targeting early adopters through content marketing, followed by a broader launch using paid advertising and a free trial offer.",
    misunderstanding:
      'A GTM strategy is not just a marketing plan. It is a holistic plan that involves marketing, sales, and product teams to ensure a successful launch.',
    relatedTerms: ['marketing-plan', 'product-launch', 'target-market'],
  },
  {
    id: 'swot-analysis',
    term: 'SWOT Analysis',
    category: 'Marketing Strategy Terms',
    definition:
      "A strategic planning framework used to identify and analyze a company's Strengths, Weaknesses, Opportunities, and Threats.",
    example:
      'A business might identify its strong brand reputation as a Strength, its outdated technology as a Weakness, a growing market as an Opportunity, and a new competitor as a Threat.',
    misunderstanding:
      'A SWOT analysis is not just a list. The value comes from analyzing the interplay between the four quadrants to inform strategic decisions (e.g., using strengths to leverage opportunities).',
    relatedTerms: [
      'strategic-planning',
      'competitive-analysis',
      'business-strategy',
    ],
  },
  {
    id: '4-ps-of-marketing',
    term: '4 Ps of Marketing',
    category: 'Marketing Strategy Terms',
    definition:
      'A model for businesses to use when developing a marketing strategy. The 4 Ps are Product, Price, Place, and Promotion.',
    example:
      "A company decides on the features of its Product, sets the right Price, chooses the right Place to sell it (e.g., online or in stores), and determines the best way to Promote it (e.g., through social media or TV ads).",
    misunderstanding:
      'This is a foundational concept in marketing. While some models have expanded to 7 Ps or more, the original 4 Ps remain a simple and effective framework.',
    relatedTerms: ['marketing-mix', 'product-marketing', 'promotion'],
  },
  {
    id: 'marketing-mix',
    term: 'Marketing Mix',
    category: 'Marketing Strategy Terms',
    definition:
      'The set of marketing tools that a firm uses to pursue its marketing objectives in the target market. It is most commonly associated with the 4 Ps of marketing.',
    example:
      "A company's marketing mix is the specific combination of product, price, place, and promotion strategies it uses to market a product.",
    misunderstanding:
      'The goal is to create a balanced and synergistic marketing mix where all the elements work together to achieve the desired positioning.',
    relatedTerms: ['4-ps-of-marketing', 'marketing-strategy', 'target-market'],
  },
  {
    id: 'target-audience',
    term: 'Target Audience',
    category: 'Marketing Strategy Terms',
    definition:
      "A specific group of people with shared characteristics who are most likely to be interested in a company's products or services. All marketing efforts are directed towards this group.",
    example:
      'The target audience for a luxury sports car might be high-income males aged 40-60 who are interested in motorsports.',
    misunderstanding:
      'A target audience is more specific than a target market. It focuses on the specific group of people you want to reach with your marketing message.',
    relatedTerms: ['buyer-persona', 'market-segmentation', 'demographics'],
  },
  {
    id: 'market-segmentation',
    term: 'Market Segmentation',
    category: 'Marketing Strategy Terms',
    definition:
      'The process of dividing a broad market into smaller subsets of consumers who have common needs, characteristics, or behaviors. These segments can then be targeted with specific marketing strategies.',
    example:
      'An athletic apparel company might segment its market into serious runners, casual gym-goers, and people who wear athletic clothes for fashion.',
    misunderstanding:
      'There are four main types of market segmentation: demographic, psychographic, geographic, and behavioral.',
    relatedTerms: ['target-audience', 'positioning', 'niche-marketing'],
  },
  {
    id: 'competitive-analysis',
    term: 'Competitive Analysis',
    category: 'Marketing Strategy Terms',
    definition:
      "The process of identifying your competitors and evaluating their strategies to determine their strengths and weaknesses relative to those of your own product or service.",
    example:
      "A company analyzes its top three competitors' pricing, product features, marketing messaging, and customer reviews to find gaps in the market and opportunities for differentiation.",
    misunderstanding:
      'The goal of a competitive analysis is not to copy your competitors, but to understand the competitive landscape and make more informed strategic decisions.',
    relatedTerms: ['swot-analysis', 'differentiation', 'market-research'],
  },
  {
    id: 'ansoff-matrix',
    term: 'Ansoff Matrix',
    category: 'Marketing Strategy Terms',
    definition:
      'A strategic planning tool that provides a framework to help executives, senior managers, and marketers devise strategies for future growth.',
    example:
      'The matrix presents four growth strategies: Market Penetration (existing product, existing market), Product Development (new product, existing market), Market Development (existing product, new market), and Diversification (new product, new market).',
    misunderstanding:
      'The Ansoff Matrix helps to assess the level of risk associated with different growth strategies.',
    relatedTerms: ['bcg-matrix', 'growth-strategy', 'strategic-planning'],
  },
  {
    id: 'bcg-matrix',
    term: 'BCG Matrix',
    category: 'Marketing Strategy Terms',
    definition:
      'A framework created by the Boston Consulting Group to evaluate the strategic position of a business brand portfolio and its potential. It classifies business units or products into four categories: Stars, Cash Cows, Question Marks, and Dogs.',
    example:
      'A company might classify its flagship product as a "Cash Cow" (high market share, low growth), a new innovative product as a "Star" (high market share, high growth), and a failed product as a "Dog" (low market share, low growth).',
    misunderstanding:
      'The matrix helps companies make decisions about which products to invest in, which to harvest, and which to divest.',
    relatedTerms: [
      'ansoff-matrix',
      'product-portfolio-management',
      'strategic-planning',
    ],
  },
  {
    id: 'porters-five-forces',
    term: "Porter's Five Forces",
    category: 'Marketing Strategy Terms',
    definition:
      "A model that identifies and analyzes five competitive forces that shape every industry, and helps determine an industry's weaknesses and strengths.",
    example:
      'The five forces are: Competition in the industry, Potential of new entrants into the industry, Power of suppliers, Power of customers, and Threat of substitute products.',
    misunderstanding:
      'This framework is used to analyze the competitive structure of an industry and its profitability, helping companies develop a strategy to be more competitive.',
    relatedTerms: [
      'competitive-analysis',
      'industry-analysis',
      'business-strategy',
    ],
  },
  {
    id: 'pirate-metrics',
    term: 'Pirate Metrics (AARRR)',
    category: 'Marketing Strategy Terms',
    definition:
      'A framework for customer lifecycle marketing, developed by Dave McClure. The acronym AARRR stands for Acquisition, Activation, Retention, Revenue, and Referral.',
    example:
      'A startup uses the AARRR framework to track key metrics at each stage of the customer lifecycle, from acquiring a new user to generating revenue and gettin-g referrals.',
    misunderstanding:
      'This framework is popular with startups because it provides a simple, actionable way to think about growth and measure what matters.',
    relatedTerms: ['growth-hacking', 'customer-lifecycle', 'startup-metrics'],
  },
  {
    id: 'marketing-plan',
    term: 'Marketing Plan',
    category: 'Marketing Strategy Terms',
    definition:
      "A comprehensive document that outlines a company's advertising and marketing efforts for the coming year. It describes business activities involved in accomplishing specific marketing objectives within a set time frame.",
    example:
      'A marketing plan includes an overview of the marketing goals, a description of the target audience, a budget, a timeline, and a list of the specific tactics and channels to be used.',
    misunderstanding:
      'A marketing plan is a tactical document that flows from the higher-level marketing strategy. The strategy is the "why," and the plan is the "what" and "how."',
    relatedTerms: [
      'marketing-strategy',
      'go-to-market-strategy',
      'strategic-planning',
    ],
  },
  {
    id: 'marketing-mix-modeling',
    term: 'Marketing Mix Modeling (MMM)',
    category: 'Marketing Strategy Terms',
    definition:
      'A statistical analysis technique that uses historical marketing and sales data to estimate the impact of various marketing tactics on sales and then forecast the impact of future sets of tactics.',
    example:
      'A CPG company uses MMM to determine how much of their sales uplift was due to TV advertising versus social media promotions versus a price reduction.',
    misunderstanding:
      'MMM is a top-down approach that is different from multi-touch attribution (MTA), which is a bottom-up, user-level tracking approach. Both have their pros and cons.',
    relatedTerms: ['marketing-roi', 'attribution', 'econometrics'],
  },
  {
    id: 'account-based-marketing',
    term: 'Account-Based Marketing (ABM)',
    category: 'Marketing Strategy Terms',
    definition:
      'A focused growth strategy in which Marketing and Sales collaborate to create personalized buying experiences for a mutually-identified set of high-value accounts.',
    example:
      'Instead of casting a wide net, a B2B company identifies 50 target companies and creates highly personalized campaigns and content for each one.',
    misunderstanding:
      'ABM is like flipping the traditional marketing funnel. Instead of starting with a wide audience and narrowing down to leads, you start with a specific list of target accounts and work to engage them.',
    relatedTerms: [
      'b2b-marketing',
      'key-account-management',
      'personalization',
    ],
  },
  {
    id: 'b2b-marketing',
    term: 'B2B (Business-to-Business) Marketing',
    category: 'Marketing Strategy Terms',
    definition:
      'The marketing of products or services to other businesses and organizations. It is different from B2C marketing, which targets individual consumers.',
    example:
      'A company that sells CRM software to other companies is engaged in B2B marketing.',
    misunderstanding:
      'B2B marketing typically involves a longer sales cycle, a larger number of stakeholders, and a more rational, logic-based decision-making process than B2C marketing.',
    relatedTerms: ['b2c-marketing', 'account-based-marketing', 'sales-cycle'],
  },
  {
    id: 'b2c-marketing',
    term: 'B2C (Business-to-Consumer) Marketing',
    category: 'Marketing Strategy Terms',
    definition:
      'The marketing of products or services directly to individual consumers.',
    example:
      'A company that sells shampoo, clothes, or food is engaged in B2C marketing.',
    misunderstanding:
      'B2C marketing typically involves a shorter sales cycle, a more emotional decision-making process, and a focus on building brand awareness and loyalty with a large audience.',
    relatedTerms: ['b2b-marketing', 'consumer-marketing', 'direct-to-consumer'],
  },
  {
    id: 'direct-to-consumer',
    term: 'Direct-to-Consumer (DTC or D2C)',
    category: 'Marketing Strategy Terms',
    definition:
      'A business model where a company produces and ships its products directly to buyers, eliminating the need for traditional retail middlemen.',
    example:
      'Brands like Warby Parker (eyewear) and Casper (mattresses) became successful by selling directly to consumers online, bypassing traditional retail stores.',
    misunderstanding:
      'DTC brands have more control over their brand, customer data, and profit margins, but they are also responsible for all aspects of marketing, sales, and distribution.',
    relatedTerms: ['e-commerce', 'b2c-marketing', 'disintermediation'],
  },
];
