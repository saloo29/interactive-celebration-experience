export type Reason = {
  id: number;
  category: string;
  teaser: string;
  message: string;
};

export const birthdayContent = {
  recipientName: "Taylor",
  age: 27,
  edition: "A CELEBRATION OF YOU",
  introLine: "I've been working on something special for you...",
  revealEyebrow: "A NEW CHAPTER BEGINS",
  revealTitle: "WELCOME TO 27.",
  revealSubtitle: "The world is yours.",
  memories: [
    {
      src: "/videos/birthday-01.mp4",
      caption:
        "A little celebration, a room full of warmth, and moments that made an ordinary day feel extraordinary.",
      date: "THE CELEBRATION",
    },
    {
      src: "/videos/birthday-02.mp4",
      caption:
        "The best memories are rarely planned they're found in laughter, familiar faces, and time spent together",
      date: "THE LITTLE MOMENTS",
    },
    {
      src: "/videos/birthday-03.mp4",
      caption:
        "A little celebration with favourite people, delicious cake, and all the small moments that made the day special.",
      date: "MAKING MEMORIES",
    },
  ],

  letter: `Dear Taylor,

Another year around the sun, and what a wonderful reason to celebrate!

Every year brings new experiences, unexpected adventures, lessons, and opportunities to grow. Looking back, it's amazing to see how much can happen in such a short time.

I hope you take a moment today to appreciate how far you've come, the challenges you've overcome, and all the little things that make you who you are.

As you step into another year, I hope you find the courage to pursue everything you've been dreaming about. May you experience new adventures, meaningful connections, exciting opportunities, and countless reasons to smile.

Remember to celebrate the little victories just as much as the big ones. Make time for the people who matter, explore the things that excite you, and never stop discovering new parts of yourself.

Here's to more laughter, unforgettable experiences, beautiful memories, and everything wonderful that lies ahead.

Wishing you your happiest year yet!

With love,
Your favourite person ❤️`,

  gallery: Array.from({ length: 16 }, (_, index) => ({
    id: index + 1,
    src: `/images/gallery/photo-${String(index + 1).padStart(2, "0")}.jpg`,
    caption: "",
  })),
};

export const reasons: Reason[] = [
  {
    id: 1,
    category: "THE LITTLE THINGS",
    teaser: "Your smile",
    message: "Because a genuine smile has a way of making even an ordinary day feel a little brighter.",
  },
  {
    id: 2,
    category: "THE LITTLE THINGS",
    teaser: "Your laughter",
    message: "Because laughter is contagious, and the best moments are often the ones where nobody can stop laughing.",
  },
  {
    id: 3,
    category: "THE US THINGS",
    teaser: "Our conversations",
    message: "Because the best conversations are the ones that wander from serious thoughts to completely ridiculous topics.",
  },
  {
    id: 4,
    category: "THE BIG THINGS",
    teaser: "Your ambition",
    message: "Because having dreams is wonderful, but having the courage to work towards them is even more inspiring.",
  },
  {
    id: 5,
    category: "THE SILLY THINGS",
    teaser: "Your weirdness",
    message: "Because being a little weird is what makes life interesting. Never lose the things that make you uniquely you.",
  },
  {
    id: 6,
    category: "THE LITTLE THINGS",
    teaser: "Your expressions",
    message: "Because sometimes a single expression says more than an entire conversation ever could.",
  },
  {
    id: 7,
    category: "THE US THINGS",
    teaser: "Inside jokes",
    message: "Because every great connection deserves a collection of jokes that absolutely nobody else understands.",
  },
  {
    id: 8,
    category: "THE BIG THINGS",
    teaser: "Your determination",
    message: "Because progress isn't always exciting or easy. Showing up consistently is an achievement worth celebrating.",
  },
  {
    id: 9,
    category: "THE FAVOURITE THINGS",
    teaser: "Warm hugs",
    message: "Because sometimes the best kind of comfort is a warm hug and a moment where everything else can wait.",
  },
  {
    id: 10,
    category: "THE LITTLE THINGS",
    teaser: "Your voice",
    message: "Because even the simplest conversation can become a favourite memory when it comes from someone special.",
  },
  {
    id: 11,
    category: "THE SILLY THINGS",
    teaser: "Your habits",
    message: "Because all those little habits, quirks and routines are what make a person feel familiar and wonderfully unique.",
  },
  {
    id: 12,
    category: "THE BIG THINGS",
    teaser: "Your kindness",
    message: "Because the way someone treats others says so much about who they are. Kindness never goes unnoticed.",
  },
  {
    id: 13,
    category: "THE US THINGS",
    teaser: "Our memories",
    message: "Because the smallest moments often become the stories we remember most. Here's to collecting many more.",
  },
  {
    id: 14,
    category: "THE FAVOURITE THINGS",
    teaser: "Your presence",
    message: "Because not every moment needs an elaborate plan. Sometimes simply being together is more than enough.",
  },
  {
    id: 15,
    category: "THE LITTLE THINGS",
    teaser: "Little gestures",
    message: "Because thoughtful gestures don't have to be grand. The smallest acts of care can mean the most.",
  },
  {
    id: 16,
    category: "THE BIG THINGS",
    teaser: "Your courage",
    message: "Because courage isn't about never being afraid. It's about moving forward even when the path feels uncertain.",
  },
  {
    id: 17,
    category: "THE SILLY THINGS",
    teaser: "Your calm energy",
    message: "Because there's something special about someone who can bring a little calm into an otherwise chaotic day.",
  },
  {
    id: 18,
    category: "THE US THINGS",
    teaser: "Little rituals",
    message: "Because favourite routines, spontaneous outings and familiar traditions turn ordinary days into something memorable.",
  },
  {
    id: 19,
    category: "THE FAVOURITE THINGS",
    teaser: "Your warmth",
    message: "Because feeling comfortable, appreciated and understood is one of the loveliest things in the world.",
  },
  {
    id: 20,
    category: "THE BIG THINGS",
    teaser: "Your heart",
    message: "Because a thoughtful heart can make a lasting difference in the lives of the people around it.",
  },
  {
    id: 21,
    category: "THE LITTLE THINGS",
    teaser: "Random messages",
    message: "Because an unexpected message can turn a completely ordinary afternoon into a moment worth smiling about.",
  },
  {
    id: 22,
    category: "THE US THINGS",
    teaser: "Silly moments",
    message: "Because the ability to laugh together, be spontaneous and not take everything too seriously makes life better.",
  },
  {
    id: 23,
    category: "THE SILLY THINGS",
    teaser: "Your teasing",
    message: "Because a little playful teasing keeps things interesting. Just remember that the other person gets a turn too.",
  },
  {
    id: 24,
    category: "THE FAVOURITE THINGS",
    teaser: "Your energy",
    message: "Because some people have a way of making an ordinary place feel like somewhere you want to be.",
  },
  {
    id: 25,
    category: "THE BIG THINGS",
    teaser: "Who you are",
    message: "Because becoming a better version of yourself is a journey, and every chapter deserves to be appreciated.",
  },
  {
    id: 26,
    category: "THE US THINGS",
    teaser: "Your story",
    message: "Because every meaningful connection has a story behind it, filled with unexpected turns and beautiful possibilities.",
  },
  {
    id: 27,
    category: "THE PLOT TWIST",
    teaser: "One last thing...",
    message: "Twenty-seven reasons could never capture everything worth celebrating. Here's to another year of wonderful moments. Happy birthday!",
  },
];