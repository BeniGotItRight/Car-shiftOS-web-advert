export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "subheading"; text: string }
  | { type: "list"; ordered?: boolean; start?: number; items: string[] }
  | { type: "definitionList"; ordered?: boolean; start?: number; items: { term: string; description: string }[] }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "faq"; items: { question: string; answer: string }[] }
  | { type: "cta"; lead: string; linkText: string; href: string };

export type Article = {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt: string; // ISO date
  author: { name: string; href: string };
  image: { src: string; alt: string };
  relatedSlugs: string[];
  content: ContentBlock[];
};

export function getArticleFaqs(article: Article): { question: string; answer: string }[] {
  const block = article.content.find((b): b is Extract<ContentBlock, { type: "faq" }> => b.type === "faq");
  return block?.items ?? [];
}

export const articles: Article[] = [
  {
    slug: "manage-a-car-yard-in-kenya",
    title: "How to Manage a Car Yard in Kenya",
    seoTitle: "How to Manage a Car Yard in Kenya",
    metaDescription:
      "Learn how to manage a car yard in Kenya, organise vehicle stock, track sales, follow up customers and improve daily dealership operations.",
    excerpt:
      "Running a car yard involves more than displaying vehicles and waiting for customers. Here's how to keep stock, enquiries and operations under control as you grow.",
    category: "Dealership Management",
    readTime: "6 min read",
    publishedAt: "2026-11-04",
    author: { name: "Car ShiftOS", href: "/about" },
    relatedSlugs: ["car-dealership-management-software", "spreadsheets-vs-dealership-software"],
    image: {
      src: "/assets/hero-dealership-lot.jpg",
      alt: "Cars displayed in a dealership yard",
    },
    content: [
      {
        type: "paragraph",
        text: "Running a car yard in Kenya involves much more than displaying vehicles and waiting for customers. A successful dealership needs to manage stock, understand its costs, respond to enquiries, follow up potential buyers and keep daily operations organised.",
      },
      {
        type: "paragraph",
        text: "As a car yard grows, these responsibilities become harder to handle using memory, notebooks and scattered spreadsheets. Vehicles may be overlooked, customer enquiries may go unanswered, and it can become difficult to know which cars are selling profitably.",
      },
      {
        type: "paragraph",
        text: "The good news is that a few practical management habits, and the right dealership management tools, can make a significant difference.",
      },
      { type: "heading", text: "1. Keep an accurate record of every vehicle" },
      {
        type: "paragraph",
        text: "Your vehicle inventory is one of your dealership's most important business assets. You should be able to establish the status and details of every vehicle in your yard without searching through several notebooks or asking different employees.",
      },
      {
        type: "paragraph",
        text: "For each vehicle, maintain a record containing relevant details such as:",
      },
      {
        type: "list",
        items: [
          "Make and model",
          "Year of manufacture",
          "Registration or stock number, where applicable",
          "Mileage",
          "Purchase or acquisition price",
          "Asking or selling price",
          "Current location",
          "Stock status, such as available, reserved or sold",
          "Important inspection and condition notes",
        ],
      },
      {
        type: "paragraph",
        text: "Keep records updated whenever a vehicle arrives, changes status or is sold. This helps prevent confusion between available stock and vehicles that have already been committed to buyers.",
      },
      { type: "heading", text: "2. Understand the full cost of each vehicle" },
      {
        type: "paragraph",
        text: "The purchase price is not necessarily the total cost of bringing a vehicle into your yard and preparing it for sale.",
      },
      {
        type: "paragraph",
        text: "Depending on the vehicle and your business model, you may incur expenses for transport, inspection, repairs, cleaning, documentation and other preparation work.",
      },
      {
        type: "paragraph",
        text: "Record relevant expenses against the correct vehicle. This makes it easier to understand the actual cost of your stock and assess the margin on a completed sale.",
      },
      {
        type: "paragraph",
        text: "Avoid setting selling prices based only on what a similar vehicle appears to be selling for. Consider your acquisition cost, preparation expenses, market conditions and the margin your business needs.",
      },
      { type: "heading", text: "3. Manage customer enquiries and follow-ups" },
      {
        type: "paragraph",
        text: "A potential buyer may contact your dealership through a phone call, WhatsApp message, website enquiry or social media page.",
      },
      {
        type: "paragraph",
        text: "The challenge is making sure every serious enquiry receives attention.",
      },
      {
        type: "paragraph",
        text: "Record important customer details, the vehicle they are interested in, their questions and the next action required. Assign responsibility for following up so that enquiries do not get lost when employees become busy.",
      },
      {
        type: "paragraph",
        text: "A simple follow-up process might include:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Respond to the initial enquiry.",
          "Understand the customer's preferred vehicle and budget.",
          "Share relevant vehicle information.",
          "Arrange a viewing or inspection where appropriate.",
          "Follow up after the customer has viewed the vehicle.",
          "Update the enquiry when the customer makes a decision.",
        ],
      },
      {
        type: "paragraph",
        text: "Consistent follow-up creates a more professional buying experience and helps your team manage opportunities more effectively.",
      },
      { type: "heading", text: "4. Establish a clear vehicle sales process" },
      {
        type: "paragraph",
        text: "Every dealership should have a consistent process for moving a vehicle from available stock to a completed sale.",
      },
      {
        type: "paragraph",
        text: "Make sure your team understands when a vehicle is available, when it has been reserved and when it should be marked as sold.",
      },
      {
        type: "paragraph",
        text: "Keep the relevant customer and transaction information together. This makes it easier to check the progress of a deal and reduces the possibility of different employees giving conflicting information about the same vehicle.",
      },
      { type: "heading", text: "5. Keep workshop and vehicle preparation work organised" },
      {
        type: "paragraph",
        text: "Some vehicles need attention before they are ready for sale. Others may require repairs or maintenance after being acquired.",
      },
      {
        type: "paragraph",
        text: "If your dealership operates a workshop or coordinates vehicle preparation, keep track of the work being carried out and the vehicle involved.",
      },
      {
        type: "paragraph",
        text: "Record relevant inspection findings, repair requirements, work progress and costs. This helps management understand which vehicles are ready for sale and which still require attention.",
      },
      { type: "heading", text: "6. Review your dealership's performance" },
      {
        type: "paragraph",
        text: "Managing a car yard also means understanding what is happening across the business. Review questions such as:",
      },
      {
        type: "list",
        items: [
          "How many vehicles are currently available?",
          "Which vehicles have been in stock for a long time?",
          "How many enquiries are being received?",
          "How many enquiries are progressing to sales?",
          "What expenses are being incurred during vehicle preparation?",
          "Which parts of the sales process need improvement?",
        ],
      },
      {
        type: "paragraph",
        text: "Regular reviews help you identify problems early instead of waiting until the end of the month to discover them.",
      },
      { type: "heading", text: "7. Use dealership management software as your business grows" },
      {
        type: "paragraph",
        text: "Spreadsheets and notebooks may work when you have a small number of vehicles and a simple sales process. However, as your dealership grows, information becomes harder to maintain across different people and activities.",
      },
      {
        type: "paragraph",
        text: "Dealership management software can bring important operational information into one organised system, covering vehicle inventory, sales pipeline activity and workshop operations.",
      },
      {
        type: "paragraph",
        text: "Car ShiftOS is designed to help Kenyan dealerships organise exactly these areas of their business through a central management platform, instead of relying entirely on disconnected records.",
      },
      { type: "heading", text: "Build a more organised car yard" },
      {
        type: "paragraph",
        text: "A well-managed car yard depends on accurate stock records, consistent customer follow-up, controlled expenses and a clear sales process.",
      },
      {
        type: "paragraph",
        text: "Start by improving the way your dealership records vehicles and manages enquiries. As operations become more demanding, consider using software that helps your team manage inventory, sales and workshop activities more systematically.",
      },
      {
        type: "faq",
        items: [
          {
            question: "What is the most important part of managing a car yard?",
            answer:
              "Keeping an accurate, up-to-date record of every vehicle, so the status and details of your stock are always clear without searching through notebooks or asking different employees.",
          },
          {
            question: "How do I stop losing customer enquiries?",
            answer:
              "Record every enquiry with the customer's details, the vehicle they're interested in, and the next action needed, then assign responsibility for following up so enquiries don't fall through the cracks.",
          },
          {
            question: "When should a car yard start using management software?",
            answer:
              "Once spreadsheets and notebooks make it hard to maintain information across employees and activities as the dealership grows, dedicated dealership management software becomes worth considering.",
          },
        ],
      },
      {
        type: "cta",
        lead: "Want to organise your dealership operations?",
        linkText: "See everything Car ShiftOS does",
        href: "/services",
      },
    ],
  },
  {
    slug: "car-dealership-management-software",
    title: "What Is Car Dealership Management Software?",
    seoTitle: "What Is Car Dealership Management Software?",
    metaDescription:
      "Discover what car dealership management software does, how it helps manage vehicle inventory and sales, and what Kenyan car dealers should look for.",
    excerpt:
      "A plain-language look at what dealership management software actually does, the problems it solves, and what to check for before choosing a platform.",
    category: "Buying Guide",
    readTime: "7 min read",
    publishedAt: "2026-11-11",
    author: { name: "Car ShiftOS", href: "/about" },
    relatedSlugs: ["manage-a-car-yard-in-kenya", "spreadsheets-vs-dealership-software"],
    image: {
      src: "/assets/premium-experience.png",
      alt: "Car dealership employee assisting a customer",
    },
    content: [
      {
        type: "paragraph",
        text: "Running a car dealership involves several activities that need to work together. A dealer must keep track of vehicles, manage customer enquiries, coordinate sales and, in some businesses, oversee workshop operations and vehicle preparation.",
      },
      {
        type: "paragraph",
        text: "When these activities are managed using separate notebooks, spreadsheets and messaging conversations, important information can become difficult to find.",
      },
      {
        type: "paragraph",
        text: "Car dealership management software is designed to help organise these activities through a digital system.",
      },
      { type: "heading", text: "What is car dealership management software?" },
      {
        type: "paragraph",
        text: "Car dealership management software is a digital platform that helps a vehicle dealership manage important parts of its daily operations.",
      },
      {
        type: "paragraph",
        text: "Depending on the software, it may support vehicle inventory management, customer and sales management, workshop operations, reporting and other dealership processes.",
      },
      {
        type: "paragraph",
        text: "Rather than keeping information in several disconnected places, dealership employees can use a structured system to record information and follow the progress of business activities.",
      },
      {
        type: "paragraph",
        text: "The exact features vary between providers, so dealerships should assess software based on the functions they actually need.",
      },
      { type: "heading", text: "1. Vehicle inventory management" },
      {
        type: "paragraph",
        text: "Inventory management is one of the most important parts of running a car dealership.",
      },
      {
        type: "paragraph",
        text: "A dealership needs to know which vehicles it owns or has available, what information is recorded against each vehicle and whether a vehicle is available, reserved or sold.",
      },
      {
        type: "paragraph",
        text: "Inventory management software helps dealers maintain organised vehicle records and keep stock information up to date.",
      },
      { type: "paragraph", text: "Useful inventory information may include:" },
      {
        type: "list",
        items: [
          "Vehicle make and model",
          "Year and mileage",
          "Registration or stock reference",
          "Purchase and selling prices",
          "Vehicle status",
          "Condition and preparation notes",
        ],
      },
      {
        type: "paragraph",
        text: "Having organised inventory information makes it easier for the team to answer questions about available vehicles and manage stock more consistently.",
      },
      { type: "heading", text: "2. Customer and sales management" },
      {
        type: "paragraph",
        text: "A dealership may receive enquiries from walk-in customers, telephone calls, WhatsApp, social media and its website.",
      },
      {
        type: "paragraph",
        text: "Without a consistent process, it is easy to lose track of who enquired, which vehicle they wanted and whether someone followed up.",
      },
      {
        type: "paragraph",
        text: "Sales management features can help a dealership organise customer enquiries and monitor the progress of potential deals.",
      },
      {
        type: "paragraph",
        text: "A structured sales process helps employees understand which enquiries need attention and what the next step should be.",
      },
      { type: "heading", text: "3. Workshop and vehicle preparation management" },
      {
        type: "paragraph",
        text: "Some dealerships operate their own workshops or coordinate repairs and preparation before a vehicle is offered for sale.",
      },
      {
        type: "paragraph",
        text: "Workshop management functionality can help organise relevant vehicle work, monitor progress and keep operational information together.",
      },
      {
        type: "paragraph",
        text: "This can be particularly useful when managers need to understand which vehicles are ready for sale and which still require attention.",
      },
      {
        type: "paragraph",
        text: "The available functions differ between software platforms, so confirm whether the system supports the specific workshop processes your business follows.",
      },
      { type: "heading", text: "4. Reporting and operational visibility" },
      {
        type: "paragraph",
        text: "Dealership managers need more than a list of vehicles. They need to understand how the business is performing.",
      },
      {
        type: "paragraph",
        text: "Depending on the software, reporting may help managers review stock levels, sales activity, workshop operations and other business information.",
      },
      {
        type: "paragraph",
        text: "Good reporting makes it easier to identify issues that need attention and make decisions using recorded information rather than relying only on memory.",
      },
      { type: "heading", text: "Why should Kenyan car dealers consider dealership management software?" },
      {
        type: "paragraph",
        text: "As a dealership grows, the amount of information it handles also grows.",
      },
      {
        type: "paragraph",
        text: "A business with several vehicles, multiple employees and a steady flow of customer enquiries may find it increasingly difficult to manage everything through manual records.",
      },
      { type: "paragraph", text: "Software can help address common operational challenges:" },
      {
        type: "definitionList",
        items: [
          { term: "Scattered information", description: "A structured platform can make relevant dealership information easier to access." },
          { term: "Missed follow-ups", description: "A managed sales process helps employees keep track of customer enquiries." },
          { term: "Unclear stock status", description: "Updated vehicle records help the team distinguish available, reserved and sold vehicles." },
          { term: "Limited visibility", description: "Organised operational information can help managers understand what is happening across the business." },
          { term: "Growing workloads", description: "A consistent system can reduce dependence on individual employees remembering every detail." },
        ],
      },
      { type: "heading", text: "What should you look for when choosing dealership management software?" },
      { type: "paragraph", text: "Before selecting a platform, consider the following:" },
      {
        type: "definitionList",
        ordered: true,
        items: [
          { term: "Inventory management", description: "Can it record the vehicle information your dealership needs?" },
          { term: "Sales management", description: "Can your team organise enquiries and monitor sales opportunities?" },
          { term: "Workshop operations", description: "If you operate a workshop, does the software support your actual workflow?" },
          { term: "Ease of use", description: "Can your employees learn and use it during normal working hours?" },
          { term: "Business suitability", description: "Does it fit the size and operating model of your dealership?" },
          { term: "Support and onboarding", description: "Can you get help when introducing the system to your team?" },
          { term: "Cost and value", description: "Are the available features worth the subscription or implementation cost?" },
        ],
      },
      {
        type: "paragraph",
        text: "Ask for a demonstration before making a decision. Use real examples from your business to test whether the software fits your daily operations.",
      },
      { type: "heading", text: "How Car ShiftOS helps dealerships" },
      {
        type: "paragraph",
        text: "Car ShiftOS is a dealership management platform built to help automotive businesses organise vehicle inventory, manage their sales pipeline and coordinate workshop operations.",
      },
      {
        type: "paragraph",
        text: "It is intended to give dealerships a more structured way to manage important business activities rather than depending entirely on disconnected manual records.",
      },
      {
        type: "paragraph",
        text: "If you are evaluating dealership management software, consider the operational challenges you want to solve first, then assess whether the available Car ShiftOS features match those needs.",
      },
      { type: "heading", text: "Bring your dealership operations together" },
      {
        type: "paragraph",
        text: "Car dealership management software is not simply a digital vehicle list. It is a way to organise the processes that support the dealership, from managing stock to following up sales opportunities and coordinating workshop activities.",
      },
      {
        type: "paragraph",
        text: "The right platform should make everyday work clearer, more consistent and easier to manage.",
      },
      {
        type: "faq",
        items: [
          {
            question: "What is car dealership management software?",
            answer:
              "A digital platform that helps a vehicle dealership manage important parts of its daily operations, such as vehicle inventory, customer and sales management, workshop operations and reporting.",
          },
          {
            question: "What should I look for when choosing dealership management software?",
            answer:
              "Confirm it covers inventory management, sales management and, if relevant, workshop operations, is easy for your team to use, fits your business size, and offers support during onboarding.",
          },
          {
            question: "Does dealership management software replace spreadsheets completely?",
            answer:
              "For a small dealership with limited stock, spreadsheets may still be enough. Dedicated software becomes more valuable as the amount of information and number of employees grows.",
          },
        ],
      },
      {
        type: "cta",
        lead: "Want to see how Car ShiftOS brings these processes together?",
        linkText: "See everything Car ShiftOS does",
        href: "/services",
      },
    ],
  },
  {
    slug: "spreadsheets-vs-dealership-software",
    title: "Spreadsheets vs Dealership Management Software: Which Is Better for Your Car Yard?",
    seoTitle: "Spreadsheets vs Dealership Management Software",
    metaDescription:
      "Compare spreadsheets and dealership management software for managing car inventory, customer enquiries and daily dealership operations.",
    excerpt:
      "Spreadsheets work until they don't. Here's a practical, side-by-side look at where spreadsheets hold up and where dedicated dealership software takes over.",
    category: "Comparisons",
    readTime: "8 min read",
    publishedAt: "2026-11-18",
    author: { name: "Car ShiftOS", href: "/about" },
    relatedSlugs: ["car-dealership-management-software", "manage-a-car-yard-in-kenya"],
    image: {
      src: "/assets/compare-dashboard.png",
      alt: "Business records and data being reviewed on a laptop",
    },
    content: [
      {
        type: "paragraph",
        text: "Many car dealerships start by managing their operations with spreadsheets. They are familiar, flexible and relatively easy to set up.",
      },
      {
        type: "paragraph",
        text: "A spreadsheet can help a dealer record vehicle details, purchase prices, selling prices and customer information. For a small business with a limited amount of stock, this may be enough to get started.",
      },
      {
        type: "paragraph",
        text: "However, as the dealership grows, managing inventory, customer enquiries, sales activity and workshop operations across separate files can become increasingly difficult.",
      },
      {
        type: "paragraph",
        text: "At that point, it is worth comparing spreadsheets with dedicated car dealership management software.",
      },
      { type: "heading", text: "1. Managing vehicle inventory" },
      { type: "subheading", text: "With spreadsheets" },
      {
        type: "paragraph",
        text: "A spreadsheet can store vehicle details such as make, model, year, mileage, purchase price and selling price.",
      },
      {
        type: "paragraph",
        text: "The challenge is keeping the information accurate. Employees may have different copies of the same file, and updates can be missed or overwritten if the process is not carefully managed.",
      },
      { type: "subheading", text: "With dealership management software" },
      {
        type: "paragraph",
        text: "A dealership platform provides a structured place to manage vehicle records. Depending on the system, it may also support stock statuses and connections to other dealership activities.",
      },
      {
        type: "paragraph",
        text: "This can make it easier for employees to work from consistent inventory information.",
      },
      { type: "heading", text: "2. Tracking customer enquiries" },
      { type: "subheading", text: "With spreadsheets" },
      {
        type: "paragraph",
        text: "A dealer can create a customer list and add notes about enquiries. However, employees still need a reliable process for updating those notes and remembering when to follow up.",
      },
      {
        type: "paragraph",
        text: "As the number of enquiries increases, it may become harder to see which customers need attention.",
      },
      { type: "subheading", text: "With dealership management software" },
      {
        type: "paragraph",
        text: "Sales management functionality can help organise enquiries and monitor their progress through the dealership's sales process.",
      },
      {
        type: "paragraph",
        text: "The value is not simply storing customer names. It is helping the team understand what has happened and what action should happen next.",
      },
      { type: "heading", text: "3. Managing information across employees" },
      { type: "subheading", text: "With spreadsheets" },
      {
        type: "paragraph",
        text: "Spreadsheets can be shared, but the dealership needs to manage file versions, editing permissions and update procedures.",
      },
      { type: "paragraph", text: "If employees maintain separate records, information may become inconsistent." },
      { type: "subheading", text: "With dealership management software" },
      {
        type: "paragraph",
        text: "A central system can give authorised employees access to the information relevant to their work, depending on the platform's user and permission features.",
      },
      { type: "paragraph", text: "This can reduce dependence on separate files and informal communication." },
      { type: "heading", text: "4. Connecting dealership activities" },
      { type: "subheading", text: "With spreadsheets" },
      {
        type: "paragraph",
        text: "A dealership might use one spreadsheet for vehicles, another for customers and another for expenses. Workshop records may be kept separately.",
      },
      {
        type: "paragraph",
        text: "The information exists, but employees may need to move between files to understand what is happening with a particular vehicle.",
      },
      { type: "subheading", text: "With dealership management software" },
      { type: "paragraph", text: "A platform designed for dealerships can bring important operational areas together." },
      {
        type: "paragraph",
        text: "For example, Car ShiftOS is designed around vehicle inventory, sales pipeline management and workshop operations. This gives dealerships a way to manage these connected activities within a dealership-focused platform.",
      },
      { type: "paragraph", text: "Always check the exact features of any software before choosing it." },
      { type: "heading", text: "5. Reporting and decision-making" },
      { type: "subheading", text: "With spreadsheets" },
      {
        type: "paragraph",
        text: "Spreadsheets can produce useful summaries and calculations, but someone must maintain the formulas, data and reporting structure.",
      },
      { type: "paragraph", text: "Incorrect entries or broken formulas can affect the results." },
      { type: "subheading", text: "With dealership management software" },
      {
        type: "paragraph",
        text: "Depending on the available reporting features, a dealership platform may make it easier to review operational information without building every report manually.",
      },
      { type: "paragraph", text: "The best option is the one that gives managers reliable information they can actually use." },
      { type: "heading", text: "6. Cost and ease of getting started" },
      {
        type: "paragraph",
        text: "Spreadsheets are often inexpensive and familiar. They can be a sensible starting point for a small dealership.",
      },
      {
        type: "paragraph",
        text: "Dedicated software may involve subscription or implementation costs, as well as time spent training employees. Those costs should be weighed against the operational value the system provides.",
      },
      {
        type: "paragraph",
        text: "Consider the time your team spends updating records, searching for information, correcting mistakes and coordinating work. These activities also have a cost, even when no software subscription is involved.",
      },
      { type: "heading", text: "Spreadsheets vs dealership management software: a quick comparison" },
      {
        type: "table",
        headers: ["Business need", "Spreadsheets", "Dealership software"],
        rows: [
          ["Recording vehicle details", "Suitable", "Designed for structured stock records"],
          ["Updating stock status", "Manual process", "Depends on system functionality"],
          ["Managing customer enquiries", "Can be done manually", "May include sales pipeline tools"],
          ["Coordinating workshop work", "Usually separate records", "May include workshop functionality"],
          ["Multiple employees", "Requires file and version discipline", "Depends on user access and permissions"],
          ["Reporting", "Requires maintained formulas and reports", "Depends on built-in reporting features"],
          ["Getting started", "Usually straightforward", "Requires selection, setup and training"],
        ],
      },
      { type: "heading", text: "When should a car dealership move beyond spreadsheets?" },
      {
        type: "paragraph",
        text: "There is no fixed number of vehicles at which every dealership should change systems.",
      },
      {
        type: "paragraph",
        text: "Instead, look for operational signs that your current process is becoming difficult to manage:",
      },
      {
        type: "list",
        items: [
          "Employees frequently ask for the latest stock list.",
          "Vehicle records are duplicated or incomplete.",
          "Customer enquiries are not consistently followed up.",
          "Managers struggle to establish the current status of a vehicle.",
          "Workshop and preparation records are difficult to connect to stock.",
          "Preparing management reports takes too much manual work.",
          "Business information depends heavily on one employee.",
        ],
      },
      {
        type: "paragraph",
        text: "If several of these problems are happening regularly, it may be time to evaluate dedicated software.",
      },
      { type: "heading", text: "How Car ShiftOS fits into the decision" },
      {
        type: "paragraph",
        text: "Car ShiftOS is built to help automotive businesses organise vehicle inventory, sales pipeline activity and workshop operations.",
      },
      {
        type: "paragraph",
        text: "For a dealership that has outgrown disconnected records, a dealership-focused system can provide a more structured way to manage these important areas.",
      },
      {
        type: "paragraph",
        text: "Before choosing any platform, list your current operational problems, request a demonstration and test the software against real dealership scenarios.",
      },
      { type: "heading", text: "Make the right choice for your dealership" },
      {
        type: "paragraph",
        text: "Spreadsheets are useful tools and can remain appropriate for simple tasks. But they are not always the best way to coordinate a growing dealership.",
      },
      {
        type: "paragraph",
        text: "If your team is spending too much time maintaining files, searching for information and following up manually, dedicated dealership management software may be worth considering.",
      },
      {
        type: "paragraph",
        text: "The right system should fit your business, support your actual processes and make everyday dealership operations easier to manage.",
      },
      {
        type: "faq",
        items: [
          {
            question: "Are spreadsheets good enough for a small car dealership?",
            answer:
              "Yes, spreadsheets can be a sensible starting point for a small dealership with limited stock. The challenges tend to appear as the business and its information grow.",
          },
          {
            question: "What are the signs a dealership should move beyond spreadsheets?",
            answer:
              "Frequent requests for the latest stock list, duplicated or incomplete vehicle records, enquiries not being followed up consistently, and reports taking too much manual work to prepare.",
          },
          {
            question: "What's the main advantage of dealership management software over spreadsheets?",
            answer:
              "It brings connected activities, like inventory, sales and workshop operations, together in one structured system instead of scattered across separate files that need manual version control.",
          },
        ],
      },
      {
        type: "cta",
        lead: "Ready to explore a more organised approach?",
        linkText: "See everything Car ShiftOS does",
        href: "/services",
      },
    ],
  },
  {
    slug: "kenya-auto-tech-startups-top-50-2026",
    title: "The Quiet Battle for Kenya's Car Yards: Inside the 2026 Auto-Tech Boom",
    seoTitle: "Kenya Auto-Tech Startups 2026: Top 50 List",
    metaDescription:
      "Explore Kenya's 2026 auto-tech boom. Compare viral car marketplaces like Motifiti and Peach Cars with Dealership Management Systems like Car ShiftOS, plus the Top 50 Kenyan mobility startups.",
    excerpt:
      "Two Kenyan car platforms launched side by side in late 2026 with opposite playbooks. Here's how Motifiti and Car ShiftOS compare, and where they sit among the top 50 Kenyan auto-tech and mobility players.",
    category: "Industry Report",
    readTime: "9 min read",
    publishedAt: "2026-12-01",
    author: { name: "Car ShiftOS", href: "/about" },
    relatedSlugs: ["car-dealership-management-software", "manage-a-car-yard-in-kenya"],
    image: {
      src: "/assets/kenya-auto-tech-top-50-2026.webp",
      alt: "Kenya Auto-Tech 2026: The Top 50, covering marketplaces, dealer SaaS and e-mobility",
    },
    content: [
      {
        type: "paragraph",
        text: "Walk down Ngong Road, Kiambu Road, or Mombasa Road today, and you'll see hundreds of gleaming imports lined up behind perimeter walls. On the surface, Kenya's used-car business looks the same as it did ten years ago: driven by walk-in traffic, WhatsApp status updates, and armies of independent brokers.",
      },
      {
        type: "paragraph",
        text: "Behind the scenes, however, 2026 has quietly become a watershed year for Kenyan auto-tech.",
      },
      {
        type: "paragraph",
        text: "While billion-shilling electric mobility giants dominate international venture capital headlines, a fierce, hyper-local software battle is unfolding right inside Nairobi's car yards, pitting viral, founder-led marketplaces like Motifiti against bootstrapped back-office operating systems like Car ShiftOS.",
      },
      { type: "heading", text: "Two New Contenders, Two Opposite Playbooks" },
      {
        type: "paragraph",
        text: "Between September and October 2026, two new Kenyan automotive platforms launched almost side by side. Both want to digitize how Kenyans buy and sell cars, yet they couldn't be more different in how they win traction.",
      },
      { type: "subheading", text: "1. Motifiti: The Viral Distribution Machine" },
      {
        type: "paragraph",
        text: "Launched in late September 2026 by Khalif Kairo (founder of Kai & Karo), Motifiti (motifiti.co.ke) proved overnight that in Kenyan car sales, distribution is king. Rather than taking ownership of vehicles or building heavy back-office software, Motifiti launched as a lean, low-cost aggregation marketplace connecting dealers, brokers, and private sellers directly with buyers.",
      },
      {
        type: "definitionList",
        items: [
          {
            term: "The Traction",
            description:
              "Leveraging Kairo's massive social media reach and spontaneous video reviews at partner yards, Motifiti crossed 1,000 listings within days and surged past 11,400+ listed vehicles across more than 1,300 sellers within two months.",
          },
          {
            term: "The Playbook",
            description:
              "Keep barriers to entry low, charging modest weekly or monthly listing tiers (starting from KES 500/week or KES 1,500/month for private sellers, and from KES 750/week for dealers) with zero sales commission so brokers and yards across Nairobi can upload stock immediately.",
          },
          {
            term: "The Challenge",
            description:
              "Speed brings scale, but open classified models must constantly guard against duplicate broker listings, outdated prices, and buyer skepticism.",
          },
        ],
      },
      { type: "subheading", text: "2. Car ShiftOS: The Back-Office Operating System" },
      {
        type: "paragraph",
        text: "Launched around the same window by our small, bootstrapped Nairobi software team led by [Benson Motari](/about/benson), Car ShiftOS (carshiftos.co.ke) took the exact opposite route. Instead of chasing consumer hype first, we built a [Dealership Management System (DMS)](/services) priced in Kenyan Shillings to replace the messy Excel sheets, notebooks, and WhatsApp groups running independent car yards.",
      },
      {
        type: "definitionList",
        items: [
          {
            term: "The Traction",
            description:
              "Still early-stage with a focused public catalog (featuring yards like Benz Living Motors and Karen Auto Mart), Car ShiftOS has a fraction of Motifiti's listing volume, operating as one of a small handful of dedicated local dealership software platforms in Kenya.",
          },
          {
            term: "The Playbook",
            description:
              "Hook dealers with operational software first, tracking CIF shipping, KRA duty milestones, workshop repairs, and automated yard websites, so their inventory syncs to the public marketplace automatically. To build buyer trust, we also partner with independent Kenyan auto reviewers to publish permanent, search-indexed test drives.",
          },
          {
            term: "The Challenge",
            description:
              "Convincing traditional Nairobi dealers to change their daily accounting habits is a slow, yard-by-yard grind.",
          },
        ],
      },
      {
        type: "table",
        headers: ["At a Glance", "Motifiti", "Car ShiftOS"],
        rows: [
          ["Core Identity", "High-velocity car marketplace", "B2B Car Yard OS + marketplace"],
          ["Growth Engine", "Founder reach & low-cost classifieds", "Back-office software lock-in & SEO reviews"],
          ["2026 Traction", "11,400+ listings in ~60 days", "Early-stage, focused on active yard onboarding"],
          ["Biggest Hurdle", "Keeping open listings clean & verified", "Slow behavioral adoption by dealers"],
        ],
      },
      { type: "heading", text: "Zooming Out: The Top 50 Kenyan Auto-Tech & Mobility Players" },
      {
        type: "paragraph",
        text: "To understand where Motifiti and Car ShiftOS truly sit, you have to look at the broader ecosystem. Across Kenya, roughly 60 to 80 tech-enabled startups are reshaping how vehicles are financed, assembled, tracked, and sold.",
      },
      {
        type: "paragraph",
        text: "Here is how 50 notable players stack up across five distinct battlegrounds, organized by funding, fleet scale, and market traction:",
      },
      { type: "subheading", text: "1. Car Marketplaces, Classifieds & Dealer SaaS (The Retail Battleground)" },
      { type: "paragraph", text: "Where buyer eyeballs and dealer software collide." },
      {
        type: "definitionList",
        ordered: true,
        start: 1,
        items: [
          { term: "Peach Cars", description: "The venture-backed leader (~$19.7M raised across seed, Series A, and debt) winning on trust via 225-point inspections and handled logbook transfers." },
          { term: "Jiji Kenya (Cars)", description: "Still the undisputed heavyweight for raw Kenyan consumer search traffic." },
          { term: "Autochek Africa", description: "Pan-African marketplace and digital auto-loan origination hub connecting yards to partner banks." },
          { term: "Motifiti", description: "The breakout viral marketplace of late 2026 with over 11,400 live listings." },
          { term: "Carsoko", description: "Verified dealer marketplace running custom inventory and M-Pesa deposit reconciliation software." },
          { term: "Kai & Karo", description: "High-volume digital car import and brokerage powerhouse." },
          { term: "Cheki / Carmudi Kenya", description: "Legacy pioneer of Kenyan online car classifieds." },
          { term: "Magari Deals (MDR)", description: "Established Nairobi online car portal and dealer network." },
          { term: "Maridady Motors (Digital Portal)", description: "Major Nairobi dealership operating a proprietary online sales and import platform." },
          { term: "AutoBazaar Kenya", description: "Digital listing portal for local yards and individual sellers." },
          { term: "Autofiti", description: "Online marketplace spanning passenger cars, commercial trucks, and spare parts." },
          { term: "GariSuite (by Upeosoft)", description: "An established local Dealership SaaS offering true landed-cost tracking, eTIMS invoicing, and M-Pesa reconciliation." },
          { term: "SasaCars", description: "Nairobi-built cloud showroom, gatepass, and import-tracking tool." },
          { term: "VortexERP Lite (Car Dealership Edition)", description: "Local ERP tailored for dealership accounting and stock control." },
          { term: "Jouver Kenya", description: "Cloud-based DMS localized for independent dealers." },
          { term: "[Car ShiftOS](/)", description: "Ranked among **Kenya's Top 5 Dealership Management Systems (DMS) and Top 16 retail auto-tech platforms in 2026**, Car ShiftOS is a bootstrapped Car Yard OS and marketplace built specifically for Kenyan independent dealerships to manage inventory, landed costs, workshop logs, and automated yard websites in one place." },
        ],
      },
      { type: "subheading", text: "2. E-Mobility & Battery Swapping (The Capital Magnet)" },
      { type: "paragraph", text: "Capturing the majority of institutional venture capital and debt in Kenyan auto-tech." },
      {
        type: "definitionList",
        ordered: true,
        start: 17,
        items: [
          { term: "Spiro", description: "Africa's largest electric motorbike fleet and automated battery-swap network." },
          { term: "Roam", description: "Nairobi manufacturer ($24M+ disclosed equity and debt) building Roam Air electric motorcycles and transit buses." },
          { term: "BasiGo", description: "Transforming Nairobi matatu SACCOs ($42M Series A equity and debt) with locally assembled electric buses on a Pay-As-You-Drive model." },
          { term: "ARC Ride", description: "Backed by $33.3M in September 2026 to scale Battery-as-a-Service (BaaS) swapping cabinets across Nairobi." },
          { term: "Zeno", description: "Series A startup building connected smart electric motorcycles and charging networks." },
          { term: "STIMA", description: "B2B IoT battery-swapping software deployed with major mobility and energy partners." },
          { term: "Kiri EV", description: "Local assembler of electric motorcycles, tuk-tuks, and charging gear." },
          { term: "Ewaka", description: "Seed-funded micromobility and shared electric two-wheeler platform." },
          { term: "Ecobodaa", description: "Electric boda-boda fleet and ride-hailing startup." },
          { term: "GreenWheels Africa", description: "Managed electric motorbike fleet with rent-to-own battery swaps." },
          { term: "CHAJI", description: "Pay-as-you-charge infrastructure for commercial electric three-wheelers." },
          { term: "SafiVolt", description: "Local EV charging stations and battery management systems." },
          { term: "Ecomobilus Technologies", description: "Maker of e-Mkoko, a solar-powered electric cargo handcart." },
        ],
      },
      { type: "subheading", text: "3. Auto-Fintech & Asset Financing (The Revenue Engines)" },
      { type: "paragraph", text: "Using GPS telematics and M-Pesa data to put vehicles on the road." },
      {
        type: "definitionList",
        ordered: true,
        start: 30,
        items: [
          { term: "Hakki Africa", description: "Micro-leasing and vehicle financing (~$24M disclosed funding) tailored for Uber and Bolt drivers." },
          { term: "Mogo Kenya", description: "Major digital logbook, used-car, and boda-boda financier (KES 9B+ in total local institutional and bank funding)." },
          { term: "Watu Credit", description: "Mombasa-born asset-financing powerhouse powering two- and three-wheelers across East Africa." },
          { term: "M-KOPA Mobility", description: "Pay-as-you-go digital financing for electric and petrol motorbikes." },
          { term: "Mobius Motors", description: "Local utility vehicle assembly and mass-market vehicle financing ($7M+ disclosed venture rounds prior to its 2025 Silver Box acquisition)." },
          { term: "Asaak", description: "Alternative-credit asset financing for boda-boda and delivery riders." },
          { term: "Moove (Nairobi)", description: "Revenue-based vehicle financing for ride-hailing operators." },
          { term: "Platinum Credit (Digital Auto Arm)", description: "Tech-enabled logbook loan origination." },
        ],
      },
      { type: "subheading", text: "4. Fleet Telematics, Matatu Tech & Logistics" },
      { type: "paragraph", text: "Digitizing public transit, cargo trucks, and corporate fleets." },
      {
        type: "definitionList",
        ordered: true,
        start: 38,
        items: [
          { term: "Little (Little Cab / Little Fleet)", description: "Kenyan ride-hailing, corporate shuttle, and EV fleet platform." },
          { term: "Amitruck", description: "Digital trucking marketplace matching cargo owners with vetted transporters." },
          { term: "Data Integrated Limited (DIL)", description: "Cashless fare collection and fleet OS for matatu SACCOs." },
          { term: "Smart Telematics Ltd", description: "Nairobi IoT vehicle tracking and fleet dispatch software." },
          { term: "GoBookIt", description: "All-in-one ticketing, fleet tracking, and M-Pesa OS for bus and shuttle operators." },
          { term: "Zidallie", description: "School bus management and live parent-tracking app." },
          { term: "Controltech-EA", description: "GPS telematics and fuel monitoring for commercial fleets." },
          { term: "Track Trail", description: "Anti-theft GPS immobilization relied upon by Kenyan auto-lenders." },
        ],
      },
      { type: "subheading", text: "5. Aftermarket, Spare Parts & Rentals" },
      { type: "paragraph", text: "Modernizing maintenance, parts sourcing, and vehicle access." },
      {
        type: "definitionList",
        ordered: true,
        start: 46,
        items: [
          { term: "Sparesworld", description: "Online automotive spare parts marketplace in Nairobi (sparesworld.co.ke)." },
          { term: "AutoXpress (Digital Service & E-Commerce)", description: "Kenya's largest tire and service network with online booking and fleet portals." },
          { term: "Otto Rentals", description: "Digital platform connecting travelers and corporates to vetted car rental fleets." },
          { term: "Zuru Connect", description: "Mobility and vehicle rental aggregation platform." },
          { term: "Fleetsimplify", description: "Tech platform helping car owners monetize and manage vehicles on ride-hailing apps." },
        ],
      },
      { type: "heading", text: "The Bottom Line: Who Wins the Car Yard?" },
      {
        type: "paragraph",
        text: "Kenya's automotive market doesn't have a \"winner-takes-all\" dynamic. It has a trust vs. convenience split.",
      },
      {
        type: "paragraph",
        text: "Venture-backed giants like Peach Cars will continue to dominate buyers willing to pay for inspected, hassle-free transfers. Meanwhile, Motifiti has already proven that massive social distribution can build an 11,400-car marketplace in weeks.",
      },
      {
        type: "paragraph",
        text: "For Car ShiftOS, the prize isn't winning a popularity contest on social media. It's quietly becoming the financial and operational backbone inside Nairobi's car yards, with every yard's stock feeding into the [Car ShiftOS Marketplace](https://cars.carshiftos.co.ke).",
      },
      {
        type: "cta",
        lead: "Running a car yard or selling vehicles in Kenya? Manage your import costs, automate your yard website, and list your first vehicles free.",
        linkText: "Explore Car ShiftOS",
        href: "/services",
      },
    ],
  },
  {
    slug: "2027-kenyan-car-yard-shakeout-walk-ins",
    title: "The 2027 Kenyan Car Yard Shakeout: Why Half of Nairobi's Showrooms Won't Survive on \"Walk-Ins\" Alone",
    seoTitle: "2027 Kenyan Car Yard Shakeout: Why Walk-Ins Won't Save You",
    metaDescription:
      "Nairobi's car dealership market is splitting in two. Discover why traditional walk-in yards are losing buyers in 2027 and how digital showrooms win.",
    excerpt:
      "Kenya's car retail market is splitting into digitally connected dealerships that turn stock in 30 to 45 days and walk-in yards watching cars sit for months. Here's what's driving the 2027 shakeout.",
    category: "Industry Report",
    readTime: "6 min read",
    publishedAt: "2026-12-29",
    author: { name: "Car ShiftOS", href: "/about" },
    relatedSlugs: ["manage-a-car-yard-in-kenya", "spreadsheets-vs-dealership-software"],
    image: {
      src: "/assets/2027-car-yard-shakeout.webp",
      alt: "SUVs including a Lexus and Land Cruiser Prado parked under a red tent at a Kenyan car yard",
    },
    content: [
      {
        type: "paragraph",
        text: "Drive down Kiambu Road, Ngong Road, Mombasa Road, or Waiyaki Way on a Saturday afternoon, and the inventory looks impressive. Rows of freshly washed Prados, Demios, CX-5s, and Mercedes-Benzes sit gleaming under yard tents, waiting for buyers to pull over.",
      },
      {
        type: "paragraph",
        text: "For the past decade, that physical presence was enough. Rent a prime plot along a busy Nairobi corridor, park clean stock near the road, hire a few sharp salespeople, and wait for walk-in traffic.",
      },
      { type: "paragraph", text: "Heading into 2027, that model is starting to break." },
      {
        type: "paragraph",
        text: "A widening gap is splitting Kenya's automotive retail market into two camps: modern, digitally connected dealerships that turn inventory every 30 to 45 days, and traditional \"walk-in\" yards watching their cars sit for four months while rent and other overheads eat into the margin.",
      },
      {
        type: "paragraph",
        text: "Here is what is driving that split, and what independent yard owners can change now.",
      },
      { type: "heading", text: "1. The Death of the \"Drive-By\" Buyer" },
      {
        type: "paragraph",
        text: "Five years ago, a buyer shopping for a KES 2.5 million SUV spent their weekend physically hopping from yard to yard along Kiambu Road to compare prices and trims.",
      },
      { type: "paragraph", text: "Today, that buyer has made 80% of their decision on a phone before leaving home." },
      {
        type: "definitionList",
        items: [
          {
            term: "Shortlisting happens on phones",
            description:
              "Modern buyers filter by make, year, mileage, and fuel type online, comparing three or four cars side-by-side from their living room or office.",
          },
          {
            term: "Speed wins the viewing",
            description:
              "When a buyer sends a WhatsApp enquiry at 8:30 PM on a Tuesday, the dealership that responds within five minutes with verified photos, mileage details, and clear pricing gets the physical visit. The yard waiting for them to \"just pass by on Saturday\" usually loses the sale before it starts.",
          },
          {
            term: "Invisibility is expensive",
            description:
              "If your 25 cars are sitting on prime Nairobi real estate, charging you hundreds of thousands of shillings in monthly rent, but cannot be searched, filtered, and compared online in real time, you are paying for foot traffic that keeps shrinking.",
          },
        ],
      },
      { type: "heading", text: "2. The KRA & Capital Squeeze Has Killed Guesswork Pricing" },
      { type: "paragraph", text: "Running a car yard in Kenya in 2027 leaves little room for rough estimates." },
      {
        type: "paragraph",
        text: "Between tighter KRA CRSP valuations, shifting import age cutoffs, high commercial borrowing rates, and expensive clearing and CFS charges at Mombasa, the landed cost of every unit is under pressure. You can see how quickly taxes and holding expenses stack up in our breakdown of [why used car prices in Kenya keep rising](https://cars.carshiftos.co.ke/guides/why-used-car-prices-rising-kenya-2026).",
      },
      { type: "paragraph", text: "When money costs this much to borrow, pricing by guesswork gets expensive:" },
      {
        type: "definitionList",
        items: [
          {
            term: "Underpricing winners",
            description:
              "When a dealer doesn't track exact reconditioning, spraying, detailing, and clearing costs per chassis number, they often celebrate a \"fast sale\" without realizing garage bills ate half their net margin.",
          },
          {
            term: "Overpricing slow movers",
            description:
              "Holding onto a unit for 120+ days just to protect an arbitrary asking price ties up cash that could have turned over twice in faster-moving stock.",
          },
        ],
      },
      {
        type: "paragraph",
        text: "Top-performing yards no longer manage profit in their heads or on scattered notebooks. They know the exact landed cost, days-in-stock, and break-even floor of every single vehicle on the lot.",
      },
      { type: "heading", text: "3. Why Old Yard Habits Are Costing You Leads" },
      {
        type: "paragraph",
        text: "Walk into most struggling yards and you tend to see the same three problems:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "**When a salesperson leaves, your customer list walks out with them.** If leads live on personal WhatsApp chats and paper notebooks, every staff turnover resets your sales pipeline to zero.",
          "**Disconnected inventory:** A car gets sold or reserved on Monday, yet brokers and social media pages are still advertising it on Thursday, wasting everyone's time and frustrating serious buyers.",
          "**Zero trust signals:** Kenyan buyers have grown cautious about rolled-back odometers, undisclosed accident repairs, and logbook delays. A yard that cannot immediately present clean documentation and transparent vehicle specs loses out to one that can.",
        ],
      },
      {
        type: "paragraph",
        text: "For a deeper look at fixing daily yard workflows, read our practical guide on [how to manage a car yard in Kenya](/insights/manage-a-car-yard-in-kenya).",
      },
      { type: "heading", text: "4. From \"Car Yard\" to \"Digital Showroom\": How Smart Dealers Are Winning" },
      {
        type: "paragraph",
        text: "You don't need a bigger billboard budget than the large dealerships. You need better systems for running the yard.",
      },
      {
        type: "table",
        headers: ["", "Traditional Walk-In Yard", "Modern Digital Showroom (2027)"],
        rows: [
          ["**Inventory**", "Written in books or static spreadsheets", "Live stock synced automatically to your public website and marketplace"],
          ["**Leads**", "Scattered across personal salesperson phones", "Captured centrally, assigned to staff, and tracked from enquiry to close"],
          ["**Workshop**", "Untracked garage receipts and verbal updates", "Digital job cards tied directly to each vehicle's true cost"],
          ["**Paperwork**", "Manual typing for every sale agreement", "Sale agreements filled in from the vehicle and buyer details already on file"],
          ["**Buyer Reach**", "Relies on passers-by and costly broker chains", "Calls and WhatsApp messages from buyers who found the car online"],
        ],
      },
      { type: "heading", text: "How Car ShiftOS Helps Independent Yards" },
      {
        type: "paragraph",
        text: "We built Car ShiftOS specifically for Kenyan dealerships that want to run like a large, well-organised showroom, whether they have 10 cars on the lot or 150.",
      },
      {
        type: "paragraph",
        text: "Instead of stitching together spreadsheets, accounting tools, and separate web developers, Car ShiftOS brings the day-to-day work of your dealership into one system:",
      },
      {
        type: "definitionList",
        items: [
          {
            term: "Live Showroom Sync",
            description:
              "Update a price, mark a unit reserved, or upload new arrival photos once, and your private dealership website and your listings on the [Car ShiftOS Marketplace](https://cars.carshiftos.co.ke) update instantly.",
          },
          {
            term: "Centralized Lead & Sales Control",
            description:
              "Every buyer enquiry is captured in your hub, assigned to your sales team, and tracked, so your customer records stay with the business when staff leave.",
          },
          {
            term: "Integrated Workshop & Cost Tracking",
            description:
              "Log service jobs, spare parts, and reconditioning work against the exact vehicle so you always know your true profit before closing a deal.",
          },
          {
            term: "Sale Paperwork",
            description: "Generate sale agreements and other dealership documents without retyping the same details every time.",
          },
        ],
      },
      { type: "heading", text: "Which Side of the 2027 Divide Will Your Yard Be On?" },
      {
        type: "paragraph",
        text: "Kenyan buyers haven't gone anywhere. They just aren't driving down the road hoping to spot your banner anymore. They search, compare, and message the yards that reply quickly with clear, verified information.",
      },
      {
        type: "cta",
        lead: "Ready to turn your yard into a modern digital showroom?",
        linkText: "Explore Car ShiftOS & book a demo",
        href: "/services",
      },
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getArticlesByDateDesc(): Article[] {
  return [...articles].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}
