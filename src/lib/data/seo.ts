import type { Term } from '../marketing-data';

export const seoTerms: Term[] = [
  {
    id: 'keyword-research',
    term: 'Keyword Research',
    category: 'SEO Terms',
    definition:
      'The process of identifying the keywords and phrases that people use to search for information online. It is a fundamental part of SEO and involves using tools and techniques to find the most relevant and valuable keywords to target.',
    example:
      'A company uses keyword research tools to find the keywords that people are using to search for their products or services.',
    misunderstanding:
      'Keyword research is not just about finding keywords with high search volume. It is also about finding keywords that are relevant to the target audience and have a good chance of ranking well in search results.',
    relatedTerms: [
      'search-engine-optimization',
      'on-page-seo',
      'off-page-seo',
    ],
  },
  {
    id: 'on-page-seo',
    term: 'On-Page SEO',
    category: 'SEO Terms',
    definition:
      'The practice of optimizing individual web pages to rank higher in search results and attract more traffic. It involves optimizing the content, title tags, meta descriptions, and other elements of a web page.',
    example:
      'A company optimizes its blog posts with relevant keywords, high-quality images, and a clear call to action.',
    misunderstanding:
      'On-page SEO is not just about stuffing keywords into the content. It is about creating content that is valuable and engaging for the target audience and optimizing it for search engines.',
    relatedTerms: [
      'search-engine-optimization',
      'keyword-research',
      'content-optimization',
    ],
  },
  {
    id: 'off-page-seo',
    term: 'Off-Page SEO',
    category: 'SEO Terms',
    definition:
      "The practice of building backlinks, social signals, and other external factors to improve a website's ranking in search results. It involves building relationships with other websites and earning links from them.",
    example:
      'A company builds backlinks by guest posting on other websites, creating valuable content that people want to link to, and participating in online communities.',
    misunderstanding:
      "Off-page SEO is not just about building as many backlinks as possible. It is about building high-quality backlinks from reputable websites that are relevant to the target audience.",
    relatedTerms: [
      'search-engine-optimization',
      'link-building',
      'social-media-marketing',
    ],
  },
  {
    id: 'link-building',
    term: 'Link Building',
    category: 'SEO Terms',
    definition:
      'The process of acquiring hyperlinks from other websites to your own. A hyperlink (usually just called a link) is a way for users to navigate between pages on the internet.',
    example:
      'Creating high-quality content that other websites want to link to, guest blogging on relevant websites, and participating in online communities.',
    misunderstanding:
      "Link building is not just about getting as many links as possible. It's about getting high-quality links from reputable websites that are relevant to your industry and target audience.",
    relatedTerms: ['off-page-seo', 'backlinks', 'content-marketing'],
  },
  {
    id: 'technical-seo',
    term: 'Technical SEO',
    category: 'SEO Terms',
    definition:
      "The process of optimizing a website for search engines from a technical standpoint. This includes improving website speed, mobile-friendliness, site architecture, and other factors that can affect a website's ranking in search results.",
    example:
      'Optimizing website speed by compressing images and leveraging browser caching, ensuring mobile-friendliness with a responsive design, and improving site architecture with a clear and logical navigation structure.',
    misunderstanding:
      "Technical SEO is not just about making a website faster. It's about making it easier for search engines to crawl and index the website, and providing a better user experience for visitors.",
    relatedTerms: [
      'search-engine-optimization',
      'website-speed-optimization',
      'mobile-friendliness',
    ],
  },
  {
    id: 'local-seo',
    term: 'Local SEO',
    category: 'SEO Terms',
    definition:
      'The practice of optimizing a website and online presence to rank higher in local search results. This is especially important for businesses that serve a specific geographic area.',
    example:
      'Creating and optimizing a Google My Business listing, building local citations, and earning reviews from local customers.',
    misunderstanding:
      "Local SEO is not just about ranking for keywords with local intent. It's about building a strong online presence that helps local customers find your business.",
    relatedTerms: [
      'search-engine-optimization',
      'google-my-business',
      'citation-building',
    ],
  },
  {
    id: 'structured-data',
    term: 'Structured Data',
    category: 'SEO Terms',
    definition:
      'A standardized format for providing information about a page and classifying the page content; for example, on a recipe page, what are the ingredients, the cooking time and temperature, the calories, etc.',
    example:
      "Using schema markup to provide search engines with information about a product's name, price, availability, and reviews.",
    misunderstanding:
      "Structured data is not just about adding code to a website. It's about providing search engines with clear and accurate information about the content on a page.",
    relatedTerms: ['technical-seo', 'schema-markup', 'rich-snippets'],
  },
  {
    id: 'backlinks',
    term: 'Backlinks',
    category: 'SEO Terms',
    definition:
      'Links from other websites to your website. They are a signal to search engines that your website is valuable and trustworthy.',
    example:
      'Earning links from reputable news websites, industry blogs, and other relevant websites.',
    misunderstanding:
      "Backlinks are not just about quantity. It's about the quality and relevance of the websites linking to your site.",
    relatedTerms: ['off-page-seo', 'link-building', 'domain-authority'],
  },
  {
    id: 'domain-authority',
    term: 'Domain Authority (DA)',
    category: 'SEO Terms',
    definition:
      'A search engine ranking score developed by Moz that predicts how well a website will rank on search engine result pages (SERPs). A Domain Authority score ranges from 1 to 100, with higher scores corresponding to a greater ability to rank.',
    example:
      "Improving a website's domain authority by building high-quality backlinks, creating valuable content, and optimizing the website for search engines.",
    misunderstanding:
      'Domain Authority is not a ranking factor used by Google. It is a metric developed by Moz to predict a website\'s ranking potential.',
    relatedTerms: ['off-page-seo', 'backlinks', 'page-authority'],
  },
  {
    id: 'schema-markup',
    term: 'Schema Markup',
    category: 'SEO Terms',
    definition:
      'Code (semantic vocabulary) that you put on your website to help the search engines return more informative results for users. Think rich snippets, rich cards, knowledge graphs.',
    example:
      "Using schema markup to provide search engines with information about a product's name, price, availability, and reviews.",
    misunderstanding:
      'Schema markup is not a ranking factor. It helps search engines understand the content on a page, which can lead to better visibility and click-through rates.',
    relatedTerms: ['technical-seo', 'structured-data', 'rich-snippets'],
  },
  {
    id: 'rich-snippets',
    term: 'Rich Snippets',
    category: 'SEO Terms',
    definition:
      "Enhanced search results that display additional information about a page, such as product reviews, recipe ingredients, and event dates.",
    example:
      "A recipe search result that displays the recipe's rating, cooking time, and number of calories.",
    misunderstanding:
      'Rich snippets are not a ranking factor. They are a way to improve the visibility and click-through rate of search results.',
    relatedTerms: ['technical-seo', 'schema-markup', 'structured-data'],
  },
  {
    id: 'keyword-stuffing',
    term: 'Keyword Stuffing',
    category: 'SEO Terms',
    definition:
      'The practice of excessively using keywords on a web page in an attempt to manipulate the search engine rankings. This is considered a black hat SEO technique and can result in penalties.',
    example:
      'Repeating a keyword multiple times in a paragraph or hiding keywords in the code of a web page.',
    misunderstanding:
      "Keyword stuffing is not an effective SEO technique. It can actually harm a website's ranking.",
    relatedTerms: ['search-engine-optimization', 'black-hat-seo', 'on-page-seo'],
  },
  {
    id: 'black-hat-seo',
    term: 'Black Hat SEO',
    category: 'SEO Terms',
    definition:
      "A set of practices that are used to increase a site's ranking in search engines through means that violate the search engines' terms of service.",
    example:
      'Keyword stuffing, cloaking, and buying backlinks are all black hat SEO techniques.',
    misunderstanding:
      "Black hat SEO techniques may provide short-term gains, but they can result in long-term penalties and damage to a website's reputation.",
    relatedTerms: [
      'search-engine-optimization',
      'white-hat-seo',
      'grey-hat-seo',
    ],
  },
  {
    id: 'white-hat-seo',
    term: 'White Hat SEO',
    category: 'SEO Terms',
    definition:
      "A set of practices that are used to increase a site's ranking in search engines through means that comply with the search engines' terms of service.",
    example:
      'Creating high-quality content, building backlinks from reputable websites, and optimizing the website for user experience are all white hat SEO techniques.',
    misunderstanding:
      'White hat SEO techniques may take longer to produce results, but they are more sustainable and can result in long-term success.',
    relatedTerms: [
      'search-engine-optimization',
      'black-hat-seo',
      'grey-hat-seo',
    ],
  },
  {
    id: 'grey-hat-seo',
    term: 'Grey Hat SEO',
    category: 'SEO Terms',
    definition:
      "A set of practices that are used to increase a site's ranking in search engines through means that are not explicitly prohibited by the search engines' terms of service, but may be considered unethical or risky.",
    example:
      'Buying aged domains, using private blog networks (PBNs), and automating social media posting are all grey hat SEO techniques.',
    misunderstanding:
      'Grey hat SEO techniques carry a risk of being penalized by search engines if they are detected.',
    relatedTerms: [
      'search-engine-optimization',
      'black-hat-seo',
      'white-hat-seo',
    ],
  },
  {
    id: 'mobile-friendliness',
    term: 'Mobile-Friendliness',
    category: 'SEO Terms',
    definition:
      'The degree to which a website is easy to use and navigate on mobile devices. This is an important ranking factor for Google and other search engines.',
    example:
      'Using a responsive design that adapts to different screen sizes, optimizing images for mobile devices, and ensuring that links and buttons are easy to click on a touchscreen.',
    misunderstanding:
      "Mobile-friendliness is not just about making a website look good on mobile devices. It's about providing a seamless and user-friendly experience for mobile users.",
    relatedTerms: [
      'technical-seo',
      'responsive-design',
      'website-speed-optimization',
    ],
  },
  {
    id: 'website-speed-optimization',
    term: 'Website Speed Optimization',
    category: 'SEO Terms',
    definition:
      "The process of improving the loading speed of a website. This is an important ranking factor for Google and other search engines, and it can also improve the user experience.",
    example:
      'Compressing images, leveraging browser caching, and using a content delivery network (CDN).',
    misunderstanding:
      "Website speed optimization is not just about making a website faster. It's about providing a better user experience and improving a website's ranking in search results.",
    relatedTerms: ['technical-seo', 'mobile-friendliness', 'page-speed'],
  },
  {
    id: 'google-my-business',
    term: 'Google My Business (GMB)',
    category: 'SEO Terms',
    definition:
      'A free tool from Google that allows businesses to manage their online presence across Google, including Search and Maps.',
    example:
      "Creating and optimizing a Google My Business listing with accurate information about a business's name, address, phone number, hours of operation, and website.",
    misunderstanding:
      "Google My Business is not just about claiming a listing. It's about actively managing and optimizing the listing to attract more customers.",
    relatedTerms: [
      'local-seo',
      'citation-building',
      'online-reputation-management',
    ],
  },
  {
    id: 'citation-building',
    term: 'Citation Building',
    category: 'SEO Terms',
    definition:
      "The process of getting a business's name, address, and phone number (NAP) listed on other websites. These citations help search engines verify the business's location and improve its local search ranking.",
    example:
      'Listing a business on online directories like Yelp, Yellow Pages, and industry-specific directories.',
    misunderstanding:
      "Citation building is not just about getting listed on as many websites as possible. It's about getting listed on high-quality, relevant websites that are trusted by search engines.",
    relatedTerms: [
      'local-seo',
      'google-my-business',
      'online-reputation-management',
    ],
  },
  {
    id: 'page-authority',
    term: 'Page Authority (PA)',
    category: 'SEO Terms',
    definition:
      'A search engine ranking score developed by Moz that predicts how well a specific page will rank on search engine result pages (SERPs). A Page Authority score ranges from 1 to 100, with higher scores corresponding to a greater ability to rank.',
    example:
      "Improving a page's page authority by optimizing the content for relevant keywords, building internal links to the page, and earning backlinks from other websites.",
    misunderstanding:
      'Page Authority is not a ranking factor used by Google. It is a metric developed by Moz to predict a page\'s ranking potential.',
    relatedTerms: ['on-page-seo', 'domain-authority', 'keyword-research'],
  },
  {
    id: 'algorithm-update',
    term: 'Algorithm Update',
    category: 'SEO Terms',
    definition:
      'A change to the algorithm that search engines use to rank websites. These updates can have a significant impact on website traffic and rankings.',
    example:
      "Google's Penguin update targeted websites that were using manipulative link building tactics.",
    misunderstanding:
      'Algorithm updates are not always bad. They can also reward websites that are providing valuable content and a good user experience.',
    relatedTerms: [
      'search-engine-optimization',
      'google-algorithm',
      'ranking-factors',
    ],
  },
  {
    id: 'ranking-factors',
    term: 'Ranking Factors',
    category: 'SEO Terms',
    definition:
      'The various elements that search engines use to determine the ranking of websites in search results. These factors can include on-page optimization, off-page optimization, technical SEO, and user experience.',
    example:
      'Keyword relevance, website speed, mobile-friendliness, and backlinks are all ranking factors.',
    misunderstanding:
      'Ranking factors are not static. They change over time as search engines evolve their algorithms.',
    relatedTerms: [
      'search-engine-optimization',
      'on-page-seo',
      'off-page-seo',
    ],
  },
];
