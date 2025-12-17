import type { Term } from '../marketing-data';

export const marketingChannelsTerms: Term[] = [
  {
    id: 'content-marketing',
    term: 'Content Marketing',
    category: 'Marketing Channels Terms',
    definition:
      'A strategic marketing approach focused on creating and distributing valuable, relevant, and consistent content to attract and retain a clearly defined audience — and, ultimately, to drive profitable customer action.',
    example:
      'A company publishes blog posts, ebooks, infographics, and videos that provide helpful information to its target audience and establish them as an authority in their industry.',
    misunderstanding:
      'Content marketing is not just about creating content. It also involves promoting that content, measuring its effectiveness, and adapting the strategy based on the results.',
    relatedTerms: ['brand-storytelling', 'inbound-marketing', 'copywriting'],
  },
  {
    id: 'video-marketing',
    term: 'Video Marketing',
    category: 'Marketing Channels Terms',
    definition:
      "Using video to promote a company's products or services, build brand awareness, and engage with customers. It can be used on a variety of platforms, including YouTube, social media, and a company's website.",
    example:
      'A company creates product demos, explainer videos, customer testimonials, and behind-the-scenes footage to showcase their brand and connect with their audience.',
    misunderstanding:
      'Video marketing is not just about creating videos. It also involves optimizing those videos for search, promoting them on social media, and analyzing the results to improve performance.',
    relatedTerms: [
      'content-marketing',
      'youtube-marketing',
      'brand-storytelling',
    ],
  },
  {
    id: 'mobile-marketing',
    term: 'Mobile Marketing',
    category: 'Marketing Channels Terms',
    definition:
      'Any advertising activity that promotes products and services via mobile devices, such as smartphones and tablets. It includes SMS marketing, mobile app marketing, and mobile advertising.',
    example:
      'A company sends text message promotions to its customers, runs ads in mobile apps, and optimizes its website for mobile devices.',
    misunderstanding:
      'Mobile marketing is not just about reaching people on their mobile devices. It also involves creating a seamless and personalized experience that is optimized for the mobile environment.',
    relatedTerms: [
      'sms-marketing',
      'mobile-app-marketing',
      'location-based-marketing',
    ],
  },
  {
    id: 'sms-marketing',
    term: 'SMS Marketing',
    category: 'Marketing Channels Terms',
    definition:
      'Using text messages (SMS) to send promotional messages, alerts, and reminders to customers. It is a direct and immediate way to reach a mobile audience.',
    example:
      'A company sends a text message to its customers announcing a flash sale or reminding them of an upcoming appointment.',
    misunderstanding:
      'SMS marketing is not just about sending unsolicited text messages. It also involves obtaining permission from customers to send them messages, providing value with each message, and complying with regulations like TCPA.',
    relatedTerms: ['mobile-marketing', 'permission-marketing', 'push-notifications'],
  },
  {
    id: 'referral-marketing',
    term: 'Referral Marketing',
    category: 'Marketing Channels Terms',
    definition:
      'A method of promoting products or services to new customers through referrals, usually word of mouth. It leverages the trust and credibility of existing customers to acquire new customers.',
    example:
      'A company offers a reward to existing customers for referring new customers who make a purchase.',
    misunderstanding:
      'Referral marketing is not just about offering incentives. It also involves making it easy for customers to refer their friends, tracking the results of the program, and rewarding customers for their participation.',
    relatedTerms: [
      'word-of-mouth-marketing',
      'affiliate-marketing',
      'loyalty-program',
    ],
  },
  {
    id: 'event-marketing',
    term: 'Event Marketing',
    category: 'Marketing Channels Terms',
    definition:
      'Promoting a brand, product, or service through live events, such as conferences, trade shows, workshops, and parties. It provides an opportunity to engage with customers face-to-face and create a memorable experience.',
    example:
      'A company hosts a booth at a trade show to showcase their products, network with industry professionals, and generate leads.',
    misunderstanding:
      'Event marketing is not just about attending events. It also involves planning the event, promoting it, engaging with attendees, and following up with leads after the event.',
    relatedTerms: [
      'experiential-marketing',
      'trade-show-marketing',
      'conference-marketing',
    ],
  },
  {
    id: 'experiential-marketing',
    term: 'Experiential Marketing',
    category: 'Marketing Channels Terms',
    definition:
      'A marketing strategy that invites an audience to interact with a business in a real-world situation. It aims to create a memorable and emotional connection with the brand.',
    example:
      'A company sets up an interactive display in a public place that allows people to try out their product and share their experience on social media.',
    misunderstanding:
      'Experiential marketing is not just about creating an event. It also involves understanding the target audience, designing an experience that is relevant and engaging, and measuring the results of the campaign.',
    relatedTerms: [
      'event-marketing',
      'engagement-marketing',
      'brand-activation',
    ],
  },
  {
    id: 'public-relations',
    term: 'Public Relations (PR)',
    category: 'Marketing Channels Terms',
    definition:
      'The practice of managing and disseminating information from an individual or organization to the public in order to affect their perception.',
    example:
      'A company issues a press release to announce a new product launch or respond to a crisis situation.',
    misunderstanding:
      "Public relations is not just about getting media coverage. It also involves building relationships with journalists and other influencers, managing the company's reputation, and communicating with stakeholders.",
    relatedTerms: [
      'media-relations',
      'crisis-communication',
      'reputation-management',
    ],
  },
  {
    id: 'podcast-marketing',
    term: 'Podcast Marketing',
    category: 'Marketing Channels Terms',
    definition:
      "Utilizing podcasts as a marketing channel to promote a brand, product, or service. It can involve creating a company's own podcast, advertising on other podcasts, or being a guest on relevant podcasts.",
    example:
      'A company creates a podcast that provides valuable information to its target audience and subtly promotes their products or services.',
    misunderstanding:
      'Podcast marketing is not just about creating a podcast. It also involves promoting the podcast, engaging with listeners, and measuring the results of the campaign.',
    relatedTerms: [
      'content-marketing',
      'audio-marketing',
      'influencer-marketing',
    ],
  },
  {
    id: 'outbound-marketing',
    term: 'Outbound Marketing',
    category: 'Marketing Channels Terms',
    definition:
      'A traditional marketing approach that involves reaching out to potential customers through advertising, direct mail, telemarketing, and trade shows. It is often considered more interruptive than inbound marketing.',
    example:
      'A company runs television commercials, sends direct mail pieces, and makes cold calls to potential customers.',
    misunderstanding:
      'Outbound marketing is not necessarily ineffective. It can be effective for reaching a large audience quickly, but it is often more expensive and less targeted than inbound marketing.',
    relatedTerms: ['advertising', 'direct-mail-marketing', 'telemarketing'],
  },
  {
    id: 'direct-mail-marketing',
    term: 'Direct Mail Marketing',
    category: 'Marketing Channels Terms',
    definition:
      'Sending promotional materials to potential customers through the postal service. It can include postcards, letters, brochures, and catalogs.',
    example:
      'A company sends a postcard to homeowners in a specific neighborhood advertising their landscaping services.',
    misunderstanding:
      'Direct mail marketing is not just about sending out mail pieces. It also involves targeting the right audience, creating a compelling offer, and tracking the results of the campaign.',
    relatedTerms: [
      'outbound-marketing',
      'database-marketing',
      'personalized-marketing',
    ],
  },
  {
    id: 'telemarketing',
    term: 'Telemarketing',
    category: 'Marketing Channels Terms',
    definition:
      'Contacting potential customers by telephone to promote a product or service. It is often used to generate leads and close sales.',
    example:
      'A company calls potential customers to offer them a free trial of their software.',
    misunderstanding:
      'Telemarketing is not just about making cold calls. It also involves training sales representatives, targeting the right audience, and complying with regulations like the Do Not Call Registry.',
    relatedTerms: ['outbound-marketing', 'lead-generation', 'inside-sales'],
  },
  {
    id: 'personalized-marketing',
    term: 'Personalized Marketing',
    category: 'Marketing Channels Terms',
    definition:
      'A marketing strategy that involves tailoring marketing messages and experiences to individual customers based on their data and behavior.',
    example:
      "Sending personalized emails with product recommendations based on a customer's past purchases.",
    misunderstanding:
      "Personalized marketing is not just about using a customer's name in an email. It's about creating a truly relevant and valuable experience for each customer.",
    relatedTerms: ['digital-marketing', 'email-marketing', 'segmentation'],
  },
  {
    id: 'search-engine-optimization',
    term: 'Search Engine Optimization (SEO)',
    category: 'Marketing Channels Terms',
    definition:
      'The practice of optimizing a website to rank higher in search engine results pages (SERPs). It involves both on-page and off-page optimization techniques.',
    example:
      'A company optimizes its website with relevant keywords, high-quality content, and a mobile-friendly design to improve its organic search rankings.',
    misunderstanding:
      'SEO is not a one-time activity. It is an ongoing process that requires constant monitoring, testing, and adaptation to changes in search engine algorithms.',
    relatedTerms: ['keyword-research', 'on-page-seo', 'off-page-seo'],
  },
  {
    id: 'search-engine-marketing',
    term: 'Search Engine Marketing (SEM)',
    category: 'Marketing Channels Terms',
    definition:
      'A form of online advertising that involves promoting a website in search engine results pages (SERPs). It includes both paid advertising (PPC) and organic search (SEO).',
    example:
      'A company runs paid search ads on Google Ads to target users who are searching for specific products or services.',
    misunderstanding:
      'SEM encompasses both SEO and PPC. SEO focuses on organic rankings, while PPC involves paying for ad placements in search results.',
    relatedTerms: [
      'pay-per-click',
      'search-engine-optimization',
      'keyword-research',
    ],
  },
];
