
import type { Term } from '../marketing-data';

export const digitalMarketingTerms: Term[] = [
  {
    id: 'digital-marketing',
    term: 'Digital Marketing',
    category: 'Digital Marketing Terms',
    definition:
      'The component of marketing that uses the Internet and online based digital technologies such as desktop computers, mobile phones and other digital media and platforms to promote products and services.',
    example:
      "A company's digital marketing strategy might include a combination of SEO, social media marketing, email marketing, and online advertising.",
    misunderstanding:
      'Digital marketing is not a single tactic, but an umbrella term for a wide range of strategies and channels used to reach customers online.',
    relatedTerms: [
      'inbound-marketing',
      'outbound-marketing',
      'internet-marketing',
    ],
  },
  {
    id: 'social-media-marketing',
    term: 'Social Media Marketing (SMM)',
    category: 'Digital Marketing Terms',
    definition:
      'The use of social media platforms and websites to promote a product or service. It involves creating and sharing content on social media networks to achieve marketing and branding goals.',
    example:
      'A brand running a campaign on Instagram with sponsored posts, stories, and collaborations with influencers.',
    misunderstanding:
      'Effective SMM is not just about posting content. It involves a strategy that includes listening to your audience, analyzing data, and engaging in conversations.',
    relatedTerms: [
      'content-marketing',
      'influencer-marketing',
      'community-management',
    ],
  },
  {
    id: 'pay-per-click',
    term: 'Pay-Per-Click (PPC)',
    category: 'Digital Marketing Terms',
    definition:
      'An internet advertising model used to drive traffic to websites, in which an advertiser pays a publisher (typically a search engine or a website owner) when the ad is clicked.',
    example:
      'Running Google Ads, where you bid on keywords and pay a fee each time someone clicks on your ad in the search results.',
    misunderstanding:
      'PPC is not just for search engines. It also includes display advertising on websites and ads on social media platforms like Facebook.',
    relatedTerms: ['sem', 'cpc', 'google-ads'],
  },
  {
    id: 'cost-per-click',
    term: 'Cost Per Click (CPC)',
    category: 'Digital Marketing Terms',
    definition:
      'The actual price you pay for each click in your pay-per-click (PPC) marketing campaigns.',
    example:
      'If you spend $100 on a Google Ads campaign and receive 50 clicks, your average CPC is $2.00.',
    misunderstanding:
      'CPC is not a fixed price. It is determined by a bidding system and influenced by factors like your ad quality, keyword competition, and targeting.',
    relatedTerms: ['ppc', 'bid-strategy', 'quality-score'],
  },
  {
    id: 'cost-per-mille',
    term: 'Cost Per Mille (CPM)',
    category: 'Digital Marketing Terms',
    definition:
      'The cost an advertiser pays for one thousand views or impressions of an advertisement. "Mille" is Latin for thousand.',
    example:
      'If a website publisher charges $2.00 CPM, that means an advertiser must pay $2.00 for every 1,000 impressions of its ad. This model is common in brand awareness campaigns.',
    misunderstanding:
      'CPM is a pricing model focused on exposure, whereas CPC and CPA are focused on performance (clicks and conversions).',
    relatedTerms: ['impression', 'cpc', 'display-advertising'],
  },
  {
    id: 'impression',
    term: 'Impression',
    category: 'Digital Marketing Terms',
    definition:
      'A metric used in online advertising that refers to a single instance of an ad being displayed on a webpage. Each time an ad is shown, it counts as one impression.',
    example:
      'If an ad on a webpage is viewed by 1,000 people, it has generated 1,000 impressions.',
    misunderstanding:
      'An impression does not mean the user actually saw or engaged with the ad. Viewability is a metric that tries to measure whether an ad was actually seen.',
    relatedTerms: ['cpm', 'reach', 'viewability'],
  },
  {
    id: 'reach',
    term: 'Reach',
    category: 'Digital Marketing Terms',
    definition:
      'The total number of unique people who see your content or advertisement. It is a measure of the size of the audience you are communicating with.',
    example:
      'A Facebook post might have 10,000 impressions but only a reach of 6,000, meaning that on average, each unique person saw the post 1.67 times.',
    misunderstanding:
      'Reach is different from impressions. Impressions are the total number of times your content is displayed, while reach is the number of unique people who see it.',
    relatedTerms: ['impression', 'frequency', 'brand-awareness'],
  },
  {
    id: 'frequency',
    term: 'Frequency',
    category: 'Digital Marketing Terms',
    definition:
      'The average number of times a single person is exposed to your advertisement or content within a specific time period.',
    example:
      'If a campaign has 10,000 impressions and a reach of 2,000 people, the average frequency is 5.',
    misunderstanding:
      'Managing frequency is important. Too low, and the message may not sink in. Too high (ad fatigue), and it can become annoying and less effective.',
    relatedTerms: ['reach', 'ad-fatigue', 'media-planning'],
  },
  {
    id: 'ad-fatigue',
    term: 'Ad Fatigue',
    category: 'Digital Marketing Terms',
    definition:
      "The condition that occurs when an audience gets tired of seeing an ad, causing the ad's performance and click-through rates to decline.",
    example:
      'After seeing the same banner ad on a website for several weeks, a user starts to ignore it and is much less likely to click on it.',
    misunderstanding:
      'To combat ad fatigue, advertisers need to refresh their ad creative regularly, adjust their targeting, and manage the frequency of their campaigns.',
    relatedTerms: ['frequency', 'banner-blindness', 'ad-creative'],
  },
  {
    id: 'quality-score',
    term: 'Quality Score',
    category: 'Digital Marketing Terms',
    definition:
      'A diagnostic tool used by Google Ads and other PPC platforms to estimate the quality of your ads, keywords, and landing pages. A higher Quality Score can lead to lower prices and better ad positions.',
    example:
      'Google calculates your Quality Score on a scale of 1-10 based on expected click-through rate, ad relevance, and landing page experience.',
    misunderstanding:
      'Improving your Quality Score is one of the most effective ways to improve your PPC campaign performance and lower your costs.',
    relatedTerms: ['google-ads', 'ad-relevance', 'cpc'],
  },
  {
    id: 'viral-marketing',
    term: 'Viral Marketing',
    category: 'Digital Marketing Terms',
    definition:
      "A marketing technique that induces websites or users to pass on a marketing message to other sites or users, creating a potentially exponential growth in the message's visibility and effect.",
    example:
      'The "Ice Bucket Challenge" was a viral marketing campaign that spread rapidly across social media to raise awareness for ALS.',
    misunderstanding:
      'You cannot force something to "go viral." Viral campaigns are often organic and rely on creating highly shareable, entertaining, or emotionally resonant content.',
    relatedTerms: ['word-of-mouth-marketing', 'meme', 'social-sharing'],
  },
  {
    id: 'influencer-marketing',
    term: 'Influencer Marketing',
    category: 'Digital Marketing Terms',
    definition:
      'A form of social media marketing involving endorsements and product placement from influencers, people and organizations who have a purported expert level of knowledge or social influence in their field.',
    example:
      'A beauty brand pays an influencer with a large Instagram following to post a video tutorial using their new makeup palette.',
    misunderstanding:
      'Influencer marketing is not just about celebrity endorsements. Micro-influencers (with smaller, more niche audiences) can often have higher engagement rates and be more effective for certain campaigns.',
    relatedTerms: [
      'social-media-marketing',
      'brand-ambassador',
      'micro-influencer',
    ],
  },
  {
    id: 'user-generated-content',
    term: 'User-Generated Content (UGC)',
    category: 'Digital Marketing Terms',
    definition:
      'Any form of content—such as images, videos, text, and audio—that has been posted by users on online platforms such as social media and wikis.',
    example:
      "A brand encourages customers to post photos of themselves using the product with a specific hashtag. They then re-share the best photos on their own social media channels.",
    misunderstanding:
      'UGC is a powerful form of social proof because it is seen as more authentic and trustworthy than brand-created content.',
    relatedTerms: [
      'social-proof',
      'community-management',
      'hashtag-campaign',
    ],
  },
  {
    id: 'community-management',
    term: 'Community Management',
    category: 'Digital Marketing Terms',
    definition:
      'The process of building, growing, and managing an online community around a brand. This involves engaging with customers, fostering conversations, and providing support.',
    example:
      "A community manager for a video game company actively participates in the game's official subreddit and Discord server, answering questions and gathering feedback from players.",
    misunderstanding:
      'Community management is different from social media marketing. While SMM is about broadcasting a message, community management is about fostering relationships and two-way conversations.',
    relatedTerms: [
      'social-media-marketing',
      'brand-advocacy',
      'engagement-rate',
    ],
  },
  {
    id: 'engagement-rate',
    term: 'Engagement Rate',
    category: 'Digital Marketing Terms',
    definition:
      'A metric used to measure the level of interaction that a piece of content receives from an audience. It is calculated as the total number of interactions (likes, comments, shares) divided by the reach or number of followers.',
    example:
      'A post with 500 likes and 50 comments that reached 10,000 people has an engagement rate of 5.5%.',
    misunderstanding:
      'Engagement rate is often seen as a more important metric than just likes or followers, as it indicates how much your audience is actually interacting with your content.',
    relatedTerms: [
      'social-media-marketing',
      'community-management',
      'reach',
    ],
  },
  {
    id: 'cost-per-lead',
    term: 'Cost Per Lead (CPL)',
    category: 'Digital Marketing Terms',
    definition:
      "An online advertising pricing model where the advertiser pays for an explicit sign-up from a consumer interested in the advertiser's offer.",
    example:
      'If a company spends $500 on a campaign and gets 50 new newsletter subscribers from it, the CPL is $10.',
    misunderstanding:
      'CPL is a performance-based metric focused on lead generation, making it different from CPA (Cost Per Acquisition), which is focused on acquiring a paying customer.',
    relatedTerms: ['lead-generation', 'cpa', 'ppc'],
  },
  {
    id: 'cookie',
    term: 'Cookie',
    category: 'Digital Marketing Terms',
    definition:
      "A small piece of data stored on the user's computer by the web browser while browsing a website. Cookies are used for session management, personalization, and tracking.",
    example:
      'An e-commerce site uses a cookie to remember the items in your shopping cart. Ad networks use third-party cookies to track your browsing habits across different websites to show you relevant ads.',
    misunderstanding:
      'There is a major industry shift away from third-party cookies due to privacy concerns, which is significantly changing the landscape of digital advertising and tracking.',
    relatedTerms: ['retargeting', 'third-party-cookie', 'privacy'],
  },
  {
    id: 'pixel',
    term: 'Pixel',
    category: 'Digital Marketing Terms',
    definition:
      'A tiny, invisible 1x1 pixel image that is placed on a website to track user behavior, conversions, and website visits. When it loads, it triggers a call to a server to record the action.',
    example:
      'The Facebook (Meta) Pixel is a piece of code placed on a website that allows advertisers to track conversions from Facebook ads, optimize ads, and build targeted audiences for future ads.',
    misunderstanding:
      'Pixels are the backbone of retargeting campaigns and conversion tracking in digital advertising.',
    relatedTerms: ['retargeting', 'conversion-tracking', 'cookie'],
  },
  {
    id: 'programmatic-advertising',
    term: 'Programmatic Advertising',
    category: 'Digital Marketing Terms',
    definition:
      'The automated buying and selling of digital advertising space. It uses AI and real-time bidding (RTB) to purchase ad inventory, as opposed to the traditional process that involves human negotiations and manual insertion orders.',
    example:
      'An advertiser uses a Demand-Side Platform (DSP) to automatically bid on and purchase ad space on websites that their target audience visits.',
    misunderstanding:
      'Programmatic advertising allows for more efficient and targeted ad buying, but it can also be complex and requires careful management to avoid ad fraud and ensure brand safety.',
    relatedTerms: ['real-time-bidding', 'dsp', 'ad-exchange'],
  },
  {
    id: 'real-time-bidding',
    term: 'Real-Time Bidding (RTB)',
    category: 'Digital Marketing Terms',
    definition:
      'A method of buying and selling digital advertising in real-time, on a per-impression basis, in an instantaneous auction. It is a core component of programmatic advertising.',
    example:
      'When a user visits a website, an ad impression is put up for auction. Advertisers bid for that impression in milliseconds, and the winning ad is instantly displayed on the page.',
    misunderstanding:
      'RTB allows for highly targeted and efficient ad buying, as advertisers can decide on a per-impression basis whether to bid and how much to pay.',
    relatedTerms: ['programmatic-advertising', 'ad-exchange', 'dsp'],
  },
  {
    id: 'demand-side-platform',
    term: 'Demand-Side Platform (DSP)',
    category: 'Digital Marketing Terms',
    definition:
      'A software platform used by advertisers to buy advertising in an automated fashion. DSPs allow advertisers to manage their bids for ads and the pricing for the data that they are looking to target.',
    example:
      'An advertiser uses a DSP like Google Display & Video 360 or The Trade Desk to manage their programmatic ad campaigns across multiple ad exchanges.',
    misunderstanding:
      'A DSP is the buy-side of programmatic advertising, whereas a Supply-Side Platform (SSP) is used by publishers to sell their ad inventory.',
    relatedTerms: ['programmatic-advertising', 'rtb', 'ssp'],
  },
  {
    id: 'supply-side-platform',
    term: 'Supply-Side Platform (SSP)',
    category: 'Digital Marketing Terms',
    definition:
      'A software platform used by publishers to sell their advertising inventory in an automated fashion. SSPs are designed to maximize the prices their impressions sell at.',
    example:
      'A large news website uses an SSP to make its ad space available to multiple ad exchanges, DSPs, and networks at once, which increases competition and revenue.',
    misunderstanding:
      'An SSP is the sell-side of programmatic advertising, connecting publishers to ad exchanges and DSPs.',
    relatedTerms: ['programmatic-advertising', 'dsp', 'ad-exchange'],
  },
  {
    id: 'ad-exchange',
    term: 'Ad Exchange',
    category: 'Digital Marketing Terms',
    definition:
      'A digital marketplace that enables advertisers and publishers to buy and sell advertising space through real-time auctions.',
    example:
      'Google Ad Exchange is one of the largest ad exchanges, connecting a vast network of advertisers and publishers.',
    misunderstanding:
      'An ad exchange is like a stock exchange for advertising. It facilitates the buying and selling of ad inventory from multiple ad networks.',
    relatedTerms: ['programmatic-advertising', 'rtb', 'dsp'],
  },
  {
    id: 'native-advertising',
    term: 'Native Advertising',
    category: 'Digital Marketing Terms',
    definition:
      'A type of advertising that matches the form and function of the platform upon which it appears. It is designed to blend in with the surrounding content, making it look less like a traditional ad.',
    example:
      'A sponsored article on a news website that is written in the same style and format as the other articles on the site. Or a promoted tweet on Twitter that looks like a regular tweet.',
    misunderstanding:
      'For native advertising to be ethical, it must be clearly disclosed as "Sponsored" or "Promoted" content to avoid deceiving the reader.',
    relatedTerms: ['content-marketing', 'advertorial', 'sponsored-content'],
  },
  {
    id: 'geotargeting',
    term: 'Geotargeting',
    category: 'Digital Marketing Terms',
    definition:
      'The practice of delivering content or advertisements to a user based on their geographic location. This can be at the country, state, city, or even ZIP code level.',
    example:
      'A local restaurant runs Facebook ads that are only shown to users within a 5-mile radius of their location.',
    misunderstanding:
      'Geotargeting is a powerful tool for local businesses and for tailoring marketing messages to specific regions.',
    relatedTerms: ['local-seo', 'geofencing', 'location-based-marketing'],
  },
  {
    id: 'geofencing',
    term: 'Geofencing',
    category: 'Digital Marketing Terms',
    definition:
      'A location-based service in which an app or other software uses GPS, RFID, Wi-Fi or cellular data to trigger a pre-programmed action when a mobile device or RFID tag enters or exits a virtual boundary set up around a geographical location, known as a geofence.',
    example:
      "A retail store sets up a geofence around its location. When a customer who has the store's app enters the geofence, they receive a push notification with a special offer.",
    misunderstanding:
      "Geofencing is more precise than geotargeting and allows for real-time actions based on a user's movement into or out of a specific area.",
    relatedTerms: [
      'geotargeting',
      'location-based-marketing',
      'push-notification',
    ],
  },
  {
    id: 'conversion-tracking',
    term: 'Conversion Tracking',
    category: 'Digital Marketing Terms',
    definition:
      'The process of monitoring and recording the actions that users take on a website after clicking on an ad. A conversion is a desired action, such as a purchase or a form submission.',
    example:
      'Using a tracking pixel to record when a user who clicked a Google Ad completes a purchase on your website.',
    misunderstanding:
      'Conversion tracking is essential for measuring the ROI of advertising campaigns and for optimizing them for better performance.',
    relatedTerms: ['pixel', 'utm-parameters', 'google-analytics'],
  },
  {
    id: 'ad-creative',
    term: 'Ad Creative',
    category: 'Digital Marketing Terms',
    definition:
      'The visual and textual elements of an advertisement. This includes the images, videos, copy, and call-to-action used in the ad.',
    example:
      'An ad campaign might have multiple ad creatives to test which combination of images and headlines performs best.',
    misunderstanding:
      "The ad creative is a critical factor in an ad's success. Even with perfect targeting, a poor creative will result in poor performance.",
    relatedTerms: ['copywriting', 'a-b-testing', 'ad-fatigue'],
  },
  {
    id: 'bid-strategy',
    term: 'Bid Strategy',
    category: 'Digital Marketing Terms',
    definition:
      'The method used to bid for ad placements in a PPC auction. Different bid strategies are optimized for different goals, such as maximizing clicks, conversions, or visibility.',
    example:
      'In Google Ads, you can choose automated bid strategies like "Target CPA" (to get as many conversions as possible at a specific cost) or "Maximize Clicks" (to drive as much traffic as possible within a budget).',
    misunderstanding:
      'Choosing the right bid strategy is crucial for achieving your campaign goals. There is no single "best" strategy; it depends on your specific objectives.',
    relatedTerms: ['ppc', 'cpc', 'google-ads'],
  },
  {
    id: 'marketing-funnel',
    term: 'Marketing Funnel',
    category: 'Digital Marketing Terms',
    definition:
      'A visualization for understanding the process of turning leads into customers. It maps the theoretical customer journey from initial awareness to conversion.',
    example:
      'A common funnel model is Awareness, Interest, Desire, Action (AIDA). Marketers create different tactics for each stage to guide prospects through the funnel.',
    misunderstanding:
      'The marketing funnel is a useful model, but the real customer journey is often not linear. The flywheel model is a more modern, customer-centric alternative.',
    relatedTerms: ['buyer-s-journey', 'aida-model', 'flywheel-model'],
  },
  {
    id: 'social-listening',
    term: 'Social Listening',
    category: 'Digital Marketing Terms',
    definition:
      'The process of tracking conversations around specific phrases, words, or brands on social media and other online platforms, and then leveraging them to discover opportunities or create content for those audiences.',
    example:
      'A company uses a tool like Brand24 or Mention to monitor mentions of its brand name, competitors, and industry keywords to understand customer sentiment and identify trends.',
    misunderstanding:
      'Social listening is different from social media monitoring. Monitoring is about collecting data and tracking mentions, while listening is about analyzing that data to find actionable insights.',
    relatedTerms: [
      'community-management',
      'brand-monitoring',
      'sentiment-analysis',
    ],
  },
  {
    id: 'newsjacking',
    term: 'Newsjacking',
    category: 'Digital Marketing Terms',
    definition:
      'The art and science of injecting your ideas into a breaking news story to generate media coverage and social media engagement.',
    example:
      'During the 2013 Super Bowl blackout, Oreo tweeted "You can still dunk in the dark," which went viral and earned massive media attention.',
    misunderstanding:
      'Newsjacking requires speed, creativity, and relevance. If done poorly or insensitively, it can easily backfire and cause a PR crisis.',
    relatedTerms: ['real-time-marketing', 'viral-marketing', 'public-relations'],
  },
];

    