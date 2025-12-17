import type { Term } from '../marketing-data';

export const emailMarketingTerms: Term[] = [
  {
    id: 'email-marketing',
    term: 'Email Marketing',
    category: 'Email Marketing Terms',
    definition:
      "A form of direct marketing that uses email to promote a company's products or services. It is used to cultivate relationships with potential customers, keep current customers informed, and update them on the brand.",
    example:
      'Sending a weekly newsletter with company updates, or a promotional email for a new product launch.',
    misunderstanding:
      'Effective email marketing is not "spam." It relies on a list of subscribers who have given permission (opted-in) to receive communications.',
    relatedTerms: [
      'permission-marketing',
      'drip-campaign',
      'marketing-automation',
    ],
  },
  {
    id: 'email-list-segmentation',
    term: 'Email List Segmentation',
    category: 'Email Marketing Terms',
    definition:
      'The process of breaking up your large email list into smaller sub-categories (or segments) based on specific criteria. This allows for sending more personalized and relevant emails.',
    example:
      'An e-commerce store might segment its list by purchase history (e.g., customers who bought running shoes) or by engagement (e.g., subscribers who opened the last 5 emails).',
    misunderstanding:
      "Segmentation goes beyond just using a subscriber's first name. It's about tailoring the actual content and offers to the specific interests and behaviors of the segment.",
    relatedTerms: ['personalization', 'marketing-automation', 'email-targeting'],
  },
  {
    id: 'open-rate',
    term: 'Open Rate',
    category: 'Email Marketing Terms',
    definition:
      "The percentage of email recipients who open a given email. It is a common metric for measuring the effectiveness of an email campaign's subject line.",
    example:
      'If you send an email to 100 people and 25 of them open it, your open rate is 25%.',
    misunderstanding:
      "Open rates are not always accurate due to factors like image blocking and privacy features in email clients (like Apple's Mail Privacy Protection). It should be considered alongside other metrics like click-through rate.",
    relatedTerms: ['click-through-rate', 'email-deliverability', 'subject-line'],
  },
  {
    id: 'click-to-open-rate',
    term: 'Click-to-Open Rate (CTOR)',
    category: 'Email Marketing Terms',
    definition:
      "A metric that compares the number of unique clicks to the number of unique opens. It measures how effective the email's content, design, and calls-to-action were at persuading the reader to click.",
    example:
      'If an email had 100 unique opens and 20 unique clicks, the CTOR would be 20%.',
    misunderstanding:
      'CTOR is different from Click-Through Rate (CTR). CTR is clicks divided by *delivered* emails, while CTOR is clicks divided by *opened* emails. CTOR is a better measure of content engagement.',
    relatedTerms: ['click-through-rate', 'open-rate', 'email-engagement'],
  },
  {
    id: 'drip-campaign',
    term: 'Drip Campaign',
    category: 'Email Marketing Terms',
    definition:
      'A series of automated emails sent to a specific audience over a set period. The emails are sent out ("dripped") based on a predetermined schedule or user actions.',
    example:
      'When a new user signs up for a newsletter, they might receive a welcome email immediately, a "getting started" guide two days later, and a case study four days after that.',
    misunderstanding:
      'Drip campaigns are a key part of lead nurturing and marketing automation. They are different from one-off "blast" emails.',
    relatedTerms: ['marketing-automation', 'lead-nurturing', 'welcome-series'],
  },
  {
    id: 'spam',
    term: 'SPAM',
    category: 'Email Marketing Terms',
    definition:
      "Unsolicited bulk email sent without the recipient's consent. It is the opposite of permission-based email marketing.",
    example:
      'An email from an unknown sender promoting a questionable product that you never signed up to hear about.',
    misunderstanding:
      "Legitimate email marketing requires obtaining explicit permission from recipients. Sending unsolicited commercial email can violate laws like the CAN-SPAM Act and GDPR, and can damage a brand's reputation.",
    relatedTerms: ['permission-marketing', 'opt-in', 'can-spam-act'],
  },
  {
    id: 'can-spam-act',
    term: 'CAN-SPAM Act',
    category: 'Email Marketing Terms',
    definition:
      'A U.S. law that sets the rules for commercial email, establishes requirements for commercial messages, gives recipients the right to have you stop emailing them, and spells out tough penalties for violations.',
    example:
      'Requirements include not using deceptive subject lines, including a physical mailing address in every email, and providing a clear way for recipients to opt out.',
    misunderstanding:
      'The law applies to all commercial emails, not just bulk email. This includes B2B emails. It is crucial for all email marketers to understand and comply with these rules.',
    relatedTerms: ['gdpr', 'email-compliance', 'opt-out'],
  },
  {
    id: 'gdpr',
    term: 'General Data Protection Regulation (GDPR)',
    category: 'Email Marketing Terms',
    definition:
      'A comprehensive data privacy law in the European Union that governs how personal data of EU citizens can be collected, processed, and stored. It has a significant impact on email marketing.',
    example:
      'Under GDPR, companies must get explicit and unambiguous consent to collect and use personal data. Pre-checked boxes for email subscriptions are no longer sufficient.',
    misunderstanding:
      'GDPR applies to any company that processes the personal data of individuals residing in the EU, regardless of where the company is located. Non-compliance can lead to massive fines.',
    relatedTerms: ['data-privacy', 'can-spam-act', 'consent-management'],
  },
  {
    id: 'email-deliverability',
    term: 'Email Deliverability',
    category: 'Email Marketing Terms',
    definition:
      "The ability of an email to land in a subscriber's inbox rather than being filtered to the spam folder or being blocked by the email server.",
    example:
      'A company with good deliverability has a high percentage of their emails reaching the primary inbox, while a company with poor deliverability might see many of their emails go to spam.',
    misunderstanding:
      'Deliverability is different from "delivery." Delivery just means the email was sent and didn\'t hard bounce. Deliverability is about *where* the email lands (inbox vs. spam folder). It is heavily influenced by sender reputation.',
    relatedTerms: ['sender-reputation', 'spam-filter', 'hard-bounce'],
  },
  {
    id: 'sender-reputation',
    term: 'Sender Reputation',
    category: 'Email Marketing Terms',
    definition:
      'A score that an Internet Service Provider (ISP) assigns to an organization that sends email. It determines whether an ISP will deliver emails to the inbox. A high reputation score means your emails are more likely to be delivered.',
    example:
      "A sender's reputation is influenced by factors like sending volume, bounce rates, spam complaints, and whether they are on any blacklists.",
    misunderstanding:
      'Sender reputation is one of the most critical factors for email deliverability. It is built over time through good sending practices.',
    relatedTerms: ['email-deliverability', 'ip-reputation', 'domain-reputation'],
  },
  {
    id: 'hard-bounce',
    term: 'Hard Bounce',
    category: 'Email Marketing Terms',
    definition:
      "An email that is permanently undeliverable. This can happen because the recipient's email address is invalid, doesn't exist, or the receiving server has blocked delivery.",
    example:
      'An email to "user@nonexistentdomain.com" will result in a hard bounce.',
    misunderstanding:
      'Email service providers automatically remove hard-bounced addresses from your list. A high hard bounce rate can severely damage your sender reputation.',
    relatedTerms: ['soft-bounce', 'email-deliverability', 'list-hygiene'],
  },
  {
    id: 'soft-bounce',
    term: 'Soft Bounce',
    category: 'Email Marketing Terms',
    definition:
      "An email that is temporarily undeliverable. This usually happens because the recipient's inbox is full, the email server is down, or the email message is too large.",
    example:
      "An email is sent, but the recipient's server is temporarily offline for maintenance.",
    misunderstanding:
      'Email service providers will typically try to resend soft-bounced emails a few times. If an email continues to soft bounce over several attempts, it may be treated as a hard bounce.',
    relatedTerms: ['hard-bounce', 'email-deliverability', 'email-server'],
  },
  {
    id: 'double-opt-in',
    term: 'Double Opt-in',
    category: 'Email Marketing Terms',
    definition:
      'A two-step process where a user first signs up for an email list, and then receives a confirmation email where they must click a link to confirm their subscription.',
    example:
      'You sign up for a newsletter on a website, and then you get an email saying "Please confirm your subscription by clicking here."',
    misunderstanding:
      'Double opt-in leads to a more engaged and higher-quality email list, as it filters out typos and ensures the subscriber genuinely wants to receive emails. It is a best practice for email marketing.',
    relatedTerms: ['single-opt-in', 'permission-marketing', 'list-building'],
  },
  {
    id: 'single-opt-in',
    term: 'Single Opt-in',
    category: 'Email Marketing Terms',
    definition:
      'A one-step process where a user is added to an email list as soon as they fill out and submit a signup form. No confirmation email is sent.',
    example:
      'You enter your email in a form and immediately see a "Thanks for subscribing!" message.',
    misunderstanding:
      'While single opt-in is faster and has less friction, it can lead to lower quality lists with more typos, fake email addresses, and less engaged subscribers. It can also be more susceptible to spam complaints.',
    relatedTerms: ['double-opt-in', 'list-building', 'opt-in-form'],
  },
  {
    id: 'email-personalization',
    term: 'Email Personalization',
    category: 'Email Marketing Terms',
    definition:
      "The practice of using subscriber data to tailor email content to the individual. It goes beyond using just the subscriber's first name.",
    example:
      'An e-commerce store sends an email featuring products that are similar to ones a customer has previously purchased or viewed on their website.',
    misunderstanding:
      'True personalization uses behavioral data, purchase history, and demographics to create a one-to-one experience for each subscriber, which can significantly increase engagement and conversions.',
    relatedTerms: [
      'dynamic-content',
      'email-list-segmentation',
      'behavioral-email',
    ],
  },
  {
    id: 'dynamic-content',
    term: 'Dynamic Content',
    category: 'Email Marketing Terms',
    definition:
      'Content within an email that changes based on the data and characteristics of the recipient.',
    example:
      "A single email template is sent to an entire list, but men see images of men's clothing while women see images of women's clothing, based on the gender data stored for each subscriber.",
    misunderstanding:
      'Dynamic content is a powerful tool for personalization at scale. It allows you to create highly relevant messages without having to build dozens of separate emails.',
    relatedTerms: ['email-personalization', 'merge-tags', 'marketing-automation'],
  },
  {
    id: 'merge-tags',
    term: 'Merge Tags',
    category: 'Email Marketing Terms',
    definition:
      'Placeholders in an email template that are replaced with subscriber-specific data when the email is sent. Also known as personalization tags.',
    example:
      'Using `*|FNAME|*` in an email template, which would be replaced with "John" for a subscriber named John. This allows for messages like "Hey John, check out these deals!"',
    misunderstanding:
      'Basic merge tags include first name, last name, and email address, but they can also be used for more advanced personalization, such as company name, last purchase date, or loyalty status.',
    relatedTerms: ['dynamic-content', 'email-personalization', 'email-template'],
  },
  {
    id: 'a-b-split-testing-email',
    term: 'A/B Split Testing (Email)',
    category: 'Email Marketing Terms',
    definition:
      'The process of sending one variation of your campaign to a subset of your subscribers, and another variation to another subset of subscribers, with the goal of working out which campaign has the best results.',
    example:
      'Testing two different subject lines to see which one gets a higher open rate. The winning subject line is then sent to the rest of the email list.',
    misunderstanding:
      'You can A/B test various elements of an email, including the subject line, from name, content, call-to-action, and send time. It is a data-driven way to improve email performance.',
    relatedTerms: ['a-b-testing', 'email-optimization', 'subject-line'],
  },
  {
    id: 'email-automation',
    term: 'Email Automation',
    category: 'Email Marketing Terms',
    definition:
      'The process of setting up automated email workflows that are triggered by specific user actions, dates, or other criteria. It allows you to send timely, personalized emails without manual effort.',
    example:
      'Creating an automated "abandoned cart" email series that is triggered when a customer adds an item to their cart but does not complete the purchase.',
    misunderstanding:
      'Email automation is a core component of marketing automation platforms and is essential for nurturing leads, onboarding new customers, and retaining existing ones.',
    relatedTerms: ['marketing-automation', 'drip-campaign', 'triggered-email'],
  },
  {
    id: 'triggered-email',
    term: 'Triggered Email',
    category: 'Email Marketing Terms',
    definition:
      'An email that is automatically sent in response to a specific user action or event.',
    example:
      'A password reset email sent after a user clicks "Forgot Password," or a shipping confirmation email sent after a customer makes a purchase.',
    misunderstanding:
      "Triggered emails are highly effective because they are timely, contextual, and directly relevant to the user's recent action. They typically have very high open and click-through rates.",
    relatedTerms: [
      'email-automation',
      'transactional-email',
      'behavioral-email',
    ],
  },
  {
    id: 'transactional-email',
    term: 'Transactional Email',
    category: 'Email Marketing Terms',
    definition:
      'An automated email sent to an individual recipient to facilitate a transaction or provide information requested by the recipient.',
    example:
      'Examples include purchase receipts, shipping notifications, password resets, and account alerts.',
    misunderstanding:
      'While primarily functional, transactional emails are also a marketing opportunity. They have high open rates and can be used to build brand trust and encourage future purchases.',
    relatedTerms: ['triggered-email', 'email-automation', 'order-confirmation'],
  },
  {
    id: 'welcome-series',
    term: 'Welcome Series',
    category: 'Email Marketing Terms',
    definition:
      'An automated sequence of emails that is sent to new subscribers immediately after they sign up for an email list.',
    example:
      'The first email might be a simple welcome and confirmation. The second could introduce the brand story. The third might offer a special discount for a first purchase.',
    misunderstanding:
      'A welcome series is crucial for making a good first impression, setting expectations, and starting the process of building a relationship with a new lead. It has some of the highest engagement rates of any email campaign.',
    relatedTerms: ['drip-campaign', 'email-automation', 'onboarding'],
  },
  {
    id: 're-engagement-campaign',
    term: 'Re-engagement Campaign',
    category: 'Email Marketing Terms',
    definition:
      'An email campaign or series of emails sent to inactive subscribers who have not opened or clicked an email in a specific period of time.',
    example:
      'Sending an email with the subject line "Is this goodbye?" or "We miss you!" to inactive subscribers, often with a special offer to entice them back.',
    misunderstanding:
      'The goal is to either "win back" the subscriber\'s interest or to remove them from the list if they remain inactive. This helps to improve list hygiene and overall engagement metrics.',
    relatedTerms: ['list-hygiene', 'subscriber-churn', 'win-back-campaign'],
  },
  {
    id: 'list-hygiene',
    term: 'List Hygiene',
    category: 'Email Marketing Terms',
    definition:
      'The practice of regularly cleaning and maintaining an email list by removing inactive, invalid, and unengaged subscribers.',
    example:
      'Periodically removing hard bounces, unsubscribes, and subscribers who have not opened an email in over a year.',
    misunderstanding:
      'Good list hygiene is critical for maintaining a high sender reputation and ensuring good email deliverability. A smaller, more engaged list is more valuable than a large, unengaged one.',
    relatedTerms: [
      'hard-bounce',
      're-engagement-campaign',
      'email-deliverability',
    ],
  },
  {
    id: 'unsubscribe-rate',
    term: 'Unsubscribe Rate',
    category: 'Email Marketing Terms',
    definition:
      'The percentage of email recipients who opt out from receiving future emails from you after an email campaign.',
    example:
      'If you send an email to 10,000 people and 50 of them unsubscribe, your unsubscribe rate is 0.5%.',
    misunderstanding:
      'While you want to keep this rate as low as possible, a very low unsubscribe rate (close to zero) might indicate that your unsubscribe link is hard to find, which can lead to more spam complaints. A healthy rate is typically below 0.5%.',
    relatedTerms: ['opt-out', 'spam-complaint-rate', 'list-churn'],
  },
  {
    id: 'spam-complaint-rate',
    term: 'Spam Complaint Rate',
    category: 'Email Marketing Terms',
    definition:
      'The percentage of recipients who mark your email as spam. This is a very strong negative signal to email providers.',
    example:
      'If you send 10,000 emails and 10 people mark it as spam, your complaint rate is 0.1%.',
    misunderstanding:
      'A high spam complaint rate is the fastest way to destroy your sender reputation. A rate above 0.1% is considered high and can lead to your emails being blocked.',
    relatedTerms: ['sender-reputation', 'email-deliverability', 'spam'],
  },
  {
    id: 'email-template',
    term: 'Email Template',
    category: 'Email Marketing Terms',
    definition:
      'A reusable HTML file that serves as a starting point for creating an email campaign. It defines the layout, design, and branding of the email.',
    example:
      'A company has a branded template for its weekly newsletter, which includes the company logo, colors, and a standard footer.',
    misunderstanding:
      'Using a well-designed, mobile-responsive email template ensures brand consistency and saves time in creating new campaigns.',
    relatedTerms: ['responsive-email-design', 'html-email', 'email-design'],
  },
  {
    id: 'responsive-email-design',
    term: 'Responsive Email Design',
    category: 'Email Marketing Terms',
    definition:
      "The practice of designing and coding an email so that it looks good and is easy to read on any device, whether it's a desktop computer, a tablet, or a smartphone.",
    example:
      'An email that uses a single-column layout on mobile but a multi-column layout on desktop, with text and images that resize automatically.',
    misunderstanding:
      'With over half of all emails being opened on mobile devices, responsive design is no longer optional; it is essential for effective email marketing.',
    relatedTerms: ['mobile-first-email', 'email-design', 'media-queries'],
  },
  {
    id: 'call-to-action-email',
    term: 'Call to Action (Email)',
    category: 'Email Marketing Terms',
    definition:
      'The primary link or button in an email that prompts the reader to take a specific action.',
    example: 'A button in a promotional email that says "Shop Now" or "Get 20% Off".',
    misunderstanding:
      "The CTA should be clear, compelling, and visually prominent. Its design and copy have a major impact on the email's click-through rate and overall success.",
    relatedTerms: ['call-to-action', 'click-through-rate', 'email-design'],
  },
  {
    id: 'email-preview-text',
    term: 'Email Preview Text',
    category: 'Email Marketing Terms',
    definition:
      "A short snippet of text that appears after the subject line in an email client's inbox view. It provides a brief summary of the email's content.",
    example:
      'Subject: "Your Weekly Deals Are Here!" Preview Text: "Save up to 40% on new arrivals..."',
    misunderstanding:
      'The preview text is a critical element for increasing open rates, as it gives subscribers another reason to open the email. It should be engaging and complementary to the subject line.',
    relatedTerms: ['subject-line', 'preheader-text', 'open-rate'],
  },
  {
    id: 'email-preheader-text',
    term: 'Preheader Text',
    category: 'Email Marketing Terms',
    definition:
      "The first line of text content within the body of an email. Email clients often pull this text to use as the preview text in the inbox.",
    example:
      "A hidden preheader can be used at the very top of an email's HTML to control the preview text snippet, without it being prominently visible in the email body itself.",
    misunderstanding:
      'Preheader and Preview Text are often used interchangeably. Optimizing the preheader is a key tactic for controlling the message subscribers see in their inbox before opening.',
    relatedTerms: ['email-preview-text', 'email-design', 'email-optimization'],
  },
  {
    id: 'email-client',
    term: 'Email Client',
    category: 'Email Marketing Terms',
    definition:
      'The software or application that people use to read and send email.',
    example: 'Examples include Gmail, Apple Mail, Microsoft Outlook, and Yahoo Mail.',
    misunderstanding:
      "Each email client renders HTML differently, which is a major challenge for email designers. It's important to test emails across multiple clients to ensure they look as intended.",
    relatedTerms: ['html-email', 'email-rendering', 'litmus'],
  },
  {
    id: 'email-service-provider',
    term: 'Email Service Provider (ESP)',
    category: 'Email Marketing Terms',
    definition:
      'A company that offers email marketing or bulk email services. They provide the software and infrastructure to send and manage email campaigns.',
    example: 'Popular ESPs include Mailchimp, Constant Contact, SendGrid, and Klaviyo.',
    misunderstanding:
      'Using a professional ESP is essential for legitimate email marketing. They handle deliverability, unsubscribes, and provide reporting, which is not feasible to do from a personal email account.',
    relatedTerms: [
      'marketing-automation-platform',
      'email-deliverability',
      'email-marketing',
    ],
  },
  {
    id: 'email-blacklist',
    term: 'Email Blacklist',
    category: 'Email Marketing Terms',
    definition:
      'A real-time list that identifies IP addresses or domains that are known to send spam. Being on a blacklist will prevent your emails from being delivered.',
    example:
      'If a company has a high spam complaint rate, its sending IP address may be added to a blacklist like Spamhaus or Barracuda.',
    misunderstanding:
      "It's crucial to follow email best practices to avoid being blacklisted in the first place. Getting removed from a blacklist can be a difficult process.",
    relatedTerms: ['sender-reputation', 'spam-filter', 'email-deliverability'],
  },
  {
    id: 'dedicated-ip-address',
    term: 'Dedicated IP Address',
    category: 'Email Marketing Terms',
    definition:
      'An IP address that is used by only one sender. This gives the sender complete control over their own sender reputation.',
    example:
      'High-volume senders often purchase a dedicated IP address from their ESP to isolate their reputation from other senders.',
    misunderstanding:
      'This is in contrast to a shared IP address, where multiple senders share the same IP. With a shared IP, your reputation can be affected by the sending practices of others.',
    relatedTerms: ['shared-ip-address', 'sender-reputation', 'ip-warm-up'],
  },
  {
    id: 'shared-ip-address',
    term: 'Shared IP Address',
    category: 'Email Marketing Terms',
    definition:
      "An IP address that is used by multiple senders. This is common for smaller businesses or new senders who don't have enough volume to justify a dedicated IP.",
    example:
      'Many customers of an ESP like Mailchimp will send from a pool of shared IP addresses.',
    misunderstanding:
      'The risk of a shared IP is that your deliverability can be negatively impacted by other senders on the same IP. However, reputable ESPs monitor their shared IPs closely to manage this risk.',
    relatedTerms: [
      'dedicated-ip-address',
      'sender-reputation',
      'email-service-provider',
    ],
  },
  {
    id: 'ip-warm-up',
    term: 'IP Warm-up',
    category: 'Email Marketing Terms',
    definition:
      'The process of gradually increasing the volume of mail sent with a new dedicated IP address. This process helps to establish a positive sender reputation with Internet Service Providers (ISPs).',
    example:
      'On day 1, you send 100 emails. On day 2, you send 250. On day 3, you send 500, and so on, slowly building up volume over several weeks.',
    misunderstanding:
      'Sending a high volume of email from a new, "cold" IP address is a red flag for ISPs and can lead to your emails being blocked or sent to spam. A proper warm-up is essential for any new dedicated IP.',
    relatedTerms: [
      'dedicated-ip-address',
      'sender-reputation',
      'email-deliverability',
    ],
  },
  {
    id: 'spf',
    term: 'Sender Policy Framework (SPF)',
    category: 'Email Marketing Terms',
    definition:
      "An email authentication method designed to detect forged sender addresses during the delivery of the email. SPF allows the receiving mail server to check that an email claiming to come from a specific domain is submitted by an IP address authorized by that domain's administrators.",
    example:
      "A company adds a TXT record to their DNS settings that lists the IP addresses of the servers (like their ESP) that are allowed to send email on behalf of their domain.",
    misunderstanding:
      'SPF, along with DKIM and DMARC, is a technical standard that is crucial for email security and deliverability. It helps prevent spammers from spoofing your domain.',
    relatedTerms: ['dkim', 'dmarc', 'email-authentication'],
  },
  {
    id: 'dkim',
    term: 'DomainKeys Identified Mail (DKIM)',
    category: 'Email Marketing Terms',
    definition:
      "An email authentication method that allows the receiver to check that an email was indeed sent and authorized by the owner of that domain. This is done by giving the email a digital signature.",
    example:
      "A DKIM signature is added to the header of every outgoing email. The receiving server can then use a public key in the sender's DNS record to verify that the signature is authentic and the email has not been tampered with.",
    misunderstanding:
      'DKIM provides a higher level of trust than SPF alone because it verifies the integrity of the message itself. Implementing both SPF and DKIM is a best practice.',
    relatedTerms: ['spf', 'dmarc', 'email-authentication'],
  },
  {
    id: 'dmarc',
    term: 'Domain-based Message Authentication, Reporting & Conformance (DMARC)',
    category: 'Email Marketing Terms',
    definition:
      'An email authentication protocol that builds on SPF and DKIM. It allows the sender of an email to specify a policy on what the receiver should do with emails that fail SPF or DKIM checks.',
    example:
      'A DMARC policy can instruct a receiving server to reject any email that claims to be from "yourbrand.com" but fails SPF or DKIM checks.',
    misunderstanding:
      'DMARC also provides reporting, which gives domain owners visibility into who is sending email on their behalf. Implementing DMARC is a best practice for protecting a brand from phishing and improving deliverability.',
    relatedTerms: ['spf', 'dkim', 'email-deliverability'],
  },
];
