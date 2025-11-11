export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  role: string[];
  roleDescription?: string;
  category: "personal" | "contracting";
  thumbnail: string;
  images: string[];
  gifs?: string[];
}

export const projects: Project[] = [
  // Contracting Work
  {
    id: "pins-and-needles",
    title: "Pins and Needles",
    shortDescription: "A cute, crochet themed sidescrolling platformer with advanced movement mechanics.",
    fullDescription: "Pins and Needles is a 2D platformer project with advanced movement elements. Play as Stitch and travel through multiple sewed-on stages to defeat the tyrannical Pin King.",
    role: ["UI Development", "Game Architecture", "Physics Systems", "Particle Effects", "User Feedback Mechanics"],
    roleDescription: "Pins and Needles was one of my first freelancing contracts. I was the sole programmer for the project. This was my first collaborative project as well. I worked closely with an artist and level designer on the team to create the final demo over the course of around three months.",
    category: "contracting",
    thumbnail: "/images/PinsAndNeedles/Screenshot_1.png",
    images: [
      "/images/PinsAndNeedles/Screenshot_1.png",
      "/images/PinsAndNeedles/Screenshot_2.png",
      "/images/PinsAndNeedles/Screenshot_3.png",
      "/images/PinsAndNeedles/Screenshot_4.png",
      "/images/PinsAndNeedles/Screenshot_5.png",
      "/images/PinsAndNeedles/Screenshot_6.png",
      "/images/PinsAndNeedles/Screenshot_7.png",
      "/images/PinsAndNeedles/Screenshot_8.png",
    ],
  },
  {
    id: "minesweeper",
    title: "Minesweeper (Nintendo Switch Port)",
    shortDescription: "A recreation of minesweeper for the nintendo switch featuring RPG elements",
    fullDescription: "Minesweeper for the Nintendo Switch is a 2D puzzle game in which the player combs a field of tiles for randomly placed bombs. This project is a reimagining of the eponymous minesweeper desktop game, featuring rpg elements. The project was never released, but it was an amazing experience.",
    role: ["Game Programming", "Console Compatibility", "Dialogue Trees", "Tutorial System"],
    roleDescription: "I was the game programmer for this project, writing code in C# and working in the Unity Engine. I worked closely with artists and sound designers to create this project, which made it a really fun experience. This was also my first project intended for a console release, so console compatibility was a primary focus. I also implemented dialogue trees for the game's mascot, who guided the player through the tutorial and provided feedback.",
    category: "contracting",
    thumbnail: "/images/MineSweeper/Screenshot_1.png",
    images: [
      "/images/MineSweeper/Screenshot_1.png",
      "/images/MineSweeper/Screenshot_2.png",
      "/images/MineSweeper/Screenshot_3.png",
      "/images/MineSweeper/Screenshot_4.png",
      "/images/MineSweeper/Screenshot_5.png",
    ],
  },
  {
    id: "project-soul",
    title: "Project Soul",
    shortDescription: "A 2D roguelike adventure",
    fullDescription: "Project Soul was the stand-in name for an untitled 2d roguelike. This was a story driven project, set in Japan during the edo period. It follows a pair of siblings battling through enemies utilizing elemental abilities and weapons. This was the dream project of a passionate gamer who contracted my help to get the project off the ground. As far as I know, the project was never finished.",
    role: ["Core Movement System", "Weapon System", "Modular Ability Design"],
    roleDescription: "My task for this project was to construct the core movement and weapon system. I designed a modular system that would allow for easy implementation of future abilities. The movement was inspired by the super smash brothers series, letting the player use air dashes to have increased control.",
    category: "contracting",
    thumbnail: "/images/ProjectSoul/ProjectSoul.png",
    images: ["/images/ProjectSoul/ProjectSoul.png"],
    gifs: [
      "/images/ProjectSoul/Movement.gif",
      "/images/ProjectSoul/RPG.gif",
      "/images/ProjectSoul/Rock Rapture.gif",
    ],
  },
  {
    id: "nintendo-labo",
    title: "Untitled Nintendo Labo Project",
    shortDescription: "A Tower defense game with AI integration for the Nintendo Labo",
    fullDescription: "A Tower defense game with AI integration for the Nintendo Labo. This unique project combined physical cardboard constructions with digital gameplay.",
    role: ["Game Programming", "AI Integration", "Nintendo Labo Integration"],
    category: "contracting",
    thumbnail: "/images/NintendoLabo/Screenshot_6.png",
    images: ["/images/NintendoLabo/Screenshot_6.png"],
    gifs: ["/images/NintendoLabo/LaboGif.gif"],
  },
  // Personal Projects
  {
    id: "target-blitz",
    title: "Target Blitz",
    shortDescription: "A simple, but addictive aim training mobile game",
    fullDescription: "Target Blitz was a simple 2D action game I built over the course of a week. It features global leaderboards.",
    role: ["Solo Developer"],
    category: "personal",
    thumbnail: "/images/TargetBlitz/Title.png",
    images: [
      "/images/TargetBlitz/Screenshot_1.png",
      "/images/TargetBlitz/Screenshot_2.png",
      "/images/TargetBlitz/Screenshot_3.png",
      "/images/TargetBlitz/Screenshot_4.png",
    ],
    gifs: ["/images/TargetBlitz/Gameplay.gif"],
  },
  {
    id: "walljump",
    title: "Walljump",
    shortDescription: "An infinite scroller for mobile platforms utilizing walljump mechanics",
    fullDescription: "Walljump was a more serious attempt at a simple, yet addictive mobile game. Its an infinite scroller following a ninja bouncing from wall to wall, avoiding obstacles, to escape a spiraling tower.",
    role: ["Solo Developer"],
    category: "personal",
    thumbnail: "/images/JustWalljump/WalljumpCard.png",
    images: [
      "/images/JustWalljump/Screenshot_1.png",
      "/images/JustWalljump/Screenshot_2.png",
      "/images/JustWalljump/Screenshot_3.png",
    ],
    gifs: ["/images/JustWalljump/Gameplay.gif"],
  },
  {
    id: "insert-title-text-here",
    title: "Insert Title Text Here",
    shortDescription: "An entry for the Ludum Dare game jam.",
    fullDescription: "Insert Title Text Here is a thematic 2D platformer. Control an untitled player navigating through the world of limbo, where the player is unable to see themselves and the incoming obstacles concurrently. World Building and instruction are handled through an omnipotent, philosophy loving narrator. I only ended up being able to work on this game for about 20 hours out of the 48 hour gamejam, but I'm proud of the fluid game mechanics and interesting idea around fulfilling the theme, 'Start with Nothing'.",
    role: ["Solo Developer", "Game Jam Entry"],
    category: "personal",
    thumbnail: "/images/InsertTitleTextHere/Title.png",
    images: [
      "/images/InsertTitleTextHere/SS1.png",
      "/images/InsertTitleTextHere/SS2.png",
    ],
    gifs: ["/images/InsertTitleTextHere/Gif.gif"],
  },
  {
    id: "finding-the-way",
    title: "Finding The Way",
    shortDescription: "A flappy bird clone",
    fullDescription: "Finding the Way was another mobile game I built while still getting familiar with the unity engine. I released the project on the IOS and android app stores. It's a simple clone of the viral mobile game, flappy bird, featuring popular memes from the time. It featured an in game store, where players could use coins earned in game to unlock new characters.",
    role: ["Solo Developer"],
    category: "personal",
    thumbnail: "/images/FindingTheWay/Title.png",
    images: [
      "/images/FindingTheWay/SS1.png",
      "/images/FindingTheWay/SS2.png",
    ],
  },
];

export const getProjectById = (id: string): Project | undefined => {
  return projects.find((project) => project.id === id);
};

export const getProjectsByCategory = (category: "personal" | "contracting"): Project[] => {
  return projects.filter((project) => project.category === category);
};
