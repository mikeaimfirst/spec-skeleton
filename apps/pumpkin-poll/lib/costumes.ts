export type Category = "Funniest" | "Scariest" | "Most Creative";

export interface Costume {
  id: string;
  name: string;
  category: Category;
  /** Local image path relative to /public, e.g. "/costumes/witch.svg" */
  image: string;
  /** Baseline vote count baked into seed data. */
  votes: number;
}

/** Seed costumes shipped with the app. These are never mutated. */
export const SEED_COSTUMES: Costume[] = [
  {
    id: "costume-001",
    name: "Zombie Accountant",
    category: "Funniest",
    image: "/costumes/zombie-accountant.svg",
    votes: 12,
  },
  {
    id: "costume-002",
    name: "Haunted Scarecrow",
    category: "Scariest",
    image: "/costumes/haunted-scarecrow.svg",
    votes: 9,
  },
  {
    id: "costume-003",
    name: "Galaxy Witch",
    category: "Most Creative",
    image: "/costumes/galaxy-witch.svg",
    votes: 15,
  },
  {
    id: "costume-004",
    name: "Pumpkin King",
    category: "Scariest",
    image: "/costumes/pumpkin-king.svg",
    votes: 7,
  },
  {
    id: "costume-005",
    name: "Disco Skeleton",
    category: "Funniest",
    image: "/costumes/disco-skeleton.svg",
    votes: 11,
  },
  {
    id: "costume-006",
    name: "Cyber Vampire",
    category: "Most Creative",
    image: "/costumes/cyber-vampire.svg",
    votes: 14,
  },
  {
    id: "costume-007",
    name: "Tiny Ghost",
    category: "Funniest",
    image: "/costumes/tiny-ghost.svg",
    votes: 18,
  },
  {
    id: "costume-008",
    name: "Shadow Wraith",
    category: "Scariest",
    image: "/costumes/shadow-wraith.svg",
    votes: 6,
  },
];
