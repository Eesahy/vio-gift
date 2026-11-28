// Theme and occasion cards shown on the site. The products themselves come from the API;
// the starter catalogue for seeding lives in the backend (scripts/data/seed-products.js).

export const themeCards = [
  // General Themes
  { id: "friendship", name: "Friendship", image: "https://images.unsplash.com/photo-1739912061342-280525e3c20f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", description: "Honor meaningful connections" },
  { id: "mum", name: "Mum", image: "https://images.unsplash.com/photo-1770022006632-f065c8f02c85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", description: "Show her your love and gratitude" },
  { id: "dad", name: "Dad", image: "https://images.unsplash.com/photo-1762874925436-e7ad69caabe1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", description: "Premium gifts for the best dad" },
  { id: "husband", name: "Husband", image: "https://images.unsplash.com/photo-1762874925436-e7ad69caabe1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", description: "Thoughtful wellness for him" },
  { id: "wife", name: "Wife", image: "https://images.unsplash.com/photo-1770022006632-f065c8f02c85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", description: "Luxury care she deserves" },
  { id: "couple", name: "Couple", image: "https://images.unsplash.com/photo-1739912061342-280525e3c20f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", description: "Shared moments of wellness" },
  { id: "newbaby", name: "New Baby", image: "https://images.unsplash.com/photo-1762874925436-e7ad69caabe1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", description: "Welcome precious new beginnings" },
  { id: "corporate", name: "Corporate", image: "https://images.unsplash.com/photo-1762874925436-e7ad69caabe1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", description: "Professional elegance for business" },
  { id: "kids", name: "Kids", image: "https://images.unsplash.com/photo-1723962807917-ffab0600929c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", description: "Fun & healthy treats for little ones" },
  { id: "teacher", name: "Teacher", image: "https://images.unsplash.com/photo-1760074057726-e94ee8ff1eb4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", description: "Celebrate those who inspire" },
  { id: "teenager", name: "Teenager", image: "https://images.unsplash.com/photo-1723962807917-ffab0600929c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", description: "Cool wellness for modern teens" },
  { id: "boss", name: "Boss", image: "https://images.unsplash.com/photo-1762874925436-e7ad69caabe1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", description: "Premium gifts for exceptional leaders" },
  { id: "uncle", name: "Uncle", image: "https://images.unsplash.com/photo-1762874925436-e7ad69caabe1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", description: "For the uncle with great taste" },
  { id: "aunty", name: "Aunty", image: "https://images.unsplash.com/photo-1770022006632-f065c8f02c85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", description: "Curated warmth for the aunty" },
  { id: "grandma", name: "Grandma", image: "https://images.unsplash.com/photo-1770022006632-f065c8f02c85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", description: "Gentle wellness for grandma" },
  { id: "grandpa", name: "Grandpa", image: "https://images.unsplash.com/photo-1762874925436-e7ad69caabe1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", description: "Timeless quality for grandpa" },
  { id: "brother", name: "Brother", image: "https://images.unsplash.com/photo-1723962807917-ffab0600929c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", description: "Celebrating the brotherhood bond" },
  { id: "sister", name: "Sister", image: "https://images.unsplash.com/photo-1770022006632-f065c8f02c85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", description: "For the sister who lights your world" },
];

export const themeDisplayNames = {
  ramadan: "Ramadan", eid: "Eid", friendship: "Friendship", mum: "Mum", dad: "Dad",
  husband: "Husband", wife: "Wife", couple: "Couple", newbaby: "New Baby",
  corporate: "Corporate", kids: "Kids", teacher: "Teacher", teenager: "Teenager",
  boss: "Boss", uncle: "Uncle", aunty: "Aunty", grandma: "Grandma", grandpa: "Grandpa",
  brother: "Brother", sister: "Sister", wedding: "Wedding", retirement: "Retirement",
  graduation: "Graduation", housewarming: "Housewarming", promotion: "Promotion",
  thankyou: "Thank You", congratulations: "Congratulations",
};

export const occasionCards = [
  { id: "ramadan", name: "Ramadan", image: "https://images.unsplash.com/photo-1642582431503-5276a6b9798d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", description: "Sacred moments, beautifully curated" },
  { id: "eid", name: "Eid", image: "https://images.unsplash.com/photo-1762874925436-e7ad69caabe1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", description: "Celebrate with wellness and joy" },
  { id: "wedding", name: "Wedding", image: "https://images.unsplash.com/photo-1739912061342-280525e3c20f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", description: "Celebrating love and new beginnings" },
  { id: "graduation", name: "Graduation", image: "https://images.unsplash.com/photo-1723962807917-ffab0600929c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", description: "Marking every achievement" },
  { id: "retirement", name: "Retirement", image: "https://images.unsplash.com/photo-1762874925436-e7ad69caabe1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", description: "A tribute to a lifetime of dedication" },
  { id: "housewarming", name: "Housewarming", image: "https://images.unsplash.com/photo-1767281076118-3b3562ce9707?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", description: "Bless every new home with warmth" },
  { id: "promotion", name: "Promotion", image: "https://images.unsplash.com/photo-1762874925436-e7ad69caabe1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", description: "Celebrate professional milestones" },
  { id: "thankyou", name: "Thank You", image: "https://images.unsplash.com/photo-1645549826194-1956802d83c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", description: "Gratitude expressed beautifully" },
  { id: "congratulations", name: "Congratulations", image: "https://images.unsplash.com/photo-1762874925436-e7ad69caabe1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800", description: "Mark every milestone with joy" },
];
