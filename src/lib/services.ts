export type Service = {
  slug: string;
  name: string;
  title: string; // SEO title (without brand)
  summary: string;
  intro: string;
  conditions: string[];
  approach: string[];
};

export const services: Service[] = [
  {
    slug: "orthopaedic-physiotherapy",
    name: "Orthopaedic",
    title: "Orthopaedic Physiotherapy at Home in Pune",
    summary: "Back and neck pain, frozen shoulder, knee and joint problems, arthritis.",
    intro:
      "Bone, joint and muscle problems respond best to a plan built around how you move day to day. Your physiotherapist assesses posture, range of motion and strength at home, then treats the cause rather than only the pain.",
    conditions: ["Lower back pain and sciatica", "Neck pain and cervical spondylosis", "Frozen shoulder", "Knee pain and osteoarthritis", "Tennis elbow and heel pain"],
    approach: ["Detailed movement and posture assessment", "Manual therapy and mobilisation", "Targeted strengthening and stretching", "Ergonomic advice for your home and workplace"],
  },
  {
    slug: "neurological-physiotherapy",
    name: "Neurological",
    title: "Neuro Physiotherapy at Home in Pune (Stroke, Parkinson's)",
    summary: "Stroke, Parkinson's, balance problems, nerve and spinal cord conditions.",
    intro:
      "Recovery after a neurological event is gradual and repetition-driven. Practising in your own home, on your own stairs and floors, helps new skills carry over into daily life.",
    conditions: ["Stroke (paralysis) recovery", "Parkinson's disease", "Balance and gait problems", "Facial palsy and nerve injuries", "Spinal cord conditions"],
    approach: ["Functional assessment of strength, tone and balance", "Task-based retraining for walking and transfers", "Family training so practice continues between visits", "Regular outcome reviews"],
  },
  {
    slug: "post-surgery-physiotherapy",
    name: "Post-surgery and fracture",
    title: "Post-Surgery and Fracture Rehab at Home in Pune",
    summary: "Gentle, staged rehab after joint replacement, ligament repair or a broken bone.",
    intro:
      "Early, well-paced rehab protects the surgery and restores movement faster. Your therapist works with your surgeon's protocol and progresses you at a safe pace.",
    conditions: ["Knee and hip replacement", "ACL and ligament repair", "Fracture rehabilitation", "Spine surgery recovery", "Shoulder and rotator cuff repair"],
    approach: ["Follows your surgeon's protocol", "Swelling, pain and wound-safe mobility work", "Progressive strengthening and gait training", "Return-to-activity goals"],
  },
  {
    slug: "sports-injury-physiotherapy",
    name: "Sports injury",
    title: "Sports Injury Physiotherapy at Home in Pune",
    summary: "Sprains, strains and tears, with a return-to-play plan that fits your sport.",
    intro:
      "Whether you run, play cricket or hit the gym, the aim is to get you back safely and lower the chance of the injury returning.",
    conditions: ["Ankle sprains", "Hamstring and groin strains", "Runner's knee", "Shoulder instability", "Overuse injuries"],
    approach: ["Injury assessment and load management", "Hands-on treatment and taping advice", "Sport-specific strength and mobility", "Graded return-to-play plan"],
  },
  {
    slug: "elderly-care-physiotherapy",
    name: "Elderly care",
    title: "Physiotherapy for Senior Citizens at Home in Pune",
    summary: "Mobility, strength and fall prevention in the comfort of familiar surroundings.",
    intro:
      "For older adults, getting to a clinic can be the hardest part of treatment. Home visits keep care consistent, and exercises are tailored to your space and energy.",
    conditions: ["Fall risk and poor balance", "Weakness after illness or hospital stay", "Arthritis and stiffness", "Osteoporosis", "Reduced independence in daily tasks"],
    approach: ["Balance and strength programme", "Safe-home advice to reduce fall risk", "Gentle joint mobility work", "Walking aid training"],
  },
  {
    slug: "paediatric-physiotherapy",
    name: "Paediatric",
    title: "Paediatric Physiotherapy at Home in Pune",
    summary: "Developmental delay, cerebral palsy and posture support, with parents involved.",
    intro:
      "Children learn best in a place where they feel safe. Sessions use play to build strength and coordination, and parents learn how to continue the work between visits.",
    conditions: ["Developmental delay", "Cerebral palsy", "Torticollis", "Flat feet and toe-walking", "Post-fracture rehab in children"],
    approach: ["Age-appropriate developmental assessment", "Play-based therapy", "Parent coaching and home programme", "Progress tracked against milestones"],
  },
  {
    slug: "womens-health-physiotherapy",
    name: "Women's health",
    title: "Women's Health Physiotherapy at Home in Pune",
    summary: "Pregnancy and postnatal recovery, pelvic floor and posture care.",
    intro:
      "Pregnancy, childbirth and menopause bring physical changes that physiotherapy can support. Sessions are private, unhurried and held at home.",
    conditions: ["Pregnancy back and pelvic pain", "Postnatal recovery", "Pelvic floor weakness", "Diastasis recti", "Posture and neck pain"],
    approach: ["Private, respectful assessment", "Safe exercise for each trimester and postnatal stage", "Pelvic floor and core retraining", "Advice on daily activity and lifting"],
  },
  {
    slug: "cardiac-respiratory-physiotherapy",
    name: "Cardiac and respiratory",
    title: "Cardiac and Chest Physiotherapy at Home in Pune",
    summary: "Breathing exercises and gradual conditioning after heart or lung illness.",
    intro:
      "After heart surgery, a long illness or lung infection, breathing and stamina take time to return. A supervised, gradual programme at home helps you rebuild safely.",
    conditions: ["Post-cardiac surgery rehab", "COPD and asthma", "Recovery after pneumonia or COVID-19", "Breathlessness on exertion", "Deconditioning after hospital stay"],
    approach: ["Breathing and airway-clearance techniques", "Monitored, graded walking and exercise", "Energy-conservation tips", "Clear signs to stop and call your doctor"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
