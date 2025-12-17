import type { Term } from '../marketing-data';

export const inboundMarketingTerms: Term[] = [
  {
    id: 'inbound-marketing-funnel',
    term: 'Inbound Marketing Funnel',
    category: 'Inbound Marketing Terms',
    definition:
      "A visual representation of the customer's journey through the inbound marketing process. It typically includes the stages of attract, convert, close, and delight.",
    example:
      'A company uses the inbound marketing funnel to attract visitors to their website with blog posts and social media, convert them into leads with lead magnets and landing pages, close them into customers with sales emails and demos, and delight them into promoters with customer service and loyalty programs.',
    misunderstanding:
      'The inbound marketing funnel is not just a linear process. Customers can enter and exit the funnel at different stages, and they can move back and forth between stages.',
    relatedTerms: ['inbound-marketing', 'customer-journey', 'sales-funnel'],
  },
  {
    id: 'content-optimization',
    term: 'Content Optimization',
    category: 'Inbound Marketing Terms',
    definition:
      'The process of improving the quality and relevance of content to attract more visitors and generate more leads. It involves optimizing content for search engines, social media, and user engagement.',
    example:
      'A company optimizes its blog posts with relevant keywords, high-quality images, and a clear call to action.',
    misunderstanding:
      'Content optimization is not just about improving search engine rankings. It is about creating content that is valuable and engaging for the target audience.',
    relatedTerms: [
      'inbound-marketing',
      'search-engine-optimization',
      'content-marketing',
    ],
  },
  {
    id: 'inbound-marketing',
    term: 'Inbound Marketing',
    category: 'Inbound Marketing Terms',
    definition:
      'A marketing methodology that focuses on attracting customers by creating valuable content and experiences tailored to them. It forms connections they are looking for and solves problems they already have.',
    example:
      'Instead of using television ads, a company creates helpful blog posts and YouTube tutorials that their target audience finds through search engines. This builds trust and attracts qualified leads.',
    misunderstanding:
      "Inbound marketing is the opposite of outbound marketing, which interrupts your audience with content they don't always want. Inbound marketing is about earning attention, not buying it.",
    relatedTerms: ['content-marketing', 'seo', 'permission-marketing'],
  },
  {
    id: 'permission-marketing',
    term: 'Permission Marketing',
    category: 'Inbound Marketing Terms',
    definition:
      'The privilege (not the right) of delivering anticipated, personal and relevant messages to people who actually want to get them. It recognizes the new power of the best consumers to ignore marketing.',
    example:
      'A user subscribes to an email newsletter, giving the company permission to send them regular updates and promotions. This is more effective than sending unsolicited "spam" emails.',
    misunderstanding:
      "This concept, popularized by Seth Godin, is a cornerstone of inbound marketing. It's about building a relationship with customers who have opted-in, rather than interrupting strangers.",
    relatedTerms: ['inbound-marketing', 'email-marketing', 'opt-in'],
  },
  {
    id: 'flywheel-model',
    term: 'Flywheel Model',
    category: 'Inbound Marketing Terms',
    definition:
      'A model for business growth that focuses on using the momentum of happy customers to drive referrals and repeat sales. It replaces the traditional funnel model.',
    example:
      'The model has three stages: Attract, Engage, and Delight. By delighting customers, a company turns them into promoters who help attract new customers, creating a self-sustaining "flywheel" of growth.',
    misunderstanding:
      'Unlike a funnel where customers are an output, in the flywheel model, customers are an input. The focus is on reducing friction and increasing force in each stage to spin the flywheel faster.',
    relatedTerms: [
      'customer-centric',
      'word-of-mouth-marketing',
      'customer-delight',
    ],
  },
  {
    id: 'marketing-qualified-lead',
    term: 'Marketing Qualified Lead (MQL)',
    category: 'Inbound Marketing Terms',
    definition:
      "A lead who has indicated they're more interested than other leads, but isn't quite ready to commit. They have engaged with your marketing efforts but are not yet ready for a sales call.",
    example:
      'Someone who downloads an ebook or attends a webinar is typically considered an MQL. They are interested in learning more but haven\'t expressed a desire to buy yet.',
    misunderstanding:
      'The definition of an MQL is unique to each company and should be agreed upon by both marketing and sales teams to ensure a smooth handoff.',
    relatedTerms: [
      'sales-qualified-lead',
      'lead-scoring',
      'lead-nurturing',
    ],
  },
  {
    id: 'sales-qualified-lead',
    term: 'Sales Qualified Lead (SQL)',
    category: 'Inbound Marketing Terms',
    definition:
      'A prospective customer that has been researched and vetted — first by marketing, and then by sales — and is deemed ready for the next stage in the sales process.',
    example:
      'An MQL who fills out a "Contact Sales" or "Get a Demo" form is typically elevated to an SQL, as they have explicitly raised their hand to speak with the sales team.',
    misunderstanding:
      'The transition from MQL to SQL is a critical step in the sales funnel. A clear process and definition are key to preventing friction between marketing and sales.',
    relatedTerms: [
      'marketing-qualified-lead',
      'sales-funnel',
      'bottom-of-the-funnel',
    ],
  },
  {
    id: 'top-of-the-funnel',
    term: 'Top of the Funnel (TOFU)',
    category: 'Inbound Marketing Terms',
    definition:
      "The first stage of the buyer's journey. At this stage, prospects are experiencing and expressing symptoms of a problem or opportunity. They are doing educational research to more clearly understand, frame, and name their problem.",
    example:
      'Content for the TOFU stage is typically educational and not promotional. Examples include blog posts, social media updates, infographics, and ebooks.',
    misunderstanding:
      'The goal at this stage is not to sell, but to attract and educate a wide audience, and to be a helpful resource.',
    relatedTerms: [
      'middle-of-the-funnel',
      'bottom-of-the-funnel',
      'buyer-s-journey',
    ],
  },
  {
    id: 'middle-of-the-funnel',
    term: 'Middle of the Funnel (MOFU)',
    category: 'Inbound Marketing Terms',
    definition:
      "The second stage of the buyer's journey. At this stage, prospects have now clearly defined and given a name to their problem or opportunity. They are committed to researching and understanding all of the available approaches or methods to solving the defined problem.",
    example:
      'Content for the MOFU stage is designed to convert visitors into leads. Examples include case studies, expert guides, webinars, and comparison white papers.',
    misunderstanding:
      'At this stage, you are helping the prospect evaluate different solutions. The goal is to position your solution as the best choice.',
    relatedTerms: [
      'top-of-the-funnel',
      'bottom-of-the-funnel',
      'lead-nurturing',
    ],
  },
  {
    id: 'bottom-of-the-funnel',
    term: 'Bottom of the Funnel (BOFU)',
    category: 'Inbound Marketing Terms',
    definition:
      "The final stage of the buyer's journey. At this stage, prospects have already decided on their solution strategy, method, or approach. They are compiling a list of available vendors and are trying to trim that list down to make a final purchase decision.",
    example:
      'Content for the BOFU stage is focused on closing the deal. Examples include demos, free trials, customer testimonials, and consultations.',
    misunderstanding:
      'At this stage, the prospect is ready to buy. The goal is to prove why your company is the best choice and to make the purchase process as easy as possible.',
    relatedTerms: [
      'top-of-the-funnel',
      'middle-of-the-funnel',
      'sales-qualified-lead',
    ],
  },
  {
    id: 'lead-magnet',
    term: 'Lead Magnet',
    category: 'Inbound Marketing Terms',
    definition:
      'An irresistible bribe offering a specific chunk of value to a prospect in exchange for their contact information.',
    example:
      'A free ebook, a checklist, a template, a webinar, or a free course are all common types of lead magnets.',
    misunderstanding:
      'A lead magnet must solve a specific problem for a specific audience. It should be instantly accessible and provide immediate value.',
    relatedTerms: ['lead-generation', 'content-offer', 'opt-in-form'],
  },
  {
    id: 'landing-page',
    term: 'Landing Page',
    category: 'Inbound Marketing Terms',
    definition:
      'A standalone web page, created specifically for a marketing or advertising campaign. It’s where a visitor "lands" after they click on a link in an email, or ads from Google, Bing, YouTube, Facebook, Instagram, Twitter, or similar places on the web.',
    example:
      'A page designed solely for users to download an ebook, with a form to capture their name and email. It typically has no other navigation to distract the user.',
    misunderstanding:
      'A landing page is not the same as a homepage. It has one specific goal and one call to action, whereas a homepage has many.',
    relatedTerms: [
      'call-to-action',
      'conversion-rate-optimization',
      'squeeze-page',
    ],
  },
  {
    id: 'thank-you-page',
    term: 'Thank You Page',
    category: 'Inbound Marketing Terms',
    definition:
      'The page a user is redirected to after they have successfully completed a form on a landing page. It is a critical, often-overlooked, part of the conversion process.',
    example:
      'After a user signs up for a webinar, the thank you page confirms their registration, provides details about the event, and might suggest they follow the brand on social media.',
    misunderstanding:
      "A thank you page is not just a confirmation. It's an opportunity to move the new lead further down the funnel by providing additional calls-to-action, like sharing the offer or downloading another resource.",
    relatedTerms: ['landing-page', 'call-to-action', 'conversion-path'],
  },
  {
    id: 'content-calendar',
    term: 'Content Calendar',
    category: 'Inbound Marketing Terms',
    definition:
      'A schedule that details when and where you plan to publish upcoming content. It helps you plan your content in advance and ensure it aligns with your marketing goals.',
    example:
      'A content calendar might be a spreadsheet or a tool like Trello, outlining blog post topics, authors, due dates, publish dates, and promotion channels for the next quarter.',
    misunderstanding:
      'A content calendar is not just a schedule. It is a strategic tool for planning a cohesive content strategy that supports your marketing campaigns and goals.',
    relatedTerms: ['content-strategy', 'editorial-calendar', 'content-planning'],
  },
  {
    id: 'content-upgrade',
    term: 'Content Upgrade',
    category: 'Inbound Marketing Terms',
    definition:
      'A specific lead magnet that is created to be highly relevant to a particular piece of content, such as a blog post. It is an "upgrade" to the content the user is already consuming.',
    example:
      'A blog post about "10 Tips for Better Email Subject Lines" might offer a content upgrade of a "Subject Line Checklist" or a "Cheat Sheet of 50 High-Converting Subject Lines".',
    misunderstanding:
      "Content upgrades have very high conversion rates because they are perfectly targeted to the user's current interest. They are a powerful lead generation tactic.",
    relatedTerms: ['lead-magnet', 'blogging', 'lead-generation'],
  },
  {
    id: 'gated-content',
    term: 'Gated Content',
    category: 'Inbound Marketing Terms',
    definition:
      'Online content that is hidden behind a form and requires the user to provide their contact information (typically name and email) to access it.',
    example: 'Ebooks, white papers, and webinars are often "gated" to generate leads.',
    misunderstanding:
      "Gating content is a trade-off. It allows you to generate leads, but it also creates friction and reduces the number of people who will see the content. Content should only be gated if the value it provides is worth the \"cost\" of the user's information.",
    relatedTerms: ['lead-magnet', 'ungated-content', 'lead-generation'],
  },
  {
    id: 'ungated-content',
    term: 'Ungated Content',
    category: 'Inbound Marketing Terms',
    definition:
      'Content that is freely available to anyone without requiring them to provide any personal information.',
    example:
      'Blog posts, infographics, and publicly available videos are forms of ungated content.',
    misunderstanding:
      'Ungated content is excellent for building brand awareness, driving traffic, and building trust with a wide audience. The goal is reach, not lead generation.',
    relatedTerms: ['gated-content', 'brand-awareness', 'top-of-the-funnel'],
  },
  {
    id: 'pillar-page',
    term: 'Pillar Page',
    category: 'Inbound Marketing Terms',
    definition:
      'A comprehensive resource page that covers a broad topic in-depth. It links out to more detailed "cluster" pages on specific subtopics, and those cluster pages link back to the pillar page.',
    example:
      'A marketing software company might create a pillar page on "Social Media Marketing," which then links out to cluster pages on "Instagram Marketing," "Facebook Ads," and "Social Media Analytics."',
    misunderstanding:
      'This "topic cluster" model is a modern SEO strategy. It signals to search engines that you are an authority on a topic, which can improve your ranking for all the related keywords.',
    relatedTerms: ['topic-cluster', 'content-strategy', 'seo'],
  },
  {
    id: 'topic-cluster',
    term: 'Topic Cluster',
    category: 'Inbound Marketing Terms',
    definition:
      'A content strategy model where a central "pillar" page acts as the main hub of content for a broad topic, and multiple "cluster" content pages, which are related to that same topic, link back to the pillar page and to each other.',
    example:
      'A pillar page on "Content Marketing" is supported by cluster content like "How to Write a Blog Post," "What is SEO," and "Content Promotion Strategies."',
    misunderstanding:
      'This model organizes your site architecture in a more deliberate way, making it easier for search engines to crawl and understand the relationship between your content.',
    relatedTerms: ['pillar-page', 'seo-strategy', 'content-architecture'],
  },
  {
    id: 'customer-advocacy',
    term: 'Customer Advocacy',
    category: 'Inbound Marketing Terms',
    definition:
      'A specialized form of customer service in which companies focus on what is best for the customer. It is a step beyond regular customer service, aiming to create "advocates" for the brand.',
    example:
      'A company proactively reaches out to a customer to let them know about a new feature that will help them, or goes above and beyond to solve a problem, turning a frustrated customer into a loyal fan.',
    misunderstanding:
      'Customer advocacy is the core of the "Delight" stage of the inbound methodology. It is the key to creating a self-sustaining flywheel of growth.',
    relatedTerms: [
      'brand-advocate',
      'customer-delight',
      'net-promoter-score',
    ],
  },
  {
    id: 'conversational-marketing',
    term: 'Conversational Marketing',
    category: 'Inbound Marketing Terms',
    definition:
      'A one-to-one approach to marketing that businesses use to shorten their sales cycle, learn about their customers, and create a more human buying experience. It focuses on real-time conversations.',
    example:
      'Using live chat on a website to answer visitor questions in real-time, or using chatbots to qualify leads and book meetings.',
    misunderstanding:
      'The goal of conversational marketing is to meet the customer where they are and engage with them on their terms, rather than forcing them through a rigid funnel.',
    relatedTerms: ['chatbot', 'live-chat', 'real-time-marketing'],
  },
  {
    id: 'contextual-marketing',
    term: 'Contextual Marketing',
    category: 'Inbound Marketing Terms',
    definition:
      'The practice of delivering targeted, personalized content to users based on their context, such as who they are, where they are, and what they are doing.',
    example:
      'A website showing different calls-to-action based on whether the visitor is a new user, a returning customer, or a lead from a specific industry.',
    misunderstanding:
      'Contextual marketing is about being relevant. It uses data to provide a more helpful and personalized experience for the user.',
    relatedTerms: [
      'personalization',
      'behavioral-targeting',
      'marketing-automation',
    ],
  },
  {
    id: 'responsive-design',
    term: 'Responsive Design',
    category: 'Inbound Marketing Terms',
    definition:
      'A web design approach that makes web pages render well on a variety of devices and window or screen sizes. Content, design and performance are necessary across all devices to ensure usability and satisfaction.',
    example:
      'A website that automatically adjusts its layout, images, and navigation to look great and be easy to use on a desktop computer, a tablet, and a smartphone.',
    misunderstanding:
      'Responsive design is no longer a "nice to have." It is a necessity for modern websites, as a significant portion of web traffic comes from mobile devices. It is also a key Google ranking factor.',
    relatedTerms: ['mobile-first-design', 'user-experience', 'web-development'],
  },
  {
    id: 'aida-model',
    term: 'AIDA Model',
    category: 'Inbound Marketing Terms',
    definition:
      'A classic marketing model that describes the steps a customer goes through in the process of purchasing a product. The acronym stands for Attention, Interest, Desire, and Action.',
    example:
      "A blog post headline grabs the reader's Attention. The introduction builds their Interest. The body of the post creates Desire for the solution. The call-to-action encourages them to take Action.",
    misunderstanding:
      'While a foundational model, it is a simplified, linear representation of the customer journey, which is often more complex in reality.',
    relatedTerms: [
      'buyer-s-journey',
      'marketing-funnel',
      'copywriting-formulas',
    ],
  },
  {
    id: 'call-to-action',
    term: 'Call to Action (CTA)',
    category: 'Inbound Marketing Terms',
    definition:
      'A prompt on a website that tells the user to take some specified action. A CTA is typically written as a command or action phrase, such as ‘Sign Up’ or ‘Buy Now’ and generally takes the form of a button or hyperlink.',
    example:
      'On a landing page for an ebook, the CTA button would say "Download Your Free Ebook Now".',
    misunderstanding:
      'An effective CTA is clear, concise, and action-oriented. Its design and placement are critical for conversion rate optimization.',
    relatedTerms: [
      'landing-page',
      'conversion-rate-optimization',
      'button-copy',
    ],
  },
  {
    id: 'squeeze-page',
    term: 'Squeeze Page',
    category: 'Inbound Marketing Terms',
    definition:
      'A type of landing page designed with a single goal in mind: to collect email addresses. It "squeezes" the visitor for their email.',
    example:
      'A very simple page with a compelling headline, a brief description of a lead magnet, and a form to enter an email address. There are no other links or navigation to distract the user.',
    misunderstanding:
      'Squeeze pages are a highly focused type of landing page used for lead generation at the top of the funnel.',
    relatedTerms: ['landing-page', 'opt-in-form', 'lead-generation'],
  },
  {
    id: 'buyer-s-journey',
    term: "Buyer's Journey",
    category: 'Inbound Marketing Terms',
    definition:
      'The active research process a potential buyer goes through leading up to a purchase. It typically has three stages: Awareness, Consideration, and Decision.',
    example:
      'Awareness: "My back hurts." Consideration: "Should I get a new mattress or a new office chair?" Decision: "Which brand of ergonomic office chair is best for me?"',
    misunderstanding:
      "Inbound marketing is about creating content that maps to each stage of the buyer's journey, guiding the prospect from problem to solution.",
    relatedTerms: [
      'marketing-funnel',
      'customer-journey-map',
      'tofu-mofu-bofu',
    ],
  },
  {
    id: 'customer-centric',
    term: 'Customer-Centric',
    category: 'Inbound Marketing Terms',
    definition:
      'An approach to doing business that focuses on providing a positive customer experience before and after the sale in order to drive repeat business, customer loyalty and profits.',
    example:
      'A customer-centric company makes all of its decisions with the customer in mind, from product development to marketing to customer service.',
    misunderstanding:
      'Being customer-centric is not just about good customer service. It is a company-wide philosophy that puts the customer at the center of everything.',
    relatedTerms: ['flywheel-model', 'customer-experience', 'customer-delight'],
  },
  {
    id: 'opt-in-form',
    term: 'Opt-in Form',
    category: 'Inbound Marketing Terms',
    definition:
      'A form on a website where users can sign up to receive communications from a brand, such as an email newsletter.',
    example:
      'A form in the sidebar of a blog that says "Join our newsletter for weekly marketing tips."',
    misunderstanding:
      'The design and copy of an opt-in form have a major impact on its conversion rate. It should clearly communicate the value of subscribing.',
    relatedTerms: ['lead-generation', 'squeeze-page', 'double-opt-in'],
  },
  {
    id: 'keyword',
    term: 'Keyword',
    category: 'Inbound Marketing Terms',
    definition:
      'A word or phrase that users type into search engines to find information. Keywords are the foundation of search engine optimization (SEO) and search engine marketing (SEM).',
    example:
      '"How to bake a chocolate cake" is a long-tail keyword. "Cake" is a short-tail keyword.',
    misunderstanding:
      "Keywords are not just single words. They are often phrases (long-tail keywords) that reveal the user's specific intent.",
    relatedTerms: ['seo', 'keyword-research', 'long-tail-keyword'],
  },
  {
    id: 'long-tail-keyword',
    term: 'Long-tail Keyword',
    category: 'Inbound Marketing Terms',
    definition:
      'A longer, more specific keyword phrase that visitors are more likely to use when they’re closer to a point-of-purchase or when they\'re using voice search. They are typically three or more words long.',
    example:
      '"Best noise-cancelling headphones for frequent flyers" is a long-tail keyword. It is much more specific than "headphones."',
    misunderstanding:
      'While long-tail keywords have lower search volume individually, in aggregate they make up the majority of searches. They are also less competitive and often have higher conversion rates because the user intent is more specific.',
    relatedTerms: ['keyword', 'keyword-research', 'search-intent'],
  },
  {
    id: 'search-intent',
    term: 'Search Intent',
    category: 'Inbound Marketing Terms',
    definition:
      'The "why" behind a search query. It is the goal a user has in mind when they type a query into a search engine.',
    example:
      'There are four main types of search intent: Informational (know), Navigational (go), Transactional (do), and Commercial Investigation (investigate).',
    misunderstanding:
      'Understanding search intent is critical for creating content that matches what the user is looking for, which is a key factor in SEO success.',
    relatedTerms: ['keyword-research', 'seo', 'user-intent'],
  },
  {
    id: 'content-strategy',
    term: 'Content Strategy',
    category: 'Inbound Marketing Terms',
    definition:
      'The high-level planning, execution, and management of content. It encompasses not just what content you will create, but why you are creating it, who you are creating it for, and how you will measure its success.',
    example:
      'A content strategy would define the target audience, the key topics to cover, the content formats to use (blog, video, podcast), the channels for distribution, and the KPIs to track.',
    misunderstanding:
      'Content strategy is different from a content plan or content calendar. The strategy is the "why," while the plan is the "what, where, and when."',
    relatedTerms: ['content-marketing', 'content-calendar', 'pillar-page'],
  },
  {
    id: 'editorial-calendar',
    term: 'Editorial Calendar',
    category: 'Inbound Marketing Terms',
    definition:
      'A visual workflow that helps a team of content creators schedule their work on a daily, weekly, or monthly basis. It is a more detailed version of a content calendar.',
    example:
      'An editorial calendar might include details like the specific author, editor, status (draft, review, scheduled), and promotion checklist for each piece of content.',
    misunderstanding:
      'While a content calendar is for high-level planning, an editorial calendar is for managing the day-to-day production of content.',
    relatedTerms: ['content-calendar', 'content-strategy', 'content-workflow'],
  },
  {
    id: 'evergreen-content',
    term: 'Evergreen Content',
    category: 'Inbound Marketing Terms',
    definition:
      'Content that is continually relevant and stays "fresh" for readers over a long period of time. It is not time-sensitive and continues to provide value long after its initial publication.',
    example:
      'A blog post titled "How to Tie a Tie" is evergreen content, as it will be relevant for years. A post about a specific news event is not.',
    misunderstanding:
      'Evergreen content is a cornerstone of a good SEO and content marketing strategy, as it can continue to attract traffic and leads for months or even years.',
    relatedTerms: ['content-marketing', 'seo', 'topical-content'],
  },
  {
    id: 'historical-optimization',
    term: 'Historical Optimization',
    category: 'Inbound Marketing Terms',
    definition:
      "The process of updating and optimizing your old blog posts so they're fresh, up-to-date, and have the ability to rank for new keywords and generate more traffic and leads.",
    example:
      'Updating an old blog post with new data and images, improving its on-page SEO, adding a content upgrade, and then republishing it as new.',
    misunderstanding:
      'This is a powerful tactic for getting more value out of your existing content assets, often with less effort than creating a new post from scratch.',
    relatedTerms: ['content-optimization', 'seo', 'content-audit'],
  },
  {
    id: 'content-syndication',
    term: 'Content Syndication',
    category: 'Inbound Marketing Terms',
    definition:
      'The process of republishing your content on third-party websites to reach a wider audience.',
    example:
      "A blog post is originally published on your company's website, and then a week later, it is republished on a larger industry publication with a canonical link back to the original.",
    misunderstanding:
      'To avoid SEO penalties for duplicate content, it is crucial to ensure that the syndicating site uses a canonical tag pointing back to the original article on your site.',
    relatedTerms: ['content-promotion', 'backlinking', 'canonical-tag'],
  },
  {
    id: 'content-promotion',
    term: 'Content Promotion',
    category: 'Inbound Marketing Terms',
    definition:
      'The process of actively distributing and promoting your content to a wider audience through various channels.',
    example:
      'After publishing a blog post, you promote it by sharing it on social media, sending it to your email list, and reaching out to influencers who might be interested in sharing it.',
    misunderstanding:
      'Creating great content is only half the battle. You also need a plan for promoting it. A common rule of thumb is to spend 20% of your time creating content and 80% promoting it.',
    relatedTerms: ['content-marketing', 'content-distribution', 'outreach'],
  },
  {
    id: 'influencer-outreach',
    term: 'Influencer Outreach',
    category: 'Inbound Marketing Terms',
    definition:
      'The process of identifying and building relationships with influential people in your industry with the goal of having them share your content or collaborate with your brand.',
    example:
      "After writing a comprehensive guide, a marketer emails several industry experts who were quoted in the guide to let them know it's live and suggest they share it with their audience.",
    misunderstanding:
      'Effective outreach is personalized and focuses on building a genuine relationship, not just sending mass, generic emails asking for a link or a share.',
    relatedTerms: ['link-building', 'content-promotion', 'influencer-marketing'],
  },
  {
    id: 'guest-blogging',
    term: 'Guest Blogging',
    category: 'Inbound Marketing Terms',
    definition:
      "The practice of writing and publishing a blog post on someone else's website or blog. It is a common tactic for link building and reaching a new audience.",
    example:
      'A marketing expert writes a guest post for a popular marketing blog, which includes a link back to their own website in their author bio.',
    misunderstanding:
      "The goal of guest blogging is to provide value to the host blog's audience, not just to get a backlink. The content must be high-quality and non-promotional.",
    relatedTerms: ['link-building', 'content-marketing', 'off-page-seo'],
  },
  {
    id: 'case-study',
    term: 'Case Study',
    category: 'Inbound Marketing Terms',
    definition:
      'A detailed story of how a customer successfully used your product or service to solve a problem. It is a powerful piece of middle-of-the-funnel content.',
    example:
      "A case study would outline the customer's challenges, the solution your company provided, and the specific, measurable results they achieved.",
    misunderstanding:
      'Case studies are a powerful form of social proof. They are more credible than simple testimonials because they provide a detailed, data-backed story of success.',
    relatedTerms: ['social-proof', 'testimonial', 'middle-of-the-funnel'],
  },
  {
    id: 'white-paper',
    term: 'White Paper',
    category: 'Inbound Marketing Terms',
    definition:
      'A long-form, persuasive, in-depth report on a specific topic that presents a problem and provides a solution. They are often used as lead magnets in B2B marketing.',
    example:
      'A cybersecurity company might publish a white paper on "The State of Ransomware in 2024" to generate leads from IT professionals.',
    misunderstanding:
      'A white paper is more formal and academic than a blog post or an ebook. It is based on research and data and is intended to be a definitive guide on a topic.',
    relatedTerms: ['lead-magnet', 'b2b-marketing', 'gated-content'],
  },
  {
    id: 'ebook',
    term: 'Ebook',
    category: 'Inbound Marketing Terms',
    definition:
      'A digital book that is read on a computer or other electronic device. In marketing, ebooks are a common format for lead magnets and long-form content.',
    example: 'A comprehensive "Beginner\'s Guide to SEO" packaged as a downloadable PDF ebook.',
    misunderstanding:
      'Ebooks are typically less formal than white papers and more visually designed. They are a versatile format for a wide range of topics and audiences.',
    relatedTerms: ['lead-magnet', 'gated-content', 'content-marketing'],
  },
  {
    id: 'webinar',
    term: 'Webinar',
    category: 'Inbound Marketing Terms',
    definition:
      'A live, web-based video conference that uses the internet to connect the individual or company hosting the webinar to an audience of viewers and listeners from all over the world.',
    example:
      'A software company hosts a live webinar to demo a new product feature and answer questions from attendees in real-time.',
    misunderstanding:
      'Webinars are a powerful tool for lead generation and nurturing, as they allow for direct interaction with a captive audience. The recordings can also be used as on-demand gated content.',
    relatedTerms: ['lead-generation', 'middle-of-the-funnel', 'live-streaming'],
  },
];
