import type { Term } from '../marketing-data';

export const performanceMarketingTerms: Term[] = [
  {
    id: 'attribution',
    term: 'Attribution',
    category: 'Performance Marketing Terms',
    definition:
      'The process of identifying a set of user actions ("events" or "touchpoints") that contribute in some manner to a desired outcome, and then assigning a value to each of these events.',
    example:
      'A customer clicks a Facebook ad, then a week later searches on Google and clicks an organic link, and finally makes a purchase. Attribution modeling determines how much credit the Facebook ad and the organic search each get for the sale.',
    misunderstanding:
      'First-touch or last-touch attribution are the simplest models but often inaccurate. Multi-touch attribution models (linear, time-decay, U-shaped) provide a more holistic view of the customer journey.',
    relatedTerms: ['customer-journey', 'conversion-path', 'attribution-modeling'],
  },
  {
    id: 'bounce-rate',
    term: 'Bounce Rate',
    category: 'Performance Marketing Terms',
    definition:
      'The percentage of visitors to a particular website who navigate away from the site after viewing only one page.',
    example:
      'A blog post has 1,000 visitors. If 750 of them leave the site without clicking any other links, the bounce rate for that page is 75%.',
    misunderstanding:
      'A high bounce rate is not always bad. For a single-page blog or a contact page, a high bounce rate might be expected as users find the information they need and leave.',
    relatedTerms: ['engagement-rate', 'time-on-page', 'exit-rate'],
  },
  {
    id: 'churn-rate',
    term: 'Churn Rate',
    category: 'Performance Marketing Terms',
    definition:
      'The rate at which customers stop doing business with a company. It is the percentage of service subscribers who discontinue their subscriptions within a given time period.',
    example:
      'If a SaaS company starts the month with 500 customers and loses 25, its monthly churn rate is 5%.',
    misunderstanding:
      'Churn can be measured in terms of customer numbers (customer churn) or revenue (revenue churn), which can tell different stories about the health of the business.',
    relatedTerms: ['customer-lifetime-value', 'retention-rate', 'customer-retention'],
  },
  {
    id: 'retention-rate',
    term: 'Retention Rate',
    category: 'Performance Marketing Terms',
    definition:
      'The percentage of customers that a company retains over a specific period. It is the inverse of churn rate.',
    example:
      'If a business starts with 100 customers and has 90 of those same customers one year later, its annual retention rate is 90%.',
    misunderstanding:
      'Improving retention rate is often more cost-effective than acquiring new customers. A small increase in retention can have a large impact on profitability.',
    relatedTerms: ['churn-rate', 'customer-lifetime-value', 'customer-loyalty'],
  },
  {
    id: 'vanity-metric',
    term: 'Vanity Metric',
    category: 'Performance Marketing Terms',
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
    category: 'Performance Marketing Terms',
    definition:
      'A metric that ties specific and repeatable actions to observed results. It provides clear insights that can guide business decisions and strategy.',
    example:
      'Instead of just tracking "user signups," an actionable metric would be "user signups from the new onboarding flow," which can be directly tied to a product change.',
    misunderstanding:
      'Actionable metrics are often more granular and harder to track than vanity metrics, but they provide much more value for business improvement.',
    relatedTerms: ['key-performance-indicator', 'vanity-metric', 'data-driven-decision-making'],
  },
  {
    id: 'big-data',
    term: 'Big Data',
    category: 'Performance Marketing Terms',
    definition:
      'Extremely large and complex datasets that may be analyzed computationally to reveal patterns, trends, and associations, especially relating to human behavior and interactions.',
    example:
      'Netflix analyzes billions of data points on user viewing habits to recommend personalized content and inform its original programming decisions.',
    misunderstanding:
      'Big data is not just about volume. It is also characterized by velocity (speed of data generation), variety (different types of data), and veracity (data quality and accuracy).',
    relatedTerms: ['data-mining', 'predictive-analytics', 'customer-data-analytics'],
  },
  {
    id: 'data-mining',
    term: 'Data Mining',
    category: 'Performance Marketing Terms',
    definition:
      'The practice of examining large databases in order to generate new information. It is the process of discovering patterns in large data sets involving methods at the intersection of machine learning, statistics, and database systems.',
    example:
      'A retail company mines its sales data to discover that customers who buy diapers also tend to buy beer, leading them to place these two items closer together in their stores.',
    misunderstanding:
      'Data mining is not about extracting the data itself. It is about discovering meaningful patterns and insights from the data that can be used to make business decisions.',
    relatedTerms: ['big-data', 'machine-learning', 'predictive-analytics'],
  },
  {
    id: 'machine-learning',
    term: 'Machine Learning',
    category: 'Performance Marketing Terms',
    definition:
      'An application of artificial intelligence (AI) that provides systems the ability to automatically learn and improve from experience without being explicitly programmed.',
    example:
      'Email spam filters use machine learning to identify and block junk mail based on patterns in the text and sender information.',
    misunderstanding:
      'Machine learning and artificial intelligence are not interchangeable terms. Machine learning is a subset of AI that focuses on building systems that can learn from data.',
    relatedTerms: ['artificial-intelligence', 'predictive-analytics', 'data-mining'],
  },
  {
    id: 'performance-marketing',
    term: 'Performance Marketing',
    category: 'Performance Marketing Terms',
    definition:
      'A comprehensive term for online marketing and advertising programs where advertisers pay only when a specific, measurable action occurs.',
    example: 'This includes channels like affiliate marketing (paying a commission per sale), search engine marketing (paying per click), and social media advertising (paying per conversion).',
    misunderstanding:
      'Performance marketing is not a channel itself, but a data-driven approach to marketing that focuses on ROI and measurable outcomes, in contrast to brand marketing which focuses on awareness.',
    relatedTerms: ['cpa', 'roi', 'direct-response-advertising'],
  },
  {
    id: 'affiliate-marketing',
    term: 'Affiliate Marketing',
    category: 'Performance Marketing Terms',
    definition: 'A type of performance-based marketing in which a business rewards one or more affiliates for each visitor or customer brought by the affiliate\'s own marketing efforts.',
    example: 'A blogger includes a special tracking link to a product on Amazon. If a reader clicks that link and makes a purchase, the blogger earns a commission from Amazon.',
    misunderstanding: 'This is not just for bloggers. Affiliate programs can involve influencers, review sites, coupon sites, and other publishers who promote a product or service.',
    relatedTerms: ['cpa', 'referral-program', 'affiliate-network'],
  },
  {
    id: 'lead-generation',
    term: 'Lead Generation',
    category: 'Performance Marketing Terms',
    definition: 'The marketing process of stimulating and capturing interest in a product or service for the purpose of developing a sales pipeline.',
    example: 'A company offers a free ebook in exchange for a visitor\'s email address. The person who signs up is now a lead that the sales team can follow up with.',
    misunderstanding: 'Lead generation is focused on the top and middle of the marketing funnel. The quality of the leads is often more important than the quantity.',
    relatedTerms: ['mql', 'cpl', 'inbound-marketing'],
  },
  {
    id: 'conversion',
    term: 'Conversion',
    category: 'Performance Marketing Terms',
    definition: 'The act of a visitor completing a desired goal or action on a website. It is the point at which a recipient of a marketing message performs a desired action.',
    example: 'Common conversions include making a purchase, submitting a form (a lead), signing up for a newsletter, or downloading a file.',
    misunderstanding: 'A conversion is not always a sale. It can be any key action that you want a user to take. These are often categorized as macro-conversions (like a sale) and micro-conversions (like a newsletter signup).',
    relatedTerms: ['conversion-rate', 'call-to-action', 'cro'],
  },
  {
    id: 'landing-page-optimization',
    term: 'Landing Page Optimization (LPO)',
    category: 'Performance Marketing Terms',
    definition: 'The process of improving elements on a landing page to increase the conversion rate. LPO is a subset of conversion rate optimization (CRO).',
    example: 'Using A/B testing to try different headlines, images, form lengths, and calls-to-action on a landing page to see which combination leads to the most signups.',
    misunderstanding: 'LPO involves a methodical process of forming hypotheses based on data and user research, then testing those hypotheses to achieve better performance.',
    relatedTerms: ['cro', 'a-b-testing', 'landing-page'],
  },
  {
    id: 'campaign-optimization',
    term: 'Campaign Optimization',
    category: 'Performance Marketing Terms',
    definition: 'The process of continuously improving a marketing campaign to maximize its performance based on a specific goal, such as ROI, CPL, or ROAS.',
    example: 'A performance marketer constantly monitors their Google Ads campaign, pausing low-performing keywords, adjusting bids, and testing new ad copy to improve the click-through rate and lower the cost per acquisition.',
    misunderstanding: 'Optimization is not a one-time setup. It is an ongoing, iterative process of analyzing data and making adjustments to improve results over time.',
    relatedTerms: ['a-b-testing', 'roas', 'cpa'],
  },
  {
    id: 'ltv-cac-ratio',
    term: 'LTV/CAC Ratio',
    category: 'Performance Marketing Terms',
    definition: 'The ratio of a customer\'s lifetime value (LTV) to their customer acquisition cost (CAC). It is a critical metric for measuring the long-term profitability and viability of a business model.',
    example: 'If a customer\'s LTV is $900 and it cost $300 to acquire them (CAC), the LTV/CAC ratio is 3:1. A ratio of 3:1 or higher is generally considered healthy.',
    misunderstanding: 'This ratio provides a high-level view of a company\'s marketing efficiency and sales profitability. A ratio below 1:1 means you are losing money on every customer you acquire.',
    relatedTerms: ['customer-lifetime-value', 'customer-acquisition-cost', 'unit-economics'],
  },
  {
    id: 'earnings-per-click',
    term: 'Earnings Per Click (EPC)',
    category: 'Performance Marketing Terms',
    definition: 'A metric commonly used in affiliate marketing to measure the average earnings generated for each click on an affiliate link.',
    example: 'If an affiliate generates $200 in commissions from 100 clicks, their EPC is $2.00.',
    misunderstanding: 'EPC helps affiliates determine which offers and campaigns are most profitable, allowing them to optimize their promotional efforts.',
    relatedTerms: ['affiliate-marketing', 'cpc', 'commission'],
  },
  {
    id: 'click-fraud',
    term: 'Click Fraud',
    category: 'Performance Marketing Terms',
    definition: 'The practice of illegitimately clicking on pay-per-click (PPC) ads to generate fraudulent charges for advertisers.',
    example: 'A competitor repeatedly clicks on your ads to deplete your advertising budget, or a publisher uses bots to click on ads on their own site to generate revenue.',
    misunderstanding: 'Ad platforms like Google have sophisticated systems to detect and refund invalid clicks, but some level of click fraud is an ongoing issue in the industry.',
    relatedTerms: ['ppc', 'ad-fraud', 'bot-traffic'],
  },
  {
    id: 'impression-share',
    term: 'Impression Share (IS)',
    category: 'Performance Marketing Terms',
    definition: 'A metric in search engine marketing (SEM) that represents the percentage of impressions your ads received out of the total number of impressions they were eligible to get.',
    example: 'If your ads were eligible to be shown 1,000 times but were only shown 700 times, your impression share is 70%.',
    misunderstanding: 'A low impression share can be due to a limited budget or a low ad rank. Improving your Quality Score and increasing your budget can help increase your impression share.',
    relatedTerms: ['sem', 'ad-rank', 'quality-score'],
  },
  {
    id: 'cost-per-install',
    term: 'Cost Per Install (CPI)',
    category: 'Performance Marketing Terms',
    definition: 'A pricing model in mobile advertising where advertisers pay each time a user installs their app as a direct result of an ad.',
    example: 'A mobile game company runs a campaign and pays $1.50 for every user who installs their game after seeing the ad.',
    misunderstanding: 'CPI is a common performance metric for mobile user acquisition campaigns, but it doesn\'t measure the quality or engagement of the users acquired.',
    relatedTerms: ['mobile-advertising', 'cpa', 'app-install-ads'],
  },
  {
    id: 'cost-per-engagement',
    term: 'Cost Per Engagement (CPE)',
    category: 'Performance Marketing Terms',
    definition: 'An advertising model where advertisers only pay when a user actively engages with their ad in a predefined way.',
    example: 'This could include playing a video, hovering over an ad for a certain amount of time, or interacting with a rich media unit.',
    misunderstanding: 'CPE ensures that advertisers are paying for interested users, not just passive impressions. It is a step beyond CPM.',
    relatedTerms: ['rich-media', 'cpm', 'interactive-advertising'],
  },
  {
    id: 'insertion-order-io',
    term: 'Insertion Order (IO)',
    category: 'Performance Marketing Terms',
    definition: 'A formal contract that specifies the details of an advertising campaign between an advertiser and a publisher.',
    example: 'An IO will list the campaign dates, the ad placements, the number of impressions or clicks being purchased, and the total cost.',
    misunderstanding: 'While still used for direct deals and traditional media, IOs are less common in the world of programmatic advertising, which relies on automated auctions.',
    relatedTerms: ['media-buying', 'direct-deal', 'programmatic-advertising'],
  },
  {
    id: 'ad-network',
    term: 'Ad Network',
    category: 'Performance Marketing Terms',
    definition: 'A company that connects advertisers to websites that want to host advertisements. The key function of an ad network is to aggregate ad space supply from publishers and match it with advertiser demand.',
    example: 'Google AdSense is a popular ad network that allows publishers to monetize their websites by displaying ads from Google\'s network of advertisers.',
    misunderstanding: 'Ad networks were the traditional way of buying and selling digital ads, but much of this is now done through more efficient programmatic ad exchanges.',
    relatedTerms: ['ad-exchange', 'programmatic-advertising', 'publisher'],
  },
  {
    id: 'media-mix-modeling-mmm',
    term: 'Media Mix Modeling (MMM)',
    category: 'Performance Marketing Terms',
    definition: 'A statistical analysis technique that uses historical data, such as sales and marketing spend, to estimate the impact of various marketing tactics on sales.',
    example: 'A large retail company uses MMM to determine how much of its sales uplift came from TV advertising versus digital advertising versus in-store promotions, allowing them to optimize their budget allocation.',
    misunderstanding: 'MMM is a top-down, macro-level analysis, as opposed to multi-touch attribution (MTA), which is a bottom-up, user-level analysis. Both have their place in marketing measurement.',
    relatedTerms: ['attribution-modeling', 'marketing-roi', 'statistical-analysis'],
  },
  {
    id: 'a-b-testing',
    term: 'A/B Testing',
    category: 'Performance Marketing Terms',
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
    category: 'Performance Marketing Terms',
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
    category: 'Performance Marketing Terms',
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
    category: 'Performance Marketing Terms',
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
    category: 'Performance Marketing Terms',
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
    category: 'Performance Marketing Terms',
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
    category: 'Performance Marketing Terms',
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
    category: 'Performance Marketing Terms',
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
    category: 'Performance Marketing Terms',
    definition: 'The rule, or set of rules, that determines how credit for sales and conversions is assigned to touchpoints in conversion paths.',
    example: 'A company might use a linear attribution model to give equal credit to a Facebook ad, a Google search, and a direct visit that all led to a sale.',
    misunderstanding: 'There is no single perfect attribution model. The best model depends on the business, its sales cycle, and the customer journey.',
    relatedTerms: ['multi-touch-attribution', 'first-touch-attribution', 'last-touch-attribution']
  },
  {
    id: 'first-touch-attribution',
    term: 'First-Touch Attribution',
    category: 'Performance Marketing Terms',
    definition: 'An attribution model where 100% of the credit for a conversion is given to the first marketing touchpoint a customer interacted with.',
    example: 'A customer first discovers a brand through a blog post and later makes a purchase. With first-touch attribution, the blog post gets all the credit for the sale.',
    misunderstanding: 'This model is simple but often overvalues top-of-funnel marketing efforts and ignores all subsequent interactions that were crucial to the conversion.',
    relatedTerms: ['attribution-modeling', 'last-touch-attribution', 'top-of-the-funnel']
  },
  {
    id: 'last-touch-attribution',
    term: 'Last-Touch Attribution',
    category: 'Performance Marketing Terms',
    definition: 'An attribution model where 100% of the credit for a conversion is given to the final marketing touchpoint before the conversion occurred.',
    example: 'A customer clicks a retargeting ad and immediately makes a purchase. With last-touch attribution, the retargeting ad gets all the credit.',
    misunderstanding: 'This is a common default model in many analytics platforms but it systematically undervalues all the marketing efforts that preceded the final click.',
    relatedTerms: ['attribution-modeling', 'first-touch-attribution', 'bottom-of-the-funnel']
  },
  {
    id: 'multi-touch-attribution',
    term: 'Multi-Touch Attribution',
    category: 'Performance Marketing Terms',
    definition: 'A category of attribution models that assigns credit for a conversion to multiple touchpoints along the customer journey.',
    example: 'Linear, time-decay, and U-shaped models are all types of multi-touch attribution, distributing credit across various interactions.',
    misunderstanding: 'Multi-touch attribution provides a more holistic and accurate view of marketing performance than single-touch models like first-touch or last-touch.',
    relatedTerms: ['attribution-modeling', 'linear-attribution', 'time-decay-attribution']
  },
  {
    id: 'linear-attribution',
    term: 'Linear Attribution',
    category: 'Performance Marketing Terms',
    definition: 'A multi-touch attribution model where each touchpoint in the conversion path shares equal credit for the conversion.',
    example: 'If a customer journey involved four touchpoints (social, email, paid search, direct), each would receive 25% of the credit for the sale.',
    misunderstanding: 'This model is simple and gives credit to all touchpoints, but it assumes all touchpoints are equally important, which may not be the case.',
    relatedTerms: ['multi-touch-attribution', 'time-decay-attribution', 'u-shaped-attribution']
  },
  {
    id: 'time-decay-attribution',
    term: 'Time-Decay Attribution',
    category: 'Performance Marketing Terms',
    definition: 'A multi-touch attribution model that gives more credit to touchpoints that occurred closer in time to the conversion.',
    example: 'A click on a retargeting ad an hour before purchase gets more credit than a click on a social media post two weeks earlier.',
    misunderstanding: 'This model is useful for businesses with longer sales cycles, as it acknowledges the importance of touchpoints that happen later in the consideration process.',
    relatedTerms: ['multi-touch-attribution', 'linear-attribution', 'sales-cycle']
  },
  {
    id: 'u-shaped-attribution',
    term: 'U-Shaped Attribution (Position-Based)',
    category: 'Performance Marketing Terms',
    definition: 'A multi-touch attribution model that assigns 40% of the credit to the first touchpoint, 40% to the last touchpoint, and distributes the remaining 20% evenly among the touchpoints in the middle.',
    example: 'This model gives significant weight to both the touchpoint that first introduced the customer and the one that ultimately closed the deal.',
    misunderstanding: 'The U-shaped model is a popular multi-touch model because it values both the lead generation and the conversion-assisting touchpoints.',
    relatedTerms: ['multi-touch-attribution', 'w-shaped-attribution', 'first-touch-attribution']
  },
  {
    id: 'customer-acquisition-cost',
    term: 'Customer Acquisition Cost (CAC)',
    category: 'Performance Marketing Terms',
    definition: 'The total cost of sales and marketing efforts required to acquire a new customer.',
    example: 'If a company spends $10,000 on marketing in a month and acquires 100 customers, the CAC is $100.',
    misunderstanding: 'CAC should be analyzed in relation to Customer Lifetime Value (LTV). A healthy business model requires that LTV is significantly higher than CAC.',
    relatedTerms: ['customer-lifetime-value', 'marketing-roi', 'payback-period']
  },
  {
    id: 'customer-lifetime-value',
    term: 'Customer Lifetime Value (CLV or LTV)',
    category: 'Performance Marketing Terms',
    definition: 'A prediction of the net profit attributed to the entire future relationship with a customer.',
    example: 'A subscription service with a $50/month fee and an average customer lifespan of 3 years has an LTV of $1800.',
    misunderstanding: 'LTV helps businesses make decisions about how much to invest in customer acquisition and retention. It is a critical metric for long-term profitability.',
    relatedTerms: ['customer-acquisition-cost', 'churn-rate', 'retention-rate']
  },
  {
    id: 'conversion-rate-optimization',
    term: 'Conversion Rate Optimization (CRO)',
    category: 'Performance Marketing Terms',
    definition: 'The systematic process of increasing the percentage of website visitors who take a desired action — be that filling out a form, becoming customers, or otherwise.',
    example: 'Using A/B testing, user feedback, and analytics to improve a landing page design to get more people to sign up for a newsletter.',
    misunderstanding: 'CRO is not just about making small tweaks. It is a data-driven process of understanding user behavior and improving the user experience to achieve business goals.',
    relatedTerms: ['a-b-testing', 'funnel-analysis', 'user-experience']
  },
  {
    id: 'statistical-significance',
    term: 'Statistical Significance',
    category: 'Performance Marketing Terms',
    definition: 'The likelihood that the difference in conversion rates between two versions in an A/B test is not due to random chance.',
    example: 'An A/B test result with 95% statistical significance means you can be 95% confident that the results are real and not just a random fluctuation.',
    misunderstanding: 'It is crucial to run tests until they reach statistical significance. Ending a test too early can lead to making decisions based on faulty data.',
    relatedTerms: ['a-b-testing', 'confidence-level', 'p-value']
  },
  {
    id: 'confidence-level',
    term: 'Confidence Level',
    category: 'Performance Marketing Terms',
    definition: 'In A/B testing, this is the probability that a winning variation is actually better than the original. It is another way of expressing statistical significance.',
    example: 'A 95% confidence level means there is a 5% chance that you are wrong about the winner (a false positive).',
    misunderstanding: 'Most businesses use a confidence level of 95% as the standard for declaring a winner in an A/B test.',
    relatedTerms: ['statistical-significance', 'a-b-testing', 'p-value']
  },
  {
    id: 'sample-size',
    term: 'Sample Size',
    category: 'Performance Marketing Terms',
    definition: 'The number of users or sessions included in an A/B test. A sufficient sample size is required to achieve statistical significance.',
    example: 'Using a sample size calculator to determine that a test needs at least 5,000 visitors per variation to confidently detect a 2% lift in conversion rate.',
    misunderstanding: 'Running a test on a small sample size (e.g., 100 visitors) is unlikely to produce statistically significant results.',
    relatedTerms: ['statistical-significance', 'a-b-testing', 'power-analysis']
  },
  {
    id: 'lift',
    term: 'Lift',
    category: 'Performance Marketing Terms',
    definition: 'The percentage increase in a specific metric (e.g., conversion rate) of a variation compared to the baseline in an A/B test.',
    example: 'If the original landing page has a 10% conversion rate and the new version has a 12% conversion rate, the lift is 20%.',
    misunderstanding: 'Lift is the primary measure of success in an A/B test, but it must be accompanied by statistical significance to be considered valid.',
    relatedTerms: ['a-b-testing', 'conversion-rate', 'relative-improvement']
  },
  {
    id: 'leading-indicator',
    term: 'Leading Indicator',
    category: 'Performance Marketing Terms',
    definition: 'A predictive metric that can forecast future success. It is a measure that changes before the business as a whole starts to follow a certain pattern or trend.',
    example: 'For a SaaS company, an increase in free trial sign-ups is a leading indicator of future revenue growth.',
    misunderstanding: 'Leading indicators are useful for proactive decision-making, as they can signal future outcomes. They are often contrasted with lagging indicators.',
    relatedTerms: ['lagging-indicator', 'kpi', 'predictive-analytics']
  },
  {
    id: 'lagging-indicator',
    term: 'Lagging Indicator',
    category: 'Performance Marketing Terms',
    definition: 'A metric that measures past performance and is only apparent after a trend has already occurred. It confirms a long-term trend.',
    example: 'Quarterly revenue is a lagging indicator because it tells you about past performance, not what will happen in the future.',
    misunderstanding: 'While lagging indicators are easy to measure, they are not useful for predicting future performance. A good dashboard includes a mix of both leading and lagging indicators.',
    relatedTerms: ['leading-indicator', 'kpi', 'historical-data']
  },
  {
    id: 'average-order-value',
    term: 'Average Order Value (AOV)',
    category: 'Performance Marketing Terms',
    definition: 'A metric that measures the average total of every order placed with a merchant over a defined period of time.',
    example: 'If an e-commerce store has $10,000 in revenue from 100 orders, its AOV is $100.',
    misunderstanding: 'Increasing AOV is a key strategy for growing revenue, often achieved through up-selling and cross-selling.',
    relatedTerms: ['customer-lifetime-value', 'revenue-per-customer', 'up-selling']
  },
  {
    id: 'return-on-ad-spend',
    term: 'Return on Ad Spend (ROAS)',
    category: 'Performance Marketing Terms',
    definition: 'A marketing metric that measures the amount of revenue earned for every dollar spent on advertising.',
    example: 'If a company spends $1,000 on Google Ads and generates $5,000 in revenue directly from those ads, the ROAS is 5x or 500%.',
    misunderstanding: 'ROAS is different from ROI. ROAS focuses specifically on the return from ad spend, while ROI considers all costs associated with the campaign.',
    relatedTerms: ['marketing-roi', 'cpa', 'ppc']
  },
  {
    id: 'utm-parameters',
    term: 'UTM Parameters',
    category: 'Performance Marketing Terms',
    definition: 'Tags added to the end of a URL to track the effectiveness of online marketing campaigns across traffic sources and publishing media.',
    example: 'A URL might have parameters like `utm_source=facebook`, `utm_medium=cpc`, and `utm_campaign=summer_sale` to track clicks from a specific Facebook ad.',
    misunderstanding: 'UTM parameters are the standard way to track campaign performance in analytics tools like Google Analytics.',
    relatedTerms: ['campaign-tracking', 'google-analytics', 'url-tagging']
  },
  {
    id: 'google-analytics',
    term: 'Google Analytics',
    category: 'Performance Marketing Terms',
    definition: 'A web analytics service offered by Google that tracks and reports website traffic.',
    example: 'Using Google Analytics to see how many users visit your site, where they come from (e.g., social, organic search), and which pages they visit.',
    misunderstanding: 'It is the most widely used web analytics service, providing a wealth of data about user behavior. The latest version is Google Analytics 4 (GA4).',
    relatedTerms: ['web-analytics', 'utm-parameters', 'bounce-rate']
  },
  {
    id: 'heatmap',
    term: 'Heatmap',
    category: 'Performance Marketing Terms',
    definition: 'A data visualization tool that uses a warm-to-cool color spectrum to show where users click, move their mouse, or scroll on a webpage.',
    example: 'A heatmap might show that users are frequently clicking on a non-clickable image, indicating a potential UX issue.',
    misunderstanding: 'Heatmaps are a powerful tool for understanding user behavior and identifying opportunities for conversion rate optimization.',
    relatedTerms: ['cro', 'user-behavior-analytics', 'scroll-map']
  },
  {
    id: 'session-recording',
    term: 'Session Recording',
    category: 'Performance Marketing Terms',
    definition: 'A tool that records the actions a user takes on a website, such as mouse movements, clicks, and scrolling. It allows you to watch a replay of their session.',
    example: 'Watching a session recording can reveal where a user got stuck or confused in the checkout process.',
    misunderstanding: 'Session recordings provide qualitative insights into the "why" behind user behavior, complementing the quantitative data from tools like Google Analytics.',
    relatedTerms: ['heatmap', 'user-experience', 'qualitative-data']
  },
  {
    id: 'north-star-metric',
    term: 'North Star Metric',
    category: 'Performance Marketing Terms',
    definition: 'The single metric that best captures the core value your product delivers to customers. It is a leading indicator of sustainable growth.',
    example: 'For Facebook, the North Star Metric might be "daily active users." For Airbnb, it might be "nights booked."',
    misunderstanding: 'The entire company should be aligned around improving the North Star Metric. It provides a single focus for growth efforts.',
    relatedTerms: ['kpi', 'leading-indicator', 'growth-hacking']
  },
  {
    id: 'payback-period',
    term: 'Payback Period',
    category: 'Performance Marketing Terms',
    definition: 'The length of time it takes to recover the cost of an investment, such as the cost to acquire a customer (CAC).',
    example: 'If your CAC is $300 and the customer pays you $50 per month, the payback period is 6 months.',
    misunderstanding: 'A shorter payback period is generally better, as it means you are recovering your marketing investment faster and can reinvest in further growth.',
    relatedTerms: ['customer-acquisition-cost', 'marketing-roi', 'profitability']
  },
  {
    id: 'benchmark',
    term: 'Benchmark',
    category: 'Performance Marketing Terms',
    definition: 'A standard or point of reference against which things may be compared or assessed.',
    example: 'Comparing your email open rate of 20% against the industry benchmark of 22% to see how you stack up against the competition.',
    misunderstanding: 'Benchmarks are useful for context, but it is more important to focus on improving your own metrics over time.',
    relatedTerms: ['kpi', 'competitive-analysis', 'industry-average']
  }
];
