export type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  imageId: string;
};

export const services: Service[] = [
  {
    slug: 'assisted-living',
    title: 'Assisted Living',
    shortDescription: 'Personalized care in a supportive, home-like environment, promoting independence and well-being.',
    longDescription: 'Our Assisted Living program is designed for individuals who value their independence but require some assistance with daily activities. We provide personalized care plans, including help with medication management, bathing, dressing, and mobility. Residents enjoy our vibrant community life, nutritious meals, and a wide range of social and recreational activities, all within a safe and secure environment. Our compassionate staff is available 24/7 to ensure comfort and peace of mind.',
    imageId: 'service-assisted',
  },
  {
    slug: 'memory-care',
    title: 'Memory Care',
    shortDescription: 'Specialized support for residents with Alzheimer\'s and dementia in a secure, nurturing setting.',
    longDescription: 'Our Memory Care program offers a safe, structured, and compassionate environment for residents with Alzheimer\'s disease and other forms of dementia. Our specially trained staff provides person-centered care that focuses on maintaining cognitive function and enhancing quality of life. We use evidence-based approaches, including sensory stimulation and reminiscence therapy, in a secure setting designed to reduce agitation and encourage safe exploration. Families can rest assured knowing their loved ones are receiving expert, dignified care.',
    imageId: 'service-memory',
  },
  {
    slug: 'respite-care',
    title: 'Respite Care',
    shortDescription: 'Short-term stays providing caregivers a break, with full access to our amenities and care.',
    longDescription: 'Caring for a loved one can be demanding. Our Respite Care program offers short-term stays for seniors, providing primary caregivers with a well-deserved break to rest and recharge. Respite residents receive the same high-quality care and have full access to our community\'s amenities, including delicious meals, engaging activities, and 24-hour support. Whether it\'s for a few days or a few weeks, we provide a safe and welcoming home-away-from-home.',
    imageId: 'service-respite',
  },
];

export const virtualTourImages = [
  {
    id: "tour-lobby",
    title: "Welcoming Lobby"
  },
  {
    id: "tour-room",
    title: "Private Resident Room"
  },
  {
    id: "tour-dining",
    title: "Spacious Dining Hall"
  },
  {
    id: "tour-garden",
    title: "Peaceful Garden & Walkways"
  },
  {
    id: "tour-common",
    title: "Social Common Area"
  },
];
