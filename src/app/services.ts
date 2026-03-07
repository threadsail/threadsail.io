export interface PricingTier {
  name: string;
  price: string;
  period: string;
  description?: string;
  features: string[];
}

export interface ContentSection {
  heading: string;
  body: string;
  imageUrl?: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  tagline?: string;
  url: string;
  accent: "red" | "emerald" | "amber" | "violet";
  imageUrl: string;
  imageUrl2?: string;
  imageUrl3?: string;
  quote?: string;
  sections: ContentSection[];
  pricing: [PricingTier, PricingTier, PricingTier];
}

export const services: Service[] = [
  {
    id: "iep-mobile",
    name: "IEP Mobile",
    description:
      "A simple classroom schedule and activity application that helps consolidate data and share with admin and parents.",
    longDescription:
      "IEP Mobile keeps classroom schedules, activities, and student information in one place. Teachers can log activities and progress, while admins and parents get clear, up-to-date visibility without extra tools or paperwork. Built to reduce duplication and make sharing data between school and home straightforward.",
    tagline: "One place for schedules, activities, and sharing.",
    url: "https://iepmobile.threadsail.io",
    accent: "red",
    imageUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&q=80",
    imageUrl2: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=80",
    imageUrl3: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1200&q=80",
    quote: "Less paperwork, more time with students.",
    sections: [
      {
        heading: "Schedules and activities in one view",
        body: "Teachers see the day at a glance and log activities without switching apps. Schedules stay in sync so everyone—admin, support staff, and substitutes—has the same view. Add notes and attach evidence so progress is clear and auditable.",
        imageUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80",
      },
      {
        heading: "Share with admin and parents",
        body: "Send updates and reports to administrators and families from one place. Parents get visibility into schedules and activities without extra logins or emails. Admins can pull reports and monitor compliance across classrooms without chasing spreadsheets.",
        imageUrl: "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&q=80",
      },
      {
        heading: "Built for the classroom",
        body: "IEP Mobile is designed around how teachers and schools actually work. Simple forms, clear workflows, and mobile-friendly access mean less training and faster adoption. Data stays consolidated so you spend less time on data entry and more on what matters.",
      },
    ],
    pricing: [
      {
        name: "Monthly",
        price: "$29",
        period: "per month",
        features: ["Up to 3 classrooms", "Schedule & activity tracking", "Admin & parent sharing", "Email support"],
      },
      {
        name: "Yearly",
        price: "$279",
        period: "per year",
        description: "Save 20%",
        features: ["Up to 3 classrooms", "Schedule & activity tracking", "Admin & parent sharing", "Priority support", "Annual reports"],
      },
      {
        name: "School",
        price: "Custom",
        period: "contact us",
        features: ["Unlimited classrooms", "District-wide deployment", "SSO & data export", "Dedicated success manager"],
      },
    ],
  },
  {
    id: "aegis",
    name: "Aegis",
    description:
      "A straightforward mobile ticket system built for speed and efficiency.",
    longDescription:
      "Aegis is a mobile-first ticketing system designed for fast submission and resolution. Create, assign, and track tickets from any device with minimal taps. Built for teams that need to move quickly—less form-filling, more action.",
    tagline: "Create, assign, resolve—fast.",
    url: "https://aegis.threadsail.io",
    accent: "emerald",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80",
    imageUrl2: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&q=80",
    imageUrl3: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&q=80",
    quote: "Fewer taps from report to resolution.",
    sections: [
      {
        heading: "Submit tickets in seconds",
        body: "Open the app, describe the issue, add a photo if needed, and submit. No long forms or duplicate entries. Tickets are created and routed automatically so the right person sees them right away.",
        imageUrl: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80",
      },
      {
        heading: "Built for speed",
        body: "Assign, update, and close tickets from your phone or desktop. Status and history stay in one place so everyone knows where things stand. Notifications keep assignees and requesters in the loop without extra meetings.",
        imageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
      },
      {
        heading: "Efficiency at every step",
        body: "Aegis is built to remove friction. Simple workflows, clear priorities, and fast search mean your team spends less time in the tool and more time fixing issues. Scale from a small team to organization-wide without changing how you work.",
      },
    ],
    pricing: [
      {
        name: "Monthly",
        price: "$19",
        period: "per month",
        features: ["Up to 5 agents", "Unlimited tickets", "Mobile app", "Email support"],
      },
      {
        name: "Yearly",
        price: "$179",
        period: "per year",
        description: "Save 21%",
        features: ["Up to 5 agents", "Unlimited tickets", "Mobile app", "Priority support", "SLA options"],
      },
      {
        name: "Enterprise",
        price: "Custom",
        period: "contact us",
        features: ["Unlimited agents", "Custom workflows", "API & integrations", "Dedicated support"],
      },
    ],
  },
  {
    id: "harbor",
    name: "Harbor",
    description:
      "A marketplace for used items connecting schools and corporations with recyclers and resellers in one spot.",
    longDescription:
      "Harbor brings schools, corporations, recyclers, and resellers together in a single marketplace. List surplus or used items, find buyers, and keep equipment in use instead of in landfills. One place to connect supply with demand and simplify reuse.",
    tagline: "Where surplus meets second life.",
    url: "https://harbor.threadsail.io",
    accent: "amber",
    imageUrl: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1200&q=80",
    imageUrl2: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&q=80",
    imageUrl3: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=1200&q=80",
    quote: "One marketplace for reuse.",
    sections: [
      {
        heading: "List once, reach many",
        body: "Schools and corporations can list surplus furniture, equipment, and supplies in one place. Recyclers and resellers browse by category, location, and condition. No more scattered spreadsheets or missed connections—everyone meets in Harbor.",
        imageUrl: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&q=80",
      },
      {
        heading: "Connect with recyclers and resellers",
        body: "Buyers and sellers find each other through a single marketplace. Filter by item type, volume, and pickup or delivery. Messaging and simple workflows keep transactions smooth so more items stay in use instead of in the dumpster.",
        imageUrl: "https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=800&q=80",
      },
      {
        heading: "Simplify reuse at scale",
        body: "Whether you're a district offloading old devices or a reseller sourcing inventory, Harbor reduces the friction of reuse. Clear listings, search, and contact tools make it easier to connect supply with demand and turn surplus into value.",
      },
    ],
    pricing: [
      {
        name: "Monthly",
        price: "$49",
        period: "per month",
        features: ["Up to 50 listings", "Buyer & seller matching", "Basic analytics", "Email support"],
      },
      {
        name: "Yearly",
        price: "$469",
        period: "per year",
        description: "Save 20%",
        features: ["Up to 50 listings", "Buyer & seller matching", "Analytics & reports", "Priority support", "Bulk listing tools"],
      },
      {
        name: "Organization",
        price: "Custom",
        period: "contact us",
        features: ["Unlimited listings", "Multi-site management", "API access", "Dedicated account manager"],
      },
    ],
  },
];
