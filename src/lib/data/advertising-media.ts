import type { Term } from '../marketing-data';

export const advertisingMediaTerms: Term[] = [
  {
    id: 'above-the-fold',
    term: 'Above the Fold',
    category: 'Advertising & Media Terms',
    definition:
      'The section of a webpage that is visible without scrolling. The term originates from newspapers, where it referred to the content on the top half of the front page.',
    example:
      'Advertisers often prefer to have their ads placed "above the fold" to ensure maximum visibility.',
    misunderstanding:
      'While still a relevant concept, the importance of being "above the fold" has diminished somewhat, as users have become more accustomed to scrolling.',
    relatedTerms: ['user-experience', 'viewability', 'banner-blindness'],
  },
  {
    id: 'below-the-fold',
    term: 'Below the Fold',
    category: 'Advertising & Media Terms',
    definition:
      'The portion of a webpage that is only visible after a user scrolls down.',
    example:
      'Content or ads placed "below the fold" have lower visibility and may not be seen by all users.',
    misunderstanding:
      "Just because content is below the fold doesn't mean it won't be seen. Users will scroll if the content above the fold is engaging enough to make them want to see more.",
    relatedTerms: ['above-the-fold', 'user-engagement', 'scroll-depth'],
  },
  {
    id: 'viewability',
    term: 'Viewability',
    category: 'Advertising & Media Terms',
    definition:
      'A metric that measures whether a digital ad was actually seen by a user. According to the standard definition, an ad is considered "viewable" if at least 50% of its pixels are in view on the screen for at least one second.',
    example:
      'An ad that loads at the bottom of a page but is never scrolled into view by the user is not considered viewable.',
    misunderstanding:
      'Viewability is a critical metric for advertisers, as it ensures that they are only paying for ads that have a chance to be seen.',
    relatedTerms: ['impressions', 'above-the-fold', 'ad-fraud'],
  },
  {
    id: 'lookalike-audience',
    term: 'Lookalike Audience',
    category: 'Advertising & Media Terms',
    definition:
      "A way to reach new people who are likely to be interested in your business because they're similar to your best existing customers.",
    example:
      'A business can upload a list of its current customers to a platform like Facebook, which will then create a lookalike audience of users with similar demographics, interests, and behaviors.',
    misunderstanding:
      'Lookalike audiences are a powerful tool for customer acquisition, but their effectiveness depends on the quality and size of the source audience.',
    relatedTerms: ['target-audience', 'segmentation'],
  },
  {
    id: 'guerrilla-marketing',
    term: 'Guerrilla Marketing',
    category: 'Advertising & Media Terms',
    definition:
      'An advertising strategy that focuses on low-cost unconventional marketing tactics that yield maximum results. It is often used by small businesses to create buzz and generate awareness.',
    example:
      'A company places stickers or stencils in unexpected places, creates flash mobs, or organizes unusual events to attract attention and generate media coverage.',
    misunderstanding:
      'Guerrilla marketing is not just about being outrageous. It also involves understanding the target audience, creating a message that resonates with them, and executing the campaign in a way that is memorable and effective.',
    relatedTerms: ['viral-marketing', 'ambient-marketing', 'street-marketing'],
  },
  {
    id: 'display-advertising',
    term: 'Display Advertising',
    category: 'Advertising & Media Terms',
    definition:
      'A form of online advertising that uses banner ads, rich media ads, and other visual formats to promote a product or service on websites and apps.',
    example:
      'A company runs banner ads on a news website to promote their latest product.',
    misunderstanding:
      'Display advertising is not just about creating visually appealing ads. It also involves targeting the right audience, optimizing the ads for performance, and tracking the results of the campaign.',
    relatedTerms: ['banner-ads', 'rich-media-ads', 'programmatic-advertising'],
  },
  {
    id: 'social-media-ads',
    term: 'Social Media Ads',
    category: 'Advertising & Media Terms',
    definition:
      'A form of online advertising that appears on social media platforms, such as Facebook, Instagram, Twitter, and LinkedIn. It allows advertisers to target specific demographics, interests, and behaviors.',
    example:
      'A company runs Facebook ads to target users who are interested in their products or services.',
    misunderstanding:
      'Social media ads are not just about creating visually appealing ads. They also involve targeting the right audience, optimizing the ads for performance, and tracking the results of the campaign.',
    relatedTerms: [
      'social-media-marketing',
      'targeted-advertising',
      'influencer-marketing',
    ],
  },
  {
    id: 'targeted-advertising',
    term: 'Targeted Advertising',
    category: 'Advertising & Media Terms',
    definition:
      'A form of advertising that focuses on delivering ads to a specific audience based on their demographics, interests, and behavior.',
    example:
      'A company runs Facebook ads to target users who are interested in their products or services.',
    misunderstanding:
      "Targeted advertising is not just about delivering ads to a specific audience. It also involves understanding the user's intent and creating ads that are relevant and engaging.",
    relatedTerms: [
      'behavioral-advertising',
      'contextual-advertising',
      'programmatic-advertising',
    ],
  },
  {
    id: 'behavioral-advertising',
    term: 'Behavioral Advertising',
    category: 'Advertising & Media Terms',
    definition:
      "A form of targeted advertising that uses data about a user's online behavior to deliver ads that are relevant to their interests.",
    example:
      'A user visits a travel website and looks at flights to Hawaii. Later, they see ads for hotels and activities in Hawaii on other websites they visit.',
    misunderstanding:
      "Behavioral advertising is not just about tracking a user's online behavior. It also involves protecting the user's privacy and being transparent about how their data is being used.",
    relatedTerms: [
      'targeted-advertising',
      'contextual-advertising',
      'programmatic-advertising',
    ],
  },
  {
    id: 'media-planning',
    term: 'Media Planning',
    category: 'Advertising & Media Terms',
    definition:
      'The process of identifying and selecting media outlets — such as television, radio, print, and digital platforms — to place paid advertisements.',
    example:
      "A media planner for a new movie launch decides to allocate 60% of the budget to TV spots, 30% to YouTube pre-roll ads, and 10% to social media advertising.",
    misunderstanding:
      "It's not just about where to advertise, but also when and how often, in order to reach the target audience most effectively and within budget.",
    relatedTerms: ['media-buying', 'reach', 'frequency'],
  },
  {
    id: 'media-buying',
    term: 'Media Buying',
    category: 'Advertising & Media Terms',
    definition:
      'The process of purchasing advertising space from media outlets. This involves negotiating prices, managing budgets, and ensuring ads are displayed as planned.',
    example:
      "A media buyer negotiates with a magazine to purchase a full-page ad in their next issue, or uses a programmatic platform to buy digital ad space in real-time.",
    misunderstanding:
      'Media buying is the execution part of the media plan. While planning is strategic, buying is tactical and focuses on getting the best price and placement.',
    relatedTerms: ['media-planning', 'insertion-order', 'programmatic-advertising'],
  },
  {
    id: 'insertion-order',
    term: 'Insertion Order (IO)',
    category: 'Advertising & Media Terms',
    definition:
      'A formal contract signed by an advertiser and a publisher or media company that confirms the details of an advertising campaign.',
    example:
      'An IO will specify the campaign dates, the type and size of ads to be run, the total cost, and the number of impressions or clicks being purchased.',
    misunderstanding:
      'In the world of programmatic advertising, IOs are becoming less common for digital buys, but they are still standard practice for direct deals and traditional media like print and TV.',
    relatedTerms: ['media-buying', 'ad-campaign', 'direct-deal'],
  },
  {
    id: 'ad-server',
    term: 'Ad Server',
    category: 'Advertising & Media Terms',
    definition:
      'A web server that stores advertisements used in online marketing and delivers them to website visitors or users.',
    example:
      'Google Ad Manager is a popular ad server used by publishers to manage their ad inventory and serve ads on their websites.',
    misunderstanding:
      'Ad servers are not just for storing ads. They also provide tools for targeting, tracking, and reporting on ad performance, which is crucial for both advertisers and publishers.',
    relatedTerms: ['ad-inventory', 'programmatic-advertising', 'impression-tracking'],
  },
  {
    id: 'ad-inventory',
    term: 'Ad Inventory',
    category: 'Advertising & Media Terms',
    definition:
      'The total amount of ad space a publisher has available to sell to advertisers.',
    example:
      'A news website might have an inventory of 5 million banner ad impressions available per month across all its pages.',
    misunderstanding:
      'Not all inventory is created equal. Premium inventory (like on the homepage, above the fold) is sold at a higher price than remnant inventory.',
    relatedTerms: ['ad-server', 'remnant-inventory', 'premium-inventory'],
  },
  {
    id: 'rich-media',
    term: 'Rich Media',
    category: 'Advertising & Media Terms',
    definition:
      'A digital advertising term for an ad that includes advanced features like video, audio, or other elements that encourage viewers to interact and engage with the content.',
    example:
      'An expandable banner ad that starts as a standard size but can be expanded by the user to reveal a video or a mini-game.',
    misunderstanding:
      'Rich media ads have much higher engagement rates than static banner ads, but they are also more complex and expensive to produce.',
    relatedTerms: ['display-advertising', 'banner-ad', 'interactive-advertising'],
  },
  {
    id: 'out-of-home-advertising',
    term: 'Out-of-Home (OOH) Advertising',
    category: 'Advertising & Media Terms',
    definition:
      'Advertising that reaches consumers while they are outside their homes. This includes billboards, bus shelter ads, and ads in airports or shopping malls.',
    example:
      'A large digital billboard in Times Square advertising a new Broadway show.',
    misunderstanding:
      'OOH is a traditional form of advertising, but it is being modernized with digital billboards that can display dynamic content and be targeted by time of day.',
    relatedTerms: ['billboard-advertising', 'transit-advertising', 'place-based-media'],
  },
  {
    id: 'product-placement',
    term: 'Product Placement',
    category: 'Advertising & Media Terms',
    definition:
      'A form of advertising in which branded goods or services are placed in a conspicuous location in a movie, television show, or other media.',
    example:
      'A character in a movie is shown drinking a can of Coca-Cola, or driving a specific brand of car.',
    misunderstanding:
      'Effective product placement is subtle and feels natural to the story, rather than like a forced advertisement.',
    relatedTerms: ['branded-content', 'entertainment-marketing', 'subtle-advertising'],
  },
  {
    id: 'direct-response-advertising',
    term: 'Direct Response Advertising',
    category: 'Advertising & Media Terms',
    definition:
      'A type of advertising designed to elicit an instant response by encouraging prospects to take a specific action.',
    example:
      'An infomercial that urges viewers to "Call now!" and provides a phone number, or a web ad with a "Click here for a free trial" button.',
    misunderstanding:
      'Direct response is all about generating measurable results (like calls, clicks, or sales) immediately, whereas brand advertising is focused on long-term awareness.',
    relatedTerms: ['call-to-action', 'infomercial', 'performance-marketing'],
  },
  {
    id: 'banner-blindness',
    term: 'Banner Blindness',
    category: 'Advertising & Media Terms',
    definition:
      'A phenomenon in web usability where visitors to a website consciously or unconsciously ignore banner-like information.',
    example:
      'Users have become so accustomed to seeing banner ads on websites that their brains have learned to tune them out, leading to very low click-through rates.',
    misunderstanding:
      'To combat banner blindness, advertisers use techniques like native advertising and rich media to create ads that are more engaging and less intrusive.',
    relatedTerms: ['ad-fatigue', 'native-advertising', 'display-advertising'],
  },
  {
    id: 'advertorial',
    term: 'Advertorial',
    category: 'Advertising & Media Terms',
    definition:
      'An advertisement in the form of editorial content. It is designed to look and read like a regular article in a publication.',
    example:
      'A company pays a magazine to publish an article about the benefits of their new skincare product, written in the same style as the magazine\'s other articles.',
    misunderstanding:
      'To be ethical, advertorials must be clearly labeled as "Advertisement" or "Sponsored Content" to avoid misleading readers.',
    relatedTerms: ['native-advertising', 'sponsored-content', 'print-advertising'],
  },
  {
    id: 'contextual-advertising',
    term: 'Contextual Advertising',
    category: 'Advertising & Media Terms',
    definition:
      'A form of targeted advertising for advertisements appearing on websites or other media. The advertisements themselves are selected and served by automated systems based on the context of what a user is looking at.',
    example:
      'If you are reading an article about running shoes on a blog, you might see banner ads for Nike or Adidas.',
    misunderstanding:
      'Contextual advertising is different from behavioral advertising. It targets based on the content of the current page, not on the user\'s past browsing history.',
    relatedTerms: ['behavioral-advertising', 'targeted-advertising', 'keyword-targeting'],
  },
  {
    id: 'cost-per-acquisition',
    term: 'Cost Per Acquisition (CPA)',
    category: 'Advertising & Media Terms',
    definition:
      'A marketing metric that measures the total cost to acquire a single paying customer for a campaign or channel.',
    example:
      'If a company spends $1,000 on an ad campaign and gets 20 new customers, the CPA is $50.',
    misunderstanding:
      'CPA is a critical metric for performance marketing, as it directly measures the cost of generating revenue, unlike CPL (Cost Per Lead) which measures the cost of generating a non-paying lead.',
    relatedTerms: ['cost-per-lead', 'customer-acquisition-cost', 'performance-marketing'],
  },
  {
    id: 'retargeting',
    term: 'Retargeting (or Remarketing)',
    category: 'Advertising & Media Terms',
    definition:
      'A form of online advertising that targets users who have previously visited your website. It allows you to "follow" these users around the web and show them your ads on other sites.',
    example:
      'A user visits your website and looks at a specific product but doesn\'t buy it. Later, they see ads for that exact product on Facebook and other websites they visit.',
    misunderstanding:
      'Retargeting is a very effective way to re-engage interested prospects and bring them back to your site to complete a purchase. It relies on cookies or tracking pixels.',
    relatedTerms: ['behavioral-advertising', 'cookie', 'pixel'],
  },
  {
    id: 'sponsored-content',
    term: 'Sponsored Content',
    category: 'Advertising & Media Terms',
    definition:
      'Content created and paid for by a brand that is published on a third-party website or platform. It is a form of native advertising.',
    example:
      'A travel brand pays a popular travel blogger to write a post about their experience at one of the brand\'s resorts.',
    misunderstanding:
      'Like other forms of native advertising, sponsored content should be clearly disclosed to the audience to maintain transparency and trust.',
    relatedTerms: ['native-advertising', 'advertorial', 'influencer-marketing'],
  },
  {
    id: 'banner-ad',
    term: 'Banner Ad',
    category: 'Advertising & Media Terms',
    definition:
      'A form of online display advertising that involves embedding an advertisement into a web page. It is an image-based rather than text-based and is a popular form of online advertising.',
    example:
      'A rectangular graphic ad displayed at the top or side of a news website.',
    misunderstanding:
      'While often associated with low click-through rates due to banner blindness, banner ads can still be effective for brand awareness campaigns.',
    relatedTerms: ['display-advertising', 'rich-media', 'banner-blindness'],
  },
  {
    id: 'click-through-rate',
    term: 'Click-Through Rate (CTR)',
    category: 'Advertising & Media Terms',
    definition:
      'The percentage of people who see your ad (impressions) and then actually click on it.',
    example:
      'If an ad receives 1,000 impressions and gets 20 clicks, the CTR is 2%.',
    misunderstanding:
      'CTR is a key metric for measuring the performance of an ad creative and its targeting. A higher CTR generally indicates a more relevant and compelling ad.',
    relatedTerms: ['ppc', 'impression', 'conversion-rate'],
  },
  {
    id: 'conversion-rate',
    term: 'Conversion Rate',
    category: 'Advertising & Media Terms',
    definition:
      'The percentage of users who take a desired action. This can be anything from filling out a form to making a purchase.',
    example:
      'If a landing page gets 500 visitors and 50 of them sign up for a newsletter, the conversion rate is 10%.',
    misunderstanding:
      'Optimizing for a higher conversion rate is a key goal of performance marketing and is often achieved through A/B testing and improving the user experience.',
    relatedTerms: ['conversion-rate-optimization', 'call-to-action', 'click-through-rate'],
  },
  {
    id: 'pop-up-ad',
    term: 'Pop-Up Ad',
    category: 'Advertising & Media Terms',
    definition:
      'A form of online advertising on the World Wide Web. A pop-up is a graphical user interface (GUI) display area, usually a small window, that appears ("pops up") in the foreground of the visual interface.',
    example:
      'When you visit a website, a new window suddenly appears promoting a special offer.',
    misunderstanding:
      'Pop-up ads are widely considered intrusive and annoying by users, and most modern browsers have pop-up blockers enabled by default. Their effectiveness is highly debated.',
    relatedTerms: ['interstitial-ad', 'pop-under-ad', 'intrusive-advertising'],
  },
  {
    id: 'interstitial-ad',
    term: 'Interstitial Ad',
    category: 'Advertising & Media Terms',
    definition:
      'Full-screen ads that cover the interface of their host app or site. They are typically displayed at natural transition points, such as between activities or during the pause between levels in a game.',
    example:
      'While using a mobile app, a full-screen ad appears after you complete a level and before the next one starts.',
    misunderstanding:
      'While they can be effective due to their size, they can also be very disruptive to the user experience if not implemented carefully at appropriate moments.',
    relatedTerms: ['pop-up-ad', 'mobile-advertising', 'user-experience'],
  },
  {
    id: 'pre-roll-ad',
    term: 'Pre-roll Ad',
    category: 'Advertising & Media Terms',
    definition:
      'A promotional video message that plays before the content the user has selected to watch.',
    example:
      'The short, often skippable, video ad that you see before a YouTube video begins.',
    misunderstanding:
      'Pre-roll ads are a common form of video advertising. Their effectiveness depends on being short, engaging, and relevant to the audience.',
    relatedTerms: ['video-advertising', 'mid-roll-ad', 'post-roll-ad'],
  },
  {
    id: 'remnant-inventory',
    term: 'Remnant Inventory',
    category: 'Advertising & Media Terms',
    definition:
      'Advertising space that a publisher has been unable to sell directly. This inventory is often sold at a lower price through ad networks or exchanges.',
    example:
      'A publisher sells its premium homepage ad space directly to a major brand, and then sells the less valuable, lower-page ad inventory as remnant inventory on an ad exchange.',
    misunderstanding:
      'While cheaper, remnant inventory is often lower quality and may not provide the same level of targeting or performance as premium inventory.',
    relatedTerms: ['ad-inventory', 'premium-inventory', 'ad-exchange'],
  },
  {
    id: 'ad-fraud',
    term: 'Ad Fraud',
    category: 'Advertising & Media Terms',
    definition:
      'The deliberate practice of attempting to serve advertisements that have no potential of being viewed by a human user. This can be done through bots, ad stacking, or other malicious means.',
    example:
      'A fraudster creates a fake website with no human visitors and uses bots to generate thousands of fake clicks on the ads, charging advertisers for worthless traffic.',
    misunderstanding:
      'Ad fraud is a major problem in the digital advertising industry, costing advertisers billions of dollars each year. Advertisers use various tools and techniques to detect and prevent it.',
    relatedTerms: ['viewability', 'bot-traffic', 'click-fraud'],
  },
  {
    id: 'cost-per-view',
    term: 'Cost Per View (CPV)',
    category: 'Advertising & Media Terms',
    definition:
      'A bidding method for video campaigns where you pay for a view. A view is counted when a viewer watches 30 seconds of your video ad (or the duration if it\'s shorter than 30 seconds) or interacts with the ad, whichever comes first.',
    example:
      'On YouTube, you can use CPV bidding to pay only when someone shows interest in your video ad, rather than just for every impression.',
    misunderstanding:
      'CPV is a common pricing model for video advertising campaigns, especially on platforms like YouTube.',
    relatedTerms: ['video-advertising', 'youtube-ads', 'cpm'],
  },
  {
    id: 'brand-safety',
    term: 'Brand Safety',
    category: 'Advertising & Media Terms',
    definition:
      'A set of measures that aim to protect the image and reputation of brands from the negative or damaging influence of questionable or inappropriate content when advertising online.',
    example:
      'Ensuring that your company\'s ads do not appear next to hate speech, fake news, or other inappropriate content.',
    misunderstanding:
      'Brand safety is a major concern for advertisers in programmatic advertising, where ads are placed automatically across a vast network of websites. Advertisers use blacklists, whitelists, and third-party verification tools to ensure brand safety.',
    relatedTerms: ['programmatic-advertising', 'ad-placement', 'brand-reputation'],
  },
  {
    id: 'dynamic-creative-optimization',
    term: 'Dynamic Creative Optimization (DCO)',
    category: 'Advertising & Media Terms',
    definition:
      'A type of programmatic advertising that uses AI to create and serve personalized ads in real-time. It assembles ads from a library of different components (images, headlines, CTAs) based on user data.',
    example:
      'An e-commerce advertiser uses DCO to show a user an ad with the exact product they just viewed on the site, along with a personalized message and a dynamic price.',
    misunderstanding:
      'DCO is a sophisticated form of retargeting that automates the process of creating highly relevant ads for individual users, often leading to better performance.',
    relatedTerms: ['programmatic-advertising', 'ad-creative', 'personalization'],
  },
  {
    id: 'walled-garden',
    term: 'Walled Garden',
    category: 'Advertising & Media Terms',
    definition:
      'A closed ecosystem in which all operations are controlled by the ecosystem operator. In digital advertising, this refers to platforms that restrict the flow of data out to third parties.',
    example:
      'Google, Facebook (Meta), and Amazon are considered walled gardens. They have massive amounts of user data that they use for ad targeting, but they do not share that data with advertisers directly.',
    misunderstanding:
      'Advertising within a walled garden can be very effective due to the quality of the data, but it also makes it difficult to track users and attribute conversions across different platforms.',
    relatedTerms: ['first-party-data', 'data-privacy', 'attribution'],
  },
  {
    id: 'media-mix',
    term: 'Media Mix',
    category: 'Advertising & Media Terms',
    definition:
      'The combination of communication channels a business uses to meet its marketing objectives.',
    example:
      'A company\'s media mix might include a combination of social media advertising, search engine marketing, television commercials, and print ads.',
    misunderstanding:
      'The goal is to find the optimal media mix that reaches the target audience most effectively and generates the highest ROI.',
    relatedTerms: ['media-planning', 'marketing-mix', 'marketing-channels'],
  },
  {
    id: 'programmatic-direct',
    term: 'Programmatic Direct',
    category: 'Advertising & Media Terms',
    definition:
      'A way to automate direct ad buys. It allows advertisers to purchase a guaranteed number of impressions on specific publisher sites, but with the efficiency of programmatic technology.',
    example:
      'A brand uses a platform to directly purchase a block of ad inventory on a premium news site for a fixed price, without going through a real-time auction.',
    misunderstanding:
      'Programmatic direct offers the predictability of traditional direct deals with the automation of programmatic, but typically at a higher, fixed price (CPM) than RTB auctions.',
    relatedTerms: ['programmatic-advertising', 'direct-deal', 'real-time-bidding'],
  }
];
