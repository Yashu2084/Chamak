import type {
  BentoFeature,
  CeramicComparisonRow,
  FaqItem,
  ProcessStep,
  SampleExperience,
  ServiceOffering,
} from "@/types/chamak";

export const HERO_CONTENT = {
  eyebrow: "Doorstep Car Detailing & Ceramic Care",
  headlineLine1: "Showroom Wali Chamak.",
  headlineLine2: "Seedha Aapke Parking Mein.",
  description:
    "Professional car cleaning, deep interior dry-cleaning aur ceramic protection — ab aapki society parking mein. No unnecessary trips. No hidden charges.",
  primaryCta: "Explore Packages",
  secondaryCta: "Book Your First Wash",
  trustIndicators: [
    "Professional detailing team",
    "Doorstep service",
    "Transparent pricing",
  ],
  imageSrc: "/images/suv-4.jpg",
  imageAlt:
    "Glossy black SUV parked outdoors after exterior detailing and paint protection",
};

export const SERVICES: readonly ServiceOffering[] = [
  {
    id: "exterior-detailing",
    code: "01",
    title: "Exterior Detailing",
    description:
      "Thorough multi-step exterior wash designed to lift road film, monsoon grime, and parking dust without harsh brushing.",
    highlights: [
      "Snow foam wash",
      "Alloy cleaning",
      "Paint decontamination",
      "Microfiber finishing",
    ],
    startingPackageId: "quick_foam",
    targetPackageId: "quick_foam",
    imageSrc: "/images/px-6872601.jpg",
    imageAlt: "Technician applying thick pH-neutral snow foam onto a car body",
  },
  {
    id: "interior-deep-cleaning",
    code: "02",
    title: "Interior Deep Cleaning",
    description:
      "Targeted cabin extraction and upholstery care for family cars exposed to daily commutes, food spills, and humidity.",
    highlights: [
      "Seat shampooing",
      "Carpet cleaning",
      "Dashboard conditioning",
      "Interior vacuuming",
    ],
    startingPackageId: "deep_spa",
    targetPackageId: "deep_spa",
    imageSrc: "/images/service-interior.jpg",
    imageAlt:
      "Technician cleaning perforated tan leather seats using a soft detailing brush",
  },
  {
    id: "ceramic-coating",
    code: "03",
    title: "Ceramic Coating",
    description:
      "Measured surface prep and single-stage machine polishing followed by ceramic protection for lasting gloss and easier washing.",
    highlights: [
      "Paint preparation",
      "Machine polishing",
      "Ceramic coating",
      "Hydrophobic protection",
    ],
    startingPackageId: "ceramic_shield",
    targetPackageId: "ceramic_shield",
    imageSrc: "/images/service-ceramic.jpg",
    imageAlt:
      "Detailer machine-polishing a car hood prior to ceramic coating application",
  },
  {
    id: "doorstep-maintenance",
    code: "04",
    title: "Doorstep Maintenance",
    description:
      "Scheduled upkeep right inside your apartment or society bay with self-contained tools and predictable slot timings.",
    highlights: [
      "Scheduled car cleaning",
      "Apartment parking service",
      "Convenient bookings",
      "Recurring maintenance plans",
    ],
    startingPackageId: "quick_foam",
    targetPackageId: "quick_foam",
    imageSrc: "/images/service-doorstep.jpg",
    imageAlt:
      "CHAMAK technician with compact detailing cart beside a crossover SUV in an Indian apartment stilt parking bay",
  },
] as const;

export const BENTO_FEATURES: readonly BentoFeature[] = [
  {
    number: "01",
    title: "Water Conscious Cleaning",
    description:
      "Controlled foam lance and low-flow rinse protocols keep typical exterior washes between 15 and 22 litres — a fraction of open-hose society washing.",
    detailNote: "15–22L per wash vs. 100L+ open-pipe rinsing",
    iconName: "droplets",
    imageSrc: "/images/px-6873011.jpg",
    imageAlt: "Water droplets beading neatly on glossy car paintwork",
    spanClass: "md:col-span-2",
  },
  {
    number: "02",
    title: "Self-Powered Setup",
    description:
      "Compact onboard water tanks, cordless polishers, and quiet power units mean no trailing extension cords across your society basement.",
    detailNote: "No society plug-point or water tap required",
    iconName: "battery-charging",
    imageSrc: "/images/detail-6872152.jpg",
    imageAlt: "Detailer carrying a compact high-pressure lance beside a black car",
    spanClass: "md:col-span-1",
  },
  {
    number: "03",
    title: "Paint-Safe Process",
    description:
      "Dedicated, color-coded microfiber towels separate paintwork, glass, alloy wheels, and cabin trim so brake grit never touches clearcoat.",
    detailNote: "4-zone separated microfiber system",
    iconName: "shield-check",
    imageSrc: "/images/bento-detailing.jpg",
    imageAlt: "Detailer operating a dual-action machine polisher on clearcoat",
    spanClass: "md:col-span-1",
  },
  {
    number: "04",
    title: "Professional Team",
    description:
      "Trained technicians follow a documented pre-service walkaround and post-wash inspection checklist before handing keys back.",
    detailNote: "Verified SOP & handover checklist",
    iconName: "user-check",
    spanClass: "md:col-span-1",
  },
  {
    number: "05",
    title: "Convenient Scheduling",
    description:
      "Pick morning, midday, or late-afternoon 2-hour arrival windows synced with your apartment security gate permissions.",
    detailNote: "8 AM, 12 PM & 4 PM daily slots",
    iconName: "calendar-clock",
    spanClass: "md:col-span-1",
  },
  {
    number: "06",
    title: "Transparent Pricing",
    description:
      "Rates are calculated clearly by vehicle body segment upfront. Any optional stain or hard-water treatment is quoted before work begins.",
    detailNote: "Zero unapproved add-on charges",
    iconName: "receipt",
    spanClass: "md:col-span-3",
  },
] as const;

export const CERAMIC_COMPARISON_ROWS: readonly CeramicComparisonRow[] = [
  {
    criterion: "Main purpose",
    regularWash: "Removes loose surface dust and daily road grime",
    waxTeflon: "Adds short-term surface gloss and mild slickness",
    chamakCeramic:
      "Semi-permanent chemical bond protecting prepared clearcoat",
  },
  {
    criterion: "Typical durability",
    regularWash: "Until next commute or dust storm",
    waxTeflon: "Usually a few weeks to a couple of months",
    chamakCeramic:
      "Depends on coating grade, prep quality, and wash care",
  },
  {
    criterion: "Water repellency",
    regularWash: "None — water sheets flat and traps dust",
    waxTeflon: "Moderate beading that fades with detergent washes",
    chamakCeramic:
      "Tight hydrophobic beading that makes routine rinsing easier",
  },
  {
    criterion: "Paint preparation",
    regularWash: "Basic rinse and shampoo",
    waxTeflon: "Minimal hand buffing over existing swirls",
    chamakCeramic:
      "Decon wash + single-stage machine polish before application",
  },
  {
    criterion: "Maintenance",
    regularWash: "Frequent washing; prone to dry-cloth swirl marks",
    waxTeflon: "Requires frequent re-application",
    chamakCeramic:
      "pH-neutral washes and clean microfiber drying keep coating healthy",
  },
  {
    criterion: "Price range",
    regularWash: "₹499 onwards (CHAMAK Quick Foam & Vac)",
    waxTeflon: "Low upfront cost, repeated spend over time",
    chamakCeramic: "₹4,499 onwards (CHAMAK Ceramic Shield, by car size)",
  },
] as const;

export const HOW_IT_WORKS_STEPS: readonly ProcessStep[] = [
  {
    number: "01",
    title: "Select Your Package",
    description:
      "Choose your car category and detailing tier with transparent upfront pricing.",
    iconName: "package-check",
  },
  {
    number: "02",
    title: "Choose Your Time Slot",
    description:
      "Reserve an 8 AM, 12 PM, or 4 PM window and share your society parking details.",
    iconName: "calendar",
  },
  {
    number: "03",
    title: "Our Team Arrives",
    description:
      "Our self-equipped crew checks in at your society gate and sets up at your bay.",
    iconName: "truck",
  },
  {
    number: "04",
    title: "Enjoy the Chamak",
    description:
      "Inspect your freshly detailed car in person with zero mess left on the floor.",
    iconName: "sparkles",
  },
] as const;

export const SAMPLE_EXPERIENCES: readonly SampleExperience[] = [
  {
    id: "sample-1",
    firstName: "Rohan",
    cityArea: "Apartment Resident",
    vehicleModel: "Hyundai Creta",
    servicePurchased: "Package B: Deep Spa & Dry Clean",
    quote:
      "Having seat shampooing and AC vent cleaning done right in our basement bay saved my entire Saturday afternoon. The cabin dried evenly and smelled clean without heavy artificial perfume.",
    isSampleLabel: "Illustrative Sample Feedback (Pre-Launch Preview)",
  },
  {
    id: "sample-2",
    firstName: "Meera",
    cityArea: "Working Professional",
    vehicleModel: "Honda City",
    servicePurchased: "Package A: Quick Foam & Vac",
    quote:
      "What stood out was separate microfibers for wheels and paint, plus no soapy puddles left across the neighbouring parking slot. Upfront ₹550 pricing matched the final receipt.",
    isSampleLabel: "Illustrative Sample Feedback (Pre-Launch Preview)",
  },
  {
    id: "sample-3",
    firstName: "Siddharth",
    cityArea: "Gated Society Resident",
    vehicleModel: "Mahindra XUV700",
    servicePurchased: "Package C: Chamak Ceramic Shield",
    quote:
      "They walked me through swirl marks under an inspection lamp before polishing, explained what single-stage correction can and cannot remove, and finished on schedule in covered parking.",
    isSampleLabel: "Illustrative Sample Feedback (Pre-Launch Preview)",
  },
] as const;

export const FAQS: readonly FaqItem[] = [
  {
    id: "doorstep-service",
    question: "Does CHAMAK provide doorstep service?",
    answer:
      "Yes. CHAMAK operates directly inside residential apartment complexes, gated societies, and private parking bays across serviceable urban zones. You simply book a slot and share your society and parking bay details.",
  },
  {
    id: "water-electricity",
    question: "Do I need to arrange water or electricity?",
    answer:
      "No. Our mobile setup carries measured water tanks, cordless equipment, and quiet portable power for routine washes and interior detailing. If a full ceramic polish requires extended bay access, our team confirms society permissions with you in advance.",
  },
  {
    id: "ceramic-older-cars",
    question: "Is ceramic coating suitable for older cars?",
    answer:
      "In most cases, yes — provided the clearcoat is intact and not peeling or heavily oxidized. Before applying CHAMAK Ceramic Shield, our technician inspects paint thickness and swirl depth and explains realistic expectations before starting.",
  },
  {
    id: "interior-duration",
    question: "How long does interior dry-cleaning take?",
    answer:
      "Package B (Deep Spa & Dry Clean) typically takes 2 to 2.5 hours depending on vehicle size and upholstery condition. Fabric seats usually feel lightly damp right after extraction and dry completely within a few hours with windows cracked or airflow.",
  },
  {
    id: "multiple-cars",
    question: "Can I book for multiple cars?",
    answer:
      "Yes. You can submit separate bookings for each vehicle or mention multiple family cars via our WhatsApp concierge so we can schedule consecutive slots in the same society.",
  },
  {
    id: "apartment-societies",
    question: "Do you serve apartment societies?",
    answer:
      "Yes, apartment and gated society parking bays are our primary focus. Our team uses water-conscious foam protocols and keeps surrounding bays clean and dry to comply with RWA and facility guidelines.",
  },
  {
    id: "reschedule",
    question: "How can I reschedule?",
    answer:
      "Share your booking reference (e.g. CHM-XXXXXX-XXXXXX) on WhatsApp or via our booking desk prior to your slot window, and we will move your appointment to the next available slot at no rescheduling fee.",
  },
  {
    id: "rain-policy",
    question: "What happens if it rains?",
    answer:
      "If your car is parked in covered or stilt parking, exterior, interior, and ceramic services proceed normally. For uncovered open-air bays during rain, we contact you before dispatch to reschedule or switch to covered-area interior detailing.",
  },
] as const;
