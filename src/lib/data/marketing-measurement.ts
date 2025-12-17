import type { Term } from '../marketing-data';

export const marketingMeasurementTerms: Term[] = [
  {
    id: 'a-b-testing',
    term: 'A/B Testing',
    category: 'Marketing Measurement Terms',
    definition:
      "A method of comparing two versions of a single variable (e.g., a webpage, email subject line) to determine which one performs better. It's a form of randomized controlled experiment.",
    example:
      'An e-commerce site tests two different "Buy Now" button colors (teal vs. navy blue) on a product page. After 1,000 visitors, they analyze which color led to a higher click-through rate.',
    misunderstanding:
      'It is not just for minor cosmetic changes. A/B testing can be used for significant variations like page layouts, pricing models, and entire user flows. It also requires a statistically significant sample size to be valid.',
    relatedTerms: ['conversion-rate-optimization', 'multivariate-testing', 'statistical-significance'],
  },
  {
    id: 'multivariate-testing',
    term: 'Multivariate Testing',
    category: 'Marketing Measurement Terms',
    definition:
      'A technique for testing a hypothesis in which multiple variables are modified. The goal is to determine which combination of variations performs the best out of all possible combinations.',
    example:
      'A landing page test simultaneously evaluates two headlines, three hero images, and two call-to-action buttons, creating 12 (2x3x2) versions to see which combination yields the highest sign-ups.',
    misunderstanding:
      'Unlike A/B testing which compares two distinct versions, multivariate testing identifies the impact of individual elements and how they interact with each other. It requires significantly more traffic to achieve statistical significance.',
    relatedTerms: ['a-b-testing', 'conversion-rate-optimization', 'taguchi-method'],
  },
  {
    id: 'cohort-analysis',
    term: 'Cohort Analysis',
    category: 'Marketing Measurement Terms',
    definition:
      'A behavioral analytics subset that takes a group of users (a cohort) who share a common characteristic and tracks them over time.',
    example:
      'An app developer might look at a cohort of users who signed up in January and compare their retention rate to a cohort who signed up in February to see if a recent update improved user stickiness.',
    misunderstanding:
      'Cohort analysis is not just for tracking retention. It can be used to analyze user behavior, LTV, and the impact of marketing campaigns on specific user groups.',
    relatedTerms: ['retention-rate', 'customer-lifetime-value', 'user-segmentation'],
  },
  {
    id: 'funnel-analysis',
    term: 'Funnel Analysis',
    category: 'Marketing Measurement Terms',
    definition:
      'The process of mapping and analyzing the series of steps a user takes to complete a goal, such as a purchase or a sign-up.',
    example:
      'An e-commerce site analyzes its checkout funnel and finds that 50% of users drop off at the shipping information step, indicating a potential friction point.',
    misunderstanding:
      'Funnels are not always linear. Users can enter and exit the funnel at various points, so analysis should account for this complexity.',
    relatedTerms: ['conversion-rate-optimization', 'customer-journey', 'user-flow-analysis'],
  },
  {
    id: 'predictive-analytics',
    term: 'Predictive Analytics',
    category: 'Marketing Measurement Terms',
    definition:
      'The use of data, statistical algorithms, and machine learning techniques to identify the likelihood of future outcomes based on historical data.',
    example:
      "A bank uses predictive analytics to assess a loan applicant's creditworthiness and the probability of them defaulting on the loan.",
    misunderstanding:
      'Predictive analytics does not tell you what will happen in the future. It provides a probabilistic assessment of what might happen, helping businesses make more informed decisions.',
    relatedTerms: ['big-data', 'machine-learning', 'lead-scoring'],
  },
  {
    id: 'marketing-roi',
    term: 'Marketing ROI',
    category: 'Marketing Measurement Terms',
    definition:
      'A metric used to measure the effectiveness of marketing campaigns. It is calculated by dividing the net profit from a marketing campaign by the cost of the campaign.',
    example:
      'If a marketing campaign generates $10,000 in revenue and costs $2,000 to run, the marketing ROI is 400%.',
    misunderstanding:
      'Marketing ROI can be difficult to calculate accurately, especially for campaigns that have long-term effects.',
    relatedTerms: [
      'return-on-investment',
      'customer-acquisition-cost',
      'customer-lifetime-value',
    ],
  },
  {
    id: 'split-testing',
    term: 'Split Testing',
    category: 'Marketing Measurement Terms',
    definition:
      'A method of comparing two versions of a marketing asset to determine which one performs better.',
    example:
      'Testing two different versions of a landing page to see which one generates more leads.',
    misunderstanding:
      'Split testing requires a statistically significant sample size to be valid.',
    relatedTerms: ['marketing-measurement', 'a-b-testing', 'multivariate-testing'],
  },
  {
    id: 'marketing-kpis',
    term: 'Marketing KPIs',
    category: 'Marketing Measurement Terms',
    definition:
      'Key performance indicators (KPIs) are metrics used to track the progress and success of marketing campaigns.',
    example:
      'Website traffic, lead generation, conversion rate, customer acquisition cost, and customer lifetime value are all marketing KPIs.',
    misunderstanding:
      'Marketing KPIs should be aligned with the overall business goals.',
    relatedTerms: [
      'key-performance-indicator',
      'metrics',
      'vanity-metric',
    ],
  },
  {
    id: 'attribution-modeling',
    term: 'Attribution Modeling',
    category: 'Marketing Measurement Terms',
    definition: 'The rule, or set of rules, that determines how credit for sales and conversions is assigned to touchpoints in conversion paths.',
    example: 'A company might use a linear attribution model to give equal credit to a Facebook ad, a Google search, and a direct visit that all led to a sale.',
    misunderstanding: 'There is no single perfect attribution model. The best model depends on the business, its sales cycle, and the customer journey.',
    relatedTerms: ['multi-touch-attribution', 'first-touch-attribution', 'last-touch-attribution']
  },
  {
    id: 'first-touch-attribution',
    term: 'First-Touch Attribution',
    category: 'Marketing Measurement Terms',
    definition: 'An attribution model where 100% of the credit for a conversion is given to the first marketing touchpoint a customer interacted with.',
    example: 'A customer first discovers a brand through a blog post and later makes a purchase. With first-touch attribution, the blog post gets all the credit for the sale.',
    misunderstanding: 'This model is simple but often overvalues top-of-funnel marketing efforts and ignores all subsequent interactions that were crucial to the conversion.',
    relatedTerms: ['attribution-modeling', 'last-touch-attribution', 'top-of-the-funnel']
  },
  {
    id: 'last-touch-attribution',
    term: 'Last-Touch Attribution',
    category: 'Marketing Measurement Terms',
    definition: 'An attribution model where 100% of the credit for a conversion is given to the final marketing touchpoint before the conversion occurred.',
    example: 'A customer clicks a retargeting ad and immediately makes a purchase. With last-touch attribution, the retargeting ad gets all the credit.',
    misunderstanding: 'This is a common default model in many analytics platforms but it systematically undervalues all the marketing efforts that preceded the final click.',
    relatedTerms: ['attribution-modeling', 'first-touch-attribution', 'bottom-of-the-funnel']
  },
  {
    id: 'multi-touch-attribution',
    term: 'Multi-Touch Attribution',
    category: 'Marketing Measurement Terms',
    definition: 'A category of attribution models that assigns credit for a conversion to multiple touchpoints along the customer journey.',
    example: 'Linear, time-decay, and U-shaped models are all types of multi-touch attribution, distributing credit across various interactions.',
    misunderstanding: 'Multi-touch attribution provides a more holistic and accurate view of marketing performance than single-touch models like first-touch or last-touch.',
    relatedTerms: ['attribution-modeling', 'linear-attribution', 'time-decay-attribution']
  },
  {
    id: 'linear-attribution',
    term: 'Linear Attribution',
    category: 'Marketing Measurement Terms',
    definition: 'A multi-touch attribution model where each touchpoint in the conversion path shares equal credit for the conversion.',
    example: 'If a customer journey involved four touchpoints (social, email, paid search, direct), each would receive 25% of the credit for the sale.',
    misunderstanding: 'This model is simple and gives credit to all touchpoints, but it assumes all touchpoints are equally important, which may not be the case.',
    relatedTerms: ['multi-touch-attribution', 'time-decay-attribution', 'u-shaped-attribution']
  },
  {
    id: 'time-decay-attribution',
    term: 'Time-Decay Attribution',
    category: 'Marketing Measurement Terms',
    definition: 'A multi-touch attribution model that gives more credit to touchpoints that occurred closer in time to the conversion.',
    example: 'A click on a retargeting ad an hour before purchase gets more credit than a click on a social media post two weeks earlier.',
    misunderstanding: 'This model is useful for businesses with longer sales cycles, as it acknowledges the importance of touchpoints that happen later in the consideration process.',
    relatedTerms: ['multi-touch-attribution', 'linear-attribution', 'sales-cycle']
  },
  {
    id: 'u-shaped-attribution',
    term: 'U-Shaped Attribution (Position-Based)',
    category: 'Marketing Measurement Terms',
    definition: 'A multi-touch attribution model that assigns 40% of the credit to the first touchpoint, 40% to the last touchpoint, and distributes the remaining 20% evenly among the touchpoints in the middle.',
    example: 'This model gives significant weight to both the touchpoint that first introduced the customer and the one that ultimately closed the deal.',
    misunderstanding: 'The U-shaped model is a popular multi-touch model because it values both the lead generation and the conversion-assisting touchpoints.',
    relatedTerms: ['multi-touch-attribution', 'w-shaped-attribution', 'first-touch-attribution']
  },
  {
    id: 'customer-acquisition-cost',
    term: 'Customer Acquisition Cost (CAC)',
    category: 'Marketing Measurement Terms',
    definition: 'The total cost of sales and marketing efforts required to acquire a new customer.',
    example: 'If a company spends $10,000 on marketing in a month and acquires 100 customers, the CAC is $100.',
    misunderstanding: 'CAC should be analyzed in relation to Customer Lifetime Value (LTV). A healthy business model requires that LTV is significantly higher than CAC.',
    relatedTerms: ['customer-lifetime-value', 'marketing-roi', 'payback-period']
  },
  {
    id: 'customer-lifetime-value',
    term: 'Customer Lifetime Value (CLV or LTV)',
    category: 'Marketing Measurement Terms',
    definition: 'A prediction of the net profit attributed to the entire future relationship with a customer.',
    example: 'A subscription service with a $50/month fee and an average customer lifespan of 3 years has an LTV of $1800.',
    misunderstanding: 'LTV helps businesses make decisions about how much to invest in customer acquisition and retention. It is a critical metric for long-term profitability.',
    relatedTerms: ['customer-acquisition-cost', 'churn-rate', 'retention-rate']
  },
  {
    id: 'conversion-rate-optimization',
    term: 'Conversion Rate Optimization (CRO)',
    category: 'Marketing Measurement Terms',
    definition: 'The systematic process of increasing the percentage of website visitors who take a desired action — be that filling out a form, becoming customers, or otherwise.',
    example: 'Using A/B testing, user feedback, and analytics to improve a landing page design to get more people to sign up for a newsletter.',
    misunderstanding: 'CRO is not just about making small tweaks. It is a data-driven process of understanding user behavior and improving the user experience to achieve business goals.',
    relatedTerms: ['a-b-testing', 'funnel-analysis', 'user-experience']
  },
  {
    id: 'statistical-significance',
    term: 'Statistical Significance',
    category: 'Marketing Measurement Terms',
    definition: 'The likelihood that the difference in conversion rates between two versions in an A/B test is not due to random chance.',
    example: 'An A/B test result with 95% statistical significance means you can be 95% confident that the results are real and not just a random fluctuation.',
    misunderstanding: 'It is crucial to run tests until they reach statistical significance. Ending a test too early can lead to making decisions based on faulty data.',
    relatedTerms: ['a-b-testing', 'confidence-level', 'p-value']
  },
  {
    id: 'confidence-level',
    term: 'Confidence Level',
    category: 'Marketing Measurement Terms',
    definition: 'In A/B testing, this is the probability that a winning variation is actually better than the original. It is another way of expressing statistical significance.',
    example: 'A 95% confidence level means there is a 5% chance that you are wrong about the winner (a false positive).',
    misunderstanding: 'Most businesses use a confidence level of 95% as the standard for declaring a winner in an A/B test.',
    relatedTerms: ['statistical-significance', 'a-b-testing', 'p-value']
  },
  {
    id: 'sample-size',
    term: 'Sample Size',
    category: 'Marketing Measurement Terms',
    definition: 'The number of users or sessions included in an A/B test. A sufficient sample size is required to achieve statistical significance.',
    example: 'Using a sample size calculator to determine that a test needs at least 5,000 visitors per variation to confidently detect a 2% lift in conversion rate.',
    misunderstanding: 'Running a test on a small sample size (e.g., 100 visitors) is unlikely to produce statistically significant results.',
    relatedTerms: ['statistical-significance', 'a-b-testing', 'power-analysis']
  },
  {
    id: 'lift',
    term: 'Lift',
    category: 'Marketing Measurement Terms',
    definition: 'The percentage increase in a specific metric (e.g., conversion rate) of a variation compared to the baseline in an A/B test.',
    example: 'If the original landing page has a 10% conversion rate and the new version has a 12% conversion rate, the lift is 20%.',
    misunderstanding: 'Lift is the primary measure of success in an A/B test, but it must be accompanied by statistical significance to be considered valid.',
    relatedTerms: ['a-b-testing', 'conversion-rate', 'relative-improvement']
  },
  {
    id: 'leading-indicator',
    term: 'Leading Indicator',
    category: 'Marketing Measurement Terms',
    definition: 'A predictive metric that can forecast future success. It is a measure that changes before the business as a whole starts to follow a certain pattern or trend.',
    example: 'For a SaaS company, an increase in free trial sign-ups is a leading indicator of future revenue growth.',
    misunderstanding: 'Leading indicators are useful for proactive decision-making, as they can signal future outcomes. They are often contrasted with lagging indicators.',
    relatedTerms: ['lagging-indicator', 'kpi', 'predictive-analytics']
  },
  {
    id: 'lagging-indicator',
    term: 'Lagging Indicator',
    category: 'Marketing Measurement Terms',
    definition: 'A metric that measures past performance and is only apparent after a trend has already occurred. It confirms a long-term trend.',
    example: 'Quarterly revenue is a lagging indicator because it tells you about past performance, not what will happen in the future.',
    misunderstanding: 'While lagging indicators are easy to measure, they are not useful for predicting future performance. A good dashboard includes a mix of both leading and lagging indicators.',
    relatedTerms: ['leading-indicator', 'kpi', 'historical-data']
  },
  {
    id: 'average-order-value',
    term: 'Average Order Value (AOV)',
    category: 'Marketing Measurement Terms',
    definition: 'A metric that measures the average total of every order placed with a merchant over a defined period of time.',
    example: 'If an e-commerce store has $10,000 in revenue from 100 orders, its AOV is $100.',
    misunderstanding: 'Increasing AOV is a key strategy for growing revenue, often achieved through up-selling and cross-selling.',
    relatedTerms: ['customer-lifetime-value', 'revenue-per-customer', 'up-selling']
  },
  {
    id: 'return-on-ad-spend',
    term: 'Return on Ad Spend (ROAS)',
    category: 'Marketing Measurement Terms',
    definition: 'A marketing metric that measures the amount of revenue earned for every dollar spent on advertising.',
    example: 'If a company spends $1,000 on Google Ads and generates $5,000 in revenue directly from those ads, the ROAS is 5x or 500%.',
    misunderstanding: 'ROAS is different from ROI. ROAS focuses specifically on the return from ad spend, while ROI considers all costs associated with the campaign.',
    relatedTerms: ['marketing-roi', 'cpa', 'ppc']
  },
  {
    id: 'utm-parameters',
    term: 'UTM Parameters',
    category: 'Marketing Measurement Terms',
    definition: 'Tags added to the end of a URL to track the effectiveness of online marketing campaigns across traffic sources and publishing media.',
    example: 'A URL might have parameters like `utm_source=facebook`, `utm_medium=cpc`, and `utm_campaign=summer_sale` to track clicks from a specific Facebook ad.',
    misunderstanding: 'UTM parameters are the standard way to track campaign performance in analytics tools like Google Analytics.',
    relatedTerms: ['campaign-tracking', 'google-analytics', 'url-tagging']
  },
  {
    id: 'google-analytics',
    term: 'Google Analytics',
    category: 'Marketing Measurement Terms',
    definition: 'A web analytics service offered by Google that tracks and reports website traffic.',
    example: 'Using Google Analytics to see how many users visit your site, where they come from (e.g., social, organic search), and which pages they visit.',
    misunderstanding: 'It is the most widely used web analytics service, providing a wealth of data about user behavior. The latest version is Google Analytics 4 (GA4).',
    relatedTerms: ['web-analytics', 'utm-parameters', 'bounce-rate']
  },
  {
    id: 'heatmap',
    term: 'Heatmap',
    category: 'Marketing Measurement Terms',
    definition: 'A data visualization tool that uses a warm-to-cool color spectrum to show where users click, move their mouse, or scroll on a webpage.',
    example: 'A heatmap might show that users are frequently clicking on a non-clickable image, indicating a potential UX issue.',
    misunderstanding: 'Heatmaps are a powerful tool for understanding user behavior and identifying opportunities for conversion rate optimization.',
    relatedTerms: ['cro', 'user-behavior-analytics', 'scroll-map']
  },
  {
    id: 'session-recording',
    term: 'Session Recording',
    category: 'Marketing Measurement Terms',
    definition: 'A tool that records the actions a user takes on a website, such as mouse movements, clicks, and scrolling. It allows you to watch a replay of their session.',
    example: 'Watching a session recording can reveal where a user got stuck or confused in the checkout process.',
    misunderstanding: 'Session recordings provide qualitative insights into the "why" behind user behavior, complementing the quantitative data from tools like Google Analytics.',
    relatedTerms: ['heatmap', 'user-experience', 'qualitative-data']
  },
  {
    id: 'north-star-metric',
    term: 'North Star Metric',
    category: 'Marketing Measurement Terms',
    definition: 'The single metric that best captures the core value your product delivers to customers. It is a leading indicator of sustainable growth.',
    example: 'For Facebook, the North Star Metric might be "daily active users." For Airbnb, it might be "nights booked."',
    misunderstanding: 'The entire company should be aligned around improving the North Star Metric. It provides a single focus for growth efforts.',
    relatedTerms: ['kpi', 'leading-indicator', 'growth-hacking']
  },
  {
    id: 'vanity-metric',
    term: 'Vanity Metric',
    category: 'Marketing Measurement Terms',
    definition:
      "Metrics that look good on the surface but don't necessarily translate to any meaningful business results. They are often easy to measure but can be misleading.",
    example:
      "A company boasts about having 1 million page views, but if those views don't lead to any conversions or engagement, it's a vanity metric.",
    misunderstanding:
      'Not all high-level metrics are vanity metrics. The key is whether the metric can be used to make business decisions. If not, it might be a vanity metric.',
    relatedTerms: ['key-performance-indicator', 'actionable-metric', 'metrics-that-matter'],
  },
  {
    id: 'actionable-metric',
    term: 'Actionable Metric',
    category: 'Marketing Measurement Terms',
    definition:
      'A metric that ties specific and repeatable actions to observed results. It provides clear insights that can guide business decisions and strategy.',
    example:
      'Instead of just tracking "user signups," an actionable metric would be "user signups from the new onboarding flow," which can be directly tied to a product change.',
    misunderstanding:
      'Actionable metrics are often more granular and harder to track than vanity metrics, but they provide much more value for business improvement.',
    relatedTerms: ['key-performance-indicator', 'vanity-metric', 'data-driven-decision-making'],
  },
  {
    id: 'incrementality',
    term: 'Incrementality',
    category: 'Marketing Measurement Terms',
    definition: 'A measurement of the true causal effect of a marketing effort. It aims to determine whether a conversion would have happened anyway, without the marketing intervention.',
    example: 'Running a geo-based experiment where you show ads to one city but not another, and then measuring the "lift" in sales in the first city to determine the true incremental impact of the ads.',
    misunderstanding: 'Incrementality is the gold standard of marketing measurement, as it goes beyond correlation to measure causation. It is often measured through controlled experiments.',
    relatedTerms: ['lift-study', 'causal-inference', 'a-b-testing']
  },
  {
    id: 'lift-study',
    term: 'Lift Study',
    category: 'Marketing Measurement Terms',
    definition: 'A type of experiment designed to measure the incremental impact of an advertising campaign.',
    example: 'Facebook and Google offer lift studies that split an audience into a test group (sees the ads) and a control group (does not see the ads) to measure the true lift in conversions.',
    misunderstanding: 'Lift studies are a powerful way to measure the true ROI of a marketing channel and combat the limitations of last-touch attribution.',
    relatedTerms: ['incrementality', 'conversion-lift', 'brand-lift']
  },
  {
    id: 'marketing-dashboard',
    term: 'Marketing Dashboard',
    category: 'Marketing Measurement Terms',
    definition: 'A visual display of the most important information needed to achieve one or more marketing objectives; consolidated and arranged on a single screen so the information can be monitored at a glance.',
    example: 'A digital marketing dashboard might display KPIs like website traffic, conversion rate, cost per lead, and ROAS in real-time.',
    misunderstanding: 'A good dashboard should not be cluttered with every possible metric. It should focus on the key performance indicators that are most critical to the business.',
    relatedTerms: ['kpi', 'data-visualization', 'business-intelligence']
  },
  {
    id: 'payback-period',
    term: 'Payback Period',
    category: 'Marketing Measurement Terms',
    definition: 'The length of time it takes to recover the cost of an investment, such as the cost to acquire a customer (CAC).',
    example: 'If your CAC is $300 and the customer pays you $50 per month, the payback period is 6 months.',
    misunderstanding: 'A shorter payback period is generally better, as it means you are recovering your marketing investment faster and can reinvest in further growth.',
    relatedTerms: ['customer-acquisition-cost', 'marketing-roi', 'profitability']
  },
  {
    id: 'benchmark',
    term: 'Benchmark',
    category: 'Marketing Measurement Terms',
    definition: 'A standard or point of reference against which things may be compared or assessed.',
    example: 'Comparing your email open rate of 20% against the industry benchmark of 22% to see how you stack up against the competition.',
    misunderstanding: 'Benchmarks are useful for context, but it is more important to focus on improving your own metrics over time.',
    relatedTerms: ['kpi', 'competitive-analysis', 'industry-average']
  }
];
