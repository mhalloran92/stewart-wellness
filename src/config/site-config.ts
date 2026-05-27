export const siteConfig = {
  name: "Stewart Wellness Center",
  fullName: "Stewart Wellness Center",
  description: "Patient-centered chiropractic, nutritional counseling, and natural healing in Pittsburgh's North Hills",
  nav: [
    { id: "hero", label: "Overview" },
    { id: "book", label: "Book Now" },
    { id: "trust", label: "Provider" },
    { id: "testimonials", label: "Results" },
    { id: "logistics", label: "What to Expect" },
  ],
  // Primary author used by existing components (TrustSection, HeroSection)
  author: {
    name: "Dr. Roger Stewart",
    title: "Doctor of Chiropractic",
    initials: "RS",
    bio: "Founder of Stewart Wellness Center with 25+ years of experience in chiropractic care, nutritional counseling, and natural healing.",
    fullBio: "Dr. Roger Stewart founded Stewart Wellness Center in 1988 and has spent over 25 years helping patients in Pittsburgh's North Hills achieve lasting relief through chiropractic care, nutritional counseling, and natural healing. He was voted \"Best Chiropractor\" by Pittsburgh Tribune readers in 2011.",
    image: "/placeholder-practitioner.jpg",
  },
  authors: [
    {
      name: "Dr. Roger Stewart",
      title: "Doctor of Chiropractic",
      initials: "RS",
      bio: "Founder of Stewart Wellness Center with 25+ years of experience in chiropractic care, nutritional counseling, and natural healing.",
      fullBio: "Dr. Roger Stewart founded Stewart Wellness Center in 1988 and has spent over 25 years helping patients in Pittsburgh's North Hills achieve lasting relief through chiropractic care, nutritional counseling, and natural healing. He was voted \"Best Chiropractor\" by Pittsburgh Tribune readers in 2011.",
      image: "/placeholder-practitioner.jpg",
    },
    {
      name: "Dr. Ryan Stewart",
      title: "Doctor of Chiropractic",
      initials: "RYS",
      bio: "Focuses on functional medicine, nutrition, and advanced modalities. Joined the practice in 2017.",
      fullBio: "Dr. Ryan Stewart joined Stewart Wellness Center in 2017, bringing expertise in functional medicine, nutrition, and advanced treatment modalities. His focus on whole-body wellness and natural healing complements the practice's patient-centered philosophy.",
      image: "/placeholder-practitioner.jpg",
    },
  ],
  location: {
    city: "Pittsburgh",
    address: "Pittsburgh's North Hills, PA",
  },
  contact: {
    phone: "(412) 322-1945",
    email: "stewartwellnesscenter@gmail.com",
  },
  calendly: {
    url: "https://calendly.com/michael-halloranai/30min",
  },
  theme: {
    primary: "#0066FF",
  },
  credentials: [
    "Doctors of Chiropractic",
    "Nutritional counseling and natural healing specialists",
    "Serving Pittsburgh's North Hills since 1988",
  ],
  services: [
    {
      id: "chiropractic",
      name: "Chiropractic Care",
      focus: "Spinal and joint adjustments to relieve pain, restore alignment, and support natural healing",
      duration: "20 min",
      idealFor: "All patients · Ongoing care",
      frequency: "Often scheduled weekly, then tapered as symptoms improve.",
      price: "Starting at $80",
      calendlyUrl: "https://calendly.com/michael-halloranai/posture-desk-relief-visit",
    },
    {
      id: "nutritional",
      name: "Nutritional Counseling",
      focus: "Personalized nutrition plans to support healing, reduce inflammation, and optimize wellness",
      duration: "30 min",
      idealFor: "Patients seeking whole-body care",
      frequency: "Typically every 2–4 weeks as part of a wellness plan.",
      price: "Starting at $95",
      calendlyUrl: "https://calendly.com/michael-halloranai/standard-adjustment",
    },
    {
      id: "natural-healing",
      name: "Natural Healing",
      focus: "Drug-free therapies and The Stewart Healing System for lasting relief without medication",
      duration: "30 min",
      idealFor: "Patients seeking alternatives to medication",
      frequency: "Commonly every 3–6 weeks depending on treatment goals.",
      price: "Starting at $95",
      calendlyUrl: "https://calendly.com/michael-halloranai/mobility-movement-session",
    },
    {
      id: "new-patient",
      name: "New Patient Consultation",
      focus: "Full intake, health history review, exam, and personalized care plan",
      duration: "45 min",
      idealFor: "New patients · First visit",
      frequency: "One-time visit to begin your care plan.",
      price: "Starting at $140",
      calendlyUrl: "https://calendly.com/michael-halloranai/30min",
    },
  ],
  wellnessGoal: {
    title: "Your Wellness Goal",
    description: "Maintain a consistent care schedule for optimal spinal health and whole-body wellness.",
  },
  approach: [
    {
      title: "Patient-centered care",
      text: "Every treatment plan customized to the individual.",
    },
    {
      title: "Natural alternatives",
      text: "Drug-free solutions using The Stewart Healing System.",
    },
    {
      title: "Whole-body wellness",
      text: "Prevention, nutrition, and healthy lifestyle education.",
    },
  ]
};
