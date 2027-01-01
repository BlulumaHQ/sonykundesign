export interface CaseStudySection {
  title: string;
  content: string;
  /** Which CMS screenshot to show with this section. */
  image?: "mobile" | "page";
  imageAlt?: string;
}

export interface CaseStudyVersion {
  /** Portfolio slug in the central CMS (screenshots come from there). */
  cmsSlug: string;
  label: string;
  direction: string;
  url: string;
}

export interface CaseStudyComparison {
  intro: string;
  rows: { aspect: string; a: string; b: string }[];
  aBestFor: string;
  bBestFor: string;
}

export interface CaseStudyDecision {
  chosen: "A" | "B";
  heading: string;
  paragraphs: string[];
}

export interface CaseStudyBrand {
  intro: string;
  deliverables: string[];
  mockups: { src: string; alt: string; caption: string }[];
}

export interface CaseStudy {
  slug: string;
  name: string;
  subtitle: string;
  /** Portfolio slug in the central CMS; hero screenshots come from there. */
  cmsSlug: string;
  heroAlt: string;
  /** Production site. Omitted for concepts that were not launched. */
  liveUrl?: string;
  overview: string;
  sections: CaseStudySection[];
  versions: { a: CaseStudyVersion; b: CaseStudyVersion };
  comparison: CaseStudyComparison;
  /** Only for projects where the client chose and launched one version. */
  decision?: CaseStudyDecision;
  brand?: CaseStudyBrand;
  result: string;
}

export const caseStudies: Record<string, CaseStudy> = {
  "one-park-home": {
    slug: "one-park-home",
    name: "One Park Home",
    subtitle: "Residential Sales Website — Two Design Concepts",
    cmsSlug: "one-park-home-a",
    heroAlt: "One Park residential sales website concept displayed on a laptop",
    overview:
      "One Park is a community of three terraced towers around a private park in Central Richmond, with move-in-ready 1, 2 and 3 bedroom homes. We designed two complete website concepts for its sales launch, each taking a different route to the same goal: getting qualified buyers to register.\n\nVersion A leads with mood and lifestyle imagery, and sends buyers on to separate pages. Version B turns the park and its amenities into one continuous story that ends in a registration form. Comparing them side by side shows how the same content can be shaped for different kinds of buyers.",
    sections: [
      {
        title: "Architectural Visual Language",
        content:
          "Real estate buyers respond strongly to visual presentation. Both concepts use large photography of the real buildings and homes, and both take the ring from the One Park logo and use it as a window onto the project.",
        image: "mobile",
        imageAlt: "One Park responsive website concept on mobile",
      },
      {
        title: "Built Around Registration",
        content:
          "Both concepts lead to the same action: register for more information. They differ in how the buyer gets there — through short teasers and separate pages, or down a single page.",
      },
    ],
    versions: {
      a: {
        cmsSlug: "one-park-home-a",
        label: "Version A",
        direction: "Editorial & image-led",
        url: "https://oneparkhome-a.designpreview.dev/",
      },
      b: {
        cmsSlug: "one-park-home-b",
        label: "Version B",
        direction: "One-page story & conversion-led",
        url: "https://oneparkhome-b.designpreview.dev/",
      },
    },
    comparison: {
      intro:
        "Both concepts use the same buildings, the same facts and the same ring from the logo. Where they part ways is in what they say first and how they lead a buyer to register.",
      rows: [
        {
          aspect: "First impression",
          a: "“You Will Flourish Here” in a refined serif over full-width photography, with a home interior framed inside the logo ring. Register Now sits beside View Floorplans, and four image tiles follow.",
          b: "“A park, held by three towers.” The private park appears inside the logo ring on a deep plum background, with a “Now selling” label and two actions: Register now and Amenities.",
        },
        {
          aspect: "Content depth",
          a: "Short teasers for Location, Interiors and Amenities, each linking to its own section page.",
          b: "Everything on one page: an interactive list of amenities (private park, Wellness Wing, Sungiven Foods), a gallery of completed homes, and Richmond Centre across the street.",
        },
        {
          aspect: "Registration",
          a: "Register Now buttons repeat through the page and lead to a separate contact step.",
          b: "The full registration form, with a choice of bedrooms, is built into the page beside the presentation centre address, hours and phone numbers.",
        },
        {
          aspect: "Credibility",
          a: "A “Designed and Built by” band credits the developer, architect, builder and engineer.",
          b: "Credibility comes from what is already there: photos of finished homes and amenities, and a presentation centre buyers can visit.",
        },
        {
          aspect: "Tone",
          a: "Quiet, gallery-like and aspirational.",
          b: "Warm and confident — reads like a walk through the community.",
        },
      ],
      aBestFor:
        "Brand-led launches where the goal is to make an emotional first impression and let the sales team handle the details.",
      bBestFor:
        "Move-in-ready inventory, where buyers are comparing options right now and want to see the homes, the amenities and the form in one visit.",
    },
    result:
      "Two fully built directions gave the team a clear, side-by-side choice between an emotional, image-led launch and a one-page tour that ends in registration — both on brand, both mobile-ready.",
  },
  presotea: {
    slug: "presotea",
    name: "Presotea",
    subtitle: "Brand Website — Two Design Concepts",
    cmsSlug: "presotea-a",
    heroAlt: "Presotea bubble tea brand website concept displayed on a laptop",
    overview:
      "Presotea is an international bubble tea brand, founded in Taiwan in 2006, known for brewing every cup fresh with its espresso-style tea extraction. We designed two complete website concepts for its BC presence, each telling the Presotea story in a different way.\n\nVersion A is a brand-forward showcase built around the menu and the app. Version B is a playful, hands-on page: visitors pick a tea, see how a cup is pulled, and can enquire about opening their own store.",
    sections: [
      {
        title: "Brand Driven Visual Identity",
        content:
          "Both concepts extend Presotea's in-store brand into the digital space through its colours, product photography and energetic layouts.",
        image: "mobile",
        imageAlt: "Presotea mobile website concept",
      },
      {
        title: "Product Centered Experience",
        content:
          "Drinks are the hero in both directions. Version A opens on the menu; Version B lets visitors choose a tea first.",
      },
    ],
    versions: {
      a: {
        cmsSlug: "presotea-a",
        label: "Version A",
        direction: "Brand showcase & menu-first",
        url: "https://presotea-a.designpreview.dev/",
      },
      b: {
        cmsSlug: "presotea-b",
        label: "Version B",
        direction: "Interactive & franchise-ready",
        url: "https://presotea-b.designpreview.dev/",
      },
    },
    comparison: {
      intro:
        "The same brand, the same drinks and the same promise — fresh tea, freshly made. The two concepts differ in who they speak to first and what they ask that visitor to do.",
      rows: [
        {
          aspect: "Opening message",
          a: "“Fresh Tea, Fresh Made.” over full-width drink photography, with two clear actions: View our menu and Find a store.",
          b: "“Every cup, pulled fresh.” with an interactive tea picker — green, flower, black, matcha or SenCha — and the same two actions: See the menu and Find a store.",
        },
        {
          aspect: "Storytelling",
          a: "Three quick reasons to believe: fresh ingredients, Teapresso technology and a fifth-generation tea heritage.",
          b: "How a cup is pulled in three steps, a guide to five teas, and the brand story since 2006.",
        },
        {
          aspect: "Menu",
          a: "Today's picks plus six menu categories.",
          b: "Four all-time favourites, with links to the full menu.",
        },
        {
          aspect: "Main conversion",
          a: "Customers: order ahead with the Presotea app, find a store, get in touch.",
          b: "Customers and partners: three BC stores to visit, and a franchise enquiry form built into the page.",
        },
        {
          aspect: "Tone",
          a: "Warm, polished and appetizing — closer to a café menu.",
          b: "Bold and playful — chunky lettering and bright green invite people to tap and explore.",
        },
      ],
      aBestFor:
        "Driving everyday customer visits and app orders, where speed to the menu and the nearest store matters most.",
      bBestFor:
        "Brand building and franchise growth, where the page has to win over tea drinkers and future store owners in one visit.",
    },
    result:
      "Two complete directions showed how one brand can be presented as a polished menu-and-app experience or as a playful, interactive page that also supports franchise expansion.",
  },
  "btn-real-estate": {
    slug: "btn-real-estate",
    name: "BTN Real Estate Services",
    subtitle: "Brand Identity + Logo + Website + Marketing Design",
    cmsSlug: "btn-a",
    heroAlt: "BTN hotel development advisory website displayed on a laptop",
    liveUrl: "https://btnpro.ca/",
    overview:
      "BTN is a Vancouver hospitality-focused real estate consultancy. It helps landowners find the highest-value hotel outcome for a site, validate it through the proforma, plan the rezoning and permit pathway, and line up the right brand and delivery team.\n\nWe created BTN's complete brand package — logo, colour palette, typography and marketing materials — and then designed and built its website in two directions before the team chose the one that launched at btnpro.ca.",
    sections: [
      {
        title: "Professional Brand Identity",
        content:
          "The logo and identity system were designed to communicate stability and trust, essential qualities in the real estate advisory sector.",
        image: "page",
        imageAlt: "BTN website inner page",
      },
      {
        title: "Corporate Website Structure",
        content:
          "The website explains BTN's services, projects, process and partner ecosystem through a clear, professional layout built for owners and investors.",
      },
    ],
    versions: {
      a: {
        cmsSlug: "btn-a",
        label: "Version A",
        direction: "Consultative & solution-first",
        url: "https://btnpro.ca/",
      },
      b: {
        cmsSlug: "btn-b",
        label: "Version B",
        direction: "Problem-led & conversion-focused",
        url: "https://btn-b.designpreview.dev/",
      },
    },
    comparison: {
      intro:
        "Both versions open with the same promise — “Proforma-Driven Hotel Development Advisory for the Lower Mainland” — and both show hotel-scale architecture in the hero. The difference is in how they lead an owner from that first line to a conversation.",
      rows: [
        {
          aspect: "First impression",
          a: "A magazine cover: each slide is an “issue” with a cover line — “Your site, as a hotel.” — over full-width architecture, with a quiet “Start a Conversation” button in the header.",
          b: "A numbered walkthrough: four slides that start from the owner's land — “Your land. Modelled as a hotel.” — with an “Evaluate Your Site” button in the header.",
        },
        {
          aspect: "Page structure",
          a: "Solution-first: straight into “We Convert Underutilised Property Into Hospitality Value”, where BTN sits in the market and its core differentiators.",
          b: "Problem-first: why hospitality projects are undervalued, then “Sound familiar?” with four costly mistakes, then BTN as the solution.",
        },
        {
          aspect: "Calls to action",
          a: "Evaluate Your Site, View Projects and Start a Conversation — invitations to talk.",
          b: "Evaluate Your Site, See Results and Get a Proforma-First Assessment — repeated prompts to act.",
        },
        {
          aspect: "Layout",
          a: "Editorial two-column sections that read like a consultancy profile.",
          b: "Centred, high-contrast sections with numbered pain points — closer to a sales landing page.",
        },
        {
          aspect: "Tone",
          a: "Calm, expert and advisory.",
          b: "Urgent and persuasive.",
        },
      ],
      aBestFor:
        "Relationship-driven, high-value advisory work, where trust and credibility matter more than a fast click.",
      bBestFor:
        "Campaign traffic and lead generation, where visitors need a strong reason to act on their first visit.",
    },
    decision: {
      chosen: "A",
      heading: "Why Version A was the right fit",
      paragraphs: [
        "BTN's clients are landowners and real estate owners weighing major investment decisions. They don't buy hotel development advice from a hard sell — they look for a partner who sounds measured, credible and in control.",
        "Version A speaks that language. It leads with what BTN does rather than what is going wrong, keeps the calls to action consultative, and uses a clean white header that puts the new full-colour logo front and centre. Version B was the stronger lead-generation page, but its urgency suited a campaign better than a long-term advisory brand.",
      ],
    },
    brand: {
      intro:
        "We designed BTN's brand identity so that every touchpoint — from the website to a proposal on a client's desk — looks like it comes from the same firm. The mockups below show the identity applied across typical brand touchpoints.",
      deliverables: [
        "Logo design — primary lockup and standalone triangle mark",
        "Brand colour palette — deep navy and blues with a bronze accent",
        "Typography system built on Inter",
        "Marketing materials",
        "Website design and development",
        "On-page SEO",
      ],
      mockups: [
        { src: "/images/case-study/btn/btn-system.webp", alt: "BTN logo, triangle mark, colour palette and typography", caption: "Logo, mark, palette and typography" },
        { src: "/images/case-study/btn/btn-signage.webp", alt: "BTN logo on a construction site hoarding banner in Vancouver", caption: "Site hoarding banner" },
        { src: "/images/case-study/btn/btn-cards.webp", alt: "BTN business cards on navy paper", caption: "Business cards" },
        { src: "/images/case-study/btn/btn-realestate-sign.webp", alt: "BTN logo on a real estate yard sign", caption: "Real estate sign" },
        { src: "/images/case-study/btn/btn-mobile.webp", alt: "BTN logo on a phone screen", caption: "Mobile" },
      ],
    },
    result:
      "BTN now has a complete, consistent brand and a live website at btnpro.ca that positions it as a credible advisory partner for complex hospitality and real estate projects.",
  },
};
