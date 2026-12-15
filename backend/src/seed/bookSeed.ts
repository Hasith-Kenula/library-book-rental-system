import { CreateBookInput } from "../types/bookTypes";

const bookSeedData: CreateBookInput[] = [
  {
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    description:
      "A fantasy adventure about Bilbo Baggins and his unexpected journey.",
    category: "Fiction",
    formats: [
      {
        format: "Paperback",
        availableCopies: 5,
      },
      {
        format: "Hardcover",
        availableCopies: 25,
      },
    ],
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    description:
      "A practical guide to building good habits and breaking bad ones.",
    category: "Non-Fiction",
    formats: [
      {
        format: "Paperback",
        availableCopies: 5,
      },
      {
        format: "E-Book",
        availableCopies: 20,
      },
      {
        format: "Hardcover",
        availableCopies: 25,
      },
    ],
  },
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    description:
      "A guide to writing readable, maintainable, and quality software.",
    category: "Academic",
    formats: [
      {
        format: "E-Book",
        availableCopies: 20,
      },
      {
        format: "Hardcover",
        availableCopies: 25,
      },
    ],
  },
  {
    title: "Harry Potter and the Philosopher's Stone",
    author: "J.K. Rowling",
    description:
      "A young boy discovers that he is a wizard and enters a magical world.",
    category: "Fiction",
    formats: [
      {
        format: "Paperback",
        availableCopies: 5,
      },
      {
        format: "E-Book",
        availableCopies: 20,
      },
      {
        format: "Hardcover",
        availableCopies: 25,
      },
    ],
  },
  {
    title: "Spider-Man: Blue",
    author: "Jeph Loeb",
    description:
      "A graphic novel exploring Peter Parker's memories and relationships.",
    category: "Comics",
    formats: [
      {
        format: "Paperback",
        availableCopies: 5,
      },
      {
        format: "E-Book",
        availableCopies: 20,
      },
      {
        format: "Hardcover",
        availableCopies: 25,
      },
    ],
  },
  {
    title: "1984",
    author: "George Orwell",
    description:
      "A dystopian novel about surveillance and totalitarian government.",
    category: "Fiction",
    formats: [
      {
        format: "Paperback",
        availableCopies: 5,
      },
      {
        format: "E-Book",
        availableCopies: 20,
      },
      {
        format: "Hardcover",
        availableCopies: 25,
      },
    ],
  },
  {
    title: "Pride and Prejudice",
    author: "Jane Austen",
    description: "A classic novel about love, family, and social expectations.",
    category: "Fiction",
    formats: [
      {
        format: "Paperback",
        availableCopies: 5,
      },
      {
        format: "E-Book",
        availableCopies: 20,
      },
      {
        format: "Hardcover",
        availableCopies: 25,
      },
    ],
  },
  {
    title: "The Alchemist",
    author: "Paulo Coelho",
    description: "A young shepherd travels in search of his personal legend.",
    category: "Fiction",
    formats: [
      {
        format: "E-Book",
        availableCopies: 20,
      },
      {
        format: "Hardcover",
        availableCopies: 25,
      },
    ],
  },
  {
    title: "Sapiens",
    author: "Yuval Noah Harari",
    description:
      "An exploration of human history and the development of civilization.",
    category: "Non-Fiction",
    formats: [
      {
        format: "Paperback",
        availableCopies: 5,
      },

      {
        format: "Hardcover",
        availableCopies: 25,
      },
    ],
  },
  {
    title: "Think and Grow Rich",
    author: "Napoleon Hill",
    description:
      "A self-development book about personal success and achievement.",
    category: "Non-Fiction",
    formats: [
      {
        format: "Paperback",
        availableCopies: 5,
      },
      {
        format: "E-Book",
        availableCopies: 20,
      },
      {
        format: "Hardcover",
        availableCopies: 25,
      },
    ],
  },
  {
    title: "The Psychology of Money",
    author: "Morgan Housel",
    description:
      "Lessons about money, behavior, and financial decision-making.",
    category: "Non-Fiction",
    formats: [
      {
        format: "Paperback",
        availableCopies: 5,
      },
      {
        format: "E-Book",
        availableCopies: 20,
      },
      {
        format: "Hardcover",
        availableCopies: 25,
      },
    ],
  },
  {
    title: "Introduction to Algorithms",
    author: "Thomas H. Cormen",
    description:
      "A comprehensive academic introduction to algorithms and problem-solving.",
    category: "Academic",
    formats: [
      {
        format: "Paperback",
        availableCopies: 5,
      },
      {
        format: "E-Book",
        availableCopies: 20,
      },
      {
        format: "Hardcover",
        availableCopies: 25,
      },
    ],
  },
  {
    title: "The Pragmatic Programmer",
    author: "David Thomas and Andrew Hunt",
    description: "Practical guidance for becoming a better software developer.",
    category: "Academic",
    formats: [
      {
        format: "Paperback",
        availableCopies: 5,
      },
      {
        format: "E-Book",
        availableCopies: 20,
      },
      {
        format: "Hardcover",
        availableCopies: 25,
      },
    ],
  },
  {
    title: "Database System Concepts",
    author: "Abraham Silberschatz",
    description:
      "An academic introduction to database systems and database management.",
    category: "Academic",
    formats: [
      {
        format: "Paperback",
        availableCopies: 5,
      },
      {
        format: "E-Book",
        availableCopies: 20,
      },
      {
        format: "Hardcover",
        availableCopies: 25,
      },
    ],
  },
  {
    title: "Physics for Scientists and Engineers",
    author: "Raymond A. Serway",
    description:
      "An introductory textbook covering fundamental physics concepts.",
    category: "Academic",
    formats: [
      {
        format: "Paperback",
        availableCopies: 5,
      },
      {
        format: "E-Book",
        availableCopies: 20,
      },
      {
        format: "Hardcover",
        availableCopies: 25,
      },
    ],
  },
  {
    title: "Naruto Vol. 1",
    author: "Masashi Kishimoto",
    description:
      "The beginning of Naruto's journey to become a respected ninja.",
    category: "Comics",
    formats: [
      {
        format: "Paperback",
        availableCopies: 5,
      },
      {
        format: "E-Book",
        availableCopies: 20,
      },
      {
        format: "Hardcover",
        availableCopies: 25,
      },
    ],
  },
  {
    title: "Batman: Year One",
    author: "Frank Miller",
    description: "A graphic novel exploring the early days of Batman.",
    category: "Comics",
    formats: [
      {
        format: "Paperback",
        availableCopies: 5,
      },
      {
        format: "E-Book",
        availableCopies: 20,
      },
      {
        format: "Hardcover",
        availableCopies: 25,
      },
    ],
  },
  {
    title: "Calvin and Hobbes",
    author: "Bill Watterson",
    description:
      "A comic collection following the imaginative adventures of a boy and his tiger.",
    category: "Comics",
    formats: [
      {
        format: "Paperback",
        availableCopies: 5,
      },
      {
        format: "E-Book",
        availableCopies: 20,
      },
      {
        format: "Hardcover",
        availableCopies: 25,
      },
    ],
  },
  {
    title: "The Art of War",
    author: "Sun Tzu",
    description: "An ancient classic about strategy, leadership, and planning.",
    category: "Non-Fiction",
    formats: [
      {
        format: "Paperback",
        availableCopies: 5,
      },
    ],
  },
  {
    title: "Dune",
    author: "Frank Herbert",
    description:
      "A science fiction adventure about power, politics, and survival on the desert planet Arrakis.",
    category: "Fiction",
    formats: [
      {
        format: "Hardcover",
        availableCopies: 25,
      },
    ],
  },
];

export default bookSeedData;
