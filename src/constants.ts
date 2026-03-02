export interface Sher {
  urdu: string;
  translation: string;
}

export interface Memory {
  id: number;
  title: string;
  description: string;
  image: string;
  date: string;
}

export const SHERS: Sher[] = [
  {
    urdu: "تمہاری سالگرہ پر یہ دعا ہے میری\nکہ تم ہمیشہ مسکراتی رہو",
    translation: "On your birthday, this is my prayer: May you always keep smiling."
  },
  {
    urdu: "تمہاری محبت ہی میری زندگی کا حاصل ہے\nتم ہو تو سب کچھ ہے، تم نہیں تو کچھ بھی نہیں",
    translation: "Your love is the achievement of my life. If you are there, everything is there; without you, there is nothing."
  },
  {
    urdu: "خدا کرے کہ تمہاری ہر خوشی لازوال ہو\nاور تمہارا ہر خواب حقیقت بن جائے",
    translation: "May God make your every happiness eternal, and may your every dream come true."
  }
];

export const MEMORIES: Memory[] = [
  {
    id: 1,
    title: "The First Meeting",
    description: "The day our worlds collided and everything changed forever.",
    image: "https://picsum.photos/seed/love1/800/600",
    date: "A beautiful day in the past"
  },
  {
    id: 2,
    title: "Our First Trip",
    description: "Exploring the world hand in hand, creating memories that last a lifetime.",
    image: "https://picsum.photos/seed/love2/800/600",
    date: "Summer of Love"
  },
  {
    id: 3,
    title: "The Proposal",
    description: "When I asked you to be mine forever, and you said yes.",
    image: "https://picsum.photos/seed/love3/800/600",
    date: "The most nervous day of my life"
  },
  {
    id: 4,
    title: "Everyday Magic",
    description: "It's the little things—the morning coffee, the late-night talks.",
    image: "https://picsum.photos/seed/love4/800/600",
    date: "Every single day"
  }
];
