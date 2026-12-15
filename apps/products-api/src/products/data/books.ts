import type { Book } from "../dto/book.dto";

const books: Array<Book> = [
  {
    id: 1,
    name: "Designing Data-Intensive Applications",
    image: "https://covers.openlibrary.org/b/isbn/9781449373320-L.jpg",
    description:
      "Martin Kleppmann's definitive guide to the big ideas behind reliable, scalable, and maintainable data systems. Covers replication, partitioning, transactions, distributed consensus, batch processing, and stream processing in clear engineering depth.",
    shortDescription:
      "The definitive guide to building reliable, scalable, and maintainable distributed data systems.",
    price: 49,
  },
  {
    id: 2,
    name: "Clean Code",
    image: "https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg",
    description:
      "Robert C. Martin's classic handbook of agile software craftsmanship. Learn how to write readable, maintainable functions, classes, and tests, recognize code smells, and refactor messy codebases into clean, expressive software.",
    shortDescription:
      "A handbook of agile software craftsmanship for writing clean, maintainable, and testable code.",
    price: 39,
  },
  {
    id: 3,
    name: "The Pragmatic Programmer",
    image: "https://covers.openlibrary.org/b/isbn/9780135957059-L.jpg",
    description:
      "David Thomas and Andrew Hunt share timeless lessons on career mastery, orthogonality, DRY principles, tracer bullets, debugging, and pragmatic architecture for modern software engineers.",
    shortDescription:
      "Timeless software engineering practices and mental models for shipping resilient systems.",
    price: 45,
  },
  {
    id: 4,
    name: "Clean Architecture",
    image: "https://covers.openlibrary.org/b/isbn/9780134494166-L.jpg",
    description:
      "A practical guide to software structure and design by Robert C. Martin. Explores SOLID principles, component cohesion, dependency inversion, and how to isolate core business rules from frameworks and databases.",
    shortDescription:
      "A craftsman's guide to modular software architecture, SOLID principles, and clean boundaries.",
    price: 42,
  },
  {
    id: 5,
    name: "Refactoring",
    image: "https://covers.openlibrary.org/b/isbn/9780134757599-L.jpg",
    description:
      "Martin Fowler's essential catalog of safe, incremental code transformations. Demonstrates how to improve the design of existing codebases step by step while keeping tests green.",
    shortDescription:
      "Improving the design of existing code through safe, disciplined, test-backed refactoring patterns.",
    price: 47,
  },
  {
    id: 6,
    name: "Effective TypeScript",
    image: "https://covers.openlibrary.org/b/isbn/9781492053743-L.jpg",
    description:
      "Dan Vanderkam presents 62 specific ways to improve your TypeScript code. Covers type inference, structural typing, type narrowing, generics, and designing rock-solid APIs for full-stack TypeScript apps.",
    shortDescription:
      "62 actionable items for mastering TypeScript's type system, inference, and API design.",
    price: 38,
  },
  {
    id: 7,
    name: "AI Engineering",
    image: "https://covers.openlibrary.org/b/isbn/9781098166304-L.jpg",
    description:
      "Chip Huyen's practical guide to building production applications with foundation models. Covers evaluation methodologies, prompt engineering, RAG, agents, finetuning, inference optimization, and real-world AI system architecture.",
    shortDescription:
      "Building reliable, scalable production applications with foundation models, RAG, and AI agents.",
    price: 54,
  },
  {
    id: 8,
    name: "Hands-On Machine Learning",
    image: "https://covers.openlibrary.org/b/isbn/9781098125974-L.jpg",
    description:
      "Aurélien Géron's bestselling hands-on guide to machine learning and deep learning with Scikit-Learn, Keras, and TensorFlow. Walks through end-to-end ML pipelines, neural networks, transformers, and deployment.",
    shortDescription:
      "Concepts, tools, and techniques to build intelligent systems with Scikit-Learn, Keras, and TensorFlow.",
    price: 56,
  },
  {
    id: 9,
    name: "Deep Learning",
    image: "https://covers.openlibrary.org/b/isbn/9780262035613-L.jpg",
    description:
      "Ian Goodfellow, Yoshua Bengio, and Aaron Courville's foundational textbook on deep learning. Explains the mathematical foundations, optimization algorithms, convolutional and sequence models, and generative architectures.",
    shortDescription:
      "The foundational textbook on deep neural networks, optimization, and modern generative models.",
    price: 62,
  },
];

export default books;
