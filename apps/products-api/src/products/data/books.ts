import type { Book } from "../dto/book.dto";

const books: Array<Book> = [
  // ── AI & LLMs (Core Focus) ──────────────────────────────────────────────
  {
    id: 1,
    name: "AI Engineering",
    author: "Chip Huyen",
    year: 2025,
    category: "AI & LLMs",
    tags: ["LLMs", "RAG", "AI Agents", "Evaluation", "Production AI"],
    rating: 4.9,
    image: "https://covers.openlibrary.org/b/isbn/9781098166304-L.jpg",
    description:
      "Chip Huyen's definitive guide to building production applications with foundation models. Covers evaluation methodologies, prompt engineering, RAG, AI agents, finetuning, inference optimization, and real-world AI system architecture.",
    shortDescription:
      "Building reliable, scalable production applications with foundation models, RAG, and AI agents.",
    price: 54,
    isLatest: true,
    isRecommended: true,
    isPopular: true,
  },
  {
    id: 2,
    name: "Hands-On Large Language Models",
    author: "Jay Alammar & Maarten Grootendorst",
    year: 2024,
    category: "AI & LLMs",
    tags: ["LLMs", "Transformers", "Embeddings", "RAG", "Fine-Tuning"],
    rating: 4.9,
    image: "https://covers.openlibrary.org/b/isbn/9781098150969-L.jpg",
    description:
      "A richly illustrated, practical guide to understanding and building with Large Language Models. Covers tokenization, attention, semantic search, RAG, multimodal LLMs, and fine-tuning open-weight models.",
    shortDescription:
      "Language understanding and generation explained visually with hands-on LLM workflows.",
    price: 58,
    isLatest: true,
    isRecommended: true,
    isPopular: true,
  },
  {
    id: 3,
    name: "Build a Large Language Model (From Scratch)",
    author: "Sebastian Raschka",
    year: 2024,
    category: "AI & LLMs",
    tags: ["LLMs", "PyTorch", "Transformers", "Pretraining", "RLHF"],
    rating: 4.9,
    image: "https://covers.openlibrary.org/b/isbn/9781633437166-L.jpg",
    description:
      "Step-by-step guide to coding your own GPT-style LLM in PyTorch from the ground up—covering tokenization, multi-head self-attention, pretraining, loading open weights, and instruction fine-tuning.",
    shortDescription:
      "Create, pretrain, and fine-tune your own GPT-style Large Language Model in PyTorch.",
    price: 52,
    isLatest: true,
    isRecommended: true,
    isPopular: true,
  },
  {
    id: 4,
    name: "Generative Deep Learning",
    author: "David Foster",
    year: 2023,
    category: "AI & LLMs",
    tags: ["Generative AI", "Diffusion", "Transformers", "VAEs", "GANs"],
    rating: 4.7,
    image: "https://covers.openlibrary.org/b/isbn/9781098155438-L.jpg",
    description:
      "Explore the inner workings of modern generative AI—from variational autoencoders and diffusion models to transformers, multimodal generation, and world models—with clear runnable code.",
    shortDescription:
      "Teaching machines to paint, write, compose, and generate with diffusion models and transformers.",
    price: 55,
    isLatest: true,
    isPopular: true,
  },
  {
    id: 5,
    name: "Designing Machine Learning Systems",
    author: "Chip Huyen",
    year: 2022,
    category: "AI & LLMs",
    tags: ["MLOps", "ML Systems", "Data Pipelines", "Deployment"],
    rating: 4.8,
    image: "https://covers.openlibrary.org/b/isbn/9781098107963-L.jpg",
    description:
      "An iterative, holistic framework for designing production-ready ML systems—covering data engineering, feature stores, model evaluation, drift detection, and continual learning.",
    shortDescription:
      "An iterative process for production-ready machine learning applications and MLOps.",
    price: 49,
    isRecommended: true,
    isPopular: true,
  },
  {
    id: 6,
    name: "Natural Language Processing with Transformers",
    author: "Lewis Tunstall, Leandro von Werra & Thomas Wolf",
    year: 2022,
    category: "AI & LLMs",
    tags: ["Transformers", "Hugging Face", "NLP", "PyTorch"],
    rating: 4.8,
    image: "https://covers.openlibrary.org/b/isbn/9781098136796-L.jpg",
    description:
      "Written by the creators of Hugging Face, this book shows how to build, fine-tune, and deploy transformer models for text classification, summarization, QA, and efficient inference at scale.",
    shortDescription:
      "Building real-world language applications with Hugging Face Transformers.",
    price: 51,
    isRecommended: true,
  },
  {
    id: 7,
    name: "Hands-On Machine Learning",
    author: "Aurélien Géron",
    year: 2022,
    category: "AI & LLMs",
    tags: ["Machine Learning", "Deep Learning", "Scikit-Learn", "TensorFlow"],
    rating: 4.8,
    image: "https://covers.openlibrary.org/b/isbn/9781098125974-L.jpg",
    description:
      "The bestselling hands-on guide to machine learning and deep learning with Scikit-Learn, Keras, and TensorFlow. Walks through end-to-end ML pipelines, neural networks, transformers, and deployment.",
    shortDescription:
      "Concepts, tools, and techniques to build intelligent systems with Scikit-Learn and TensorFlow.",
    price: 56,
    isPopular: true,
  },
  {
    id: 8,
    name: "Deep Learning",
    author: "Ian Goodfellow, Yoshua Bengio & Aaron Courville",
    year: 2016,
    category: "AI & LLMs",
    tags: ["Deep Learning", "Neural Networks", "Math", "Research"],
    rating: 4.7,
    image: "https://covers.openlibrary.org/b/isbn/9780262035613-L.jpg",
    description:
      "The foundational textbook on deep learning. Explains the mathematical foundations, optimization algorithms, convolutional and sequence models, and generative architectures.",
    shortDescription:
      "The foundational textbook on deep neural networks, optimization, and modern generative models.",
    price: 62,
  },

  // ── Full Stack & Distributed Systems ────────────────────────────────────
  {
    id: 9,
    name: "Designing Data-Intensive Applications",
    author: "Martin Kleppmann",
    year: 2017,
    category: "Full Stack",
    tags: ["Distributed Systems", "Databases", "Streaming", "System Design"],
    rating: 4.9,
    image: "https://covers.openlibrary.org/b/isbn/9781449373320-L.jpg",
    description:
      "Martin Kleppmann's definitive guide to the big ideas behind reliable, scalable, and maintainable data systems. Covers replication, partitioning, transactions, distributed consensus, batch processing, and stream processing.",
    shortDescription:
      "The definitive guide to building reliable, scalable, and maintainable distributed data systems.",
    price: 49,
    isRecommended: true,
    isPopular: true,
  },
  {
    id: 10,
    name: "Building Microservices",
    author: "Sam Newman",
    year: 2021,
    category: "Full Stack",
    tags: ["Microservices", "APIs", "Backend", "DevOps", "System Design"],
    rating: 4.7,
    image: "https://covers.openlibrary.org/b/isbn/9781492040347-L.jpg",
    description:
      "Practical patterns for designing, deploying, and scaling fine-grained microservice architectures—covering service boundaries, inter-service communication, observability, security, and resilience.",
    shortDescription:
      "Designing fine-grained backend systems, APIs, and resilient microservice architectures.",
    price: 48,
    isRecommended: true,
  },
  {
    id: 11,
    name: "Fundamentals of Software Architecture",
    author: "Mark Richards & Neal Ford",
    year: 2020,
    category: "Full Stack",
    tags: ["Architecture", "Microservices", "Event-Driven", "Trade-offs"],
    rating: 4.7,
    image: "https://covers.openlibrary.org/b/isbn/9781098108304-L.jpg",
    description:
      "A comprehensive engineering approach to modern software architecture styles—layered, modular monolith, event-driven, and microservices—focused on architectural characteristics and trade-off analysis.",
    shortDescription:
      "An engineering approach to modern architecture patterns, modularity, and trade-offs.",
    price: 46,
  },

  // ── Frontend ────────────────────────────────────────────────────────────
  {
    id: 12,
    name: "Effective TypeScript",
    author: "Dan Vanderkam",
    year: 2024,
    category: "Frontend",
    tags: ["TypeScript", "React", "Type System", "Full Stack"],
    rating: 4.8,
    image: "https://covers.openlibrary.org/b/isbn/9781492053743-L.jpg",
    description:
      "83 specific ways to improve your TypeScript code in the updated 2nd edition. Covers type inference, structural typing, type narrowing, generics, and designing rock-solid APIs for full-stack TypeScript apps.",
    shortDescription:
      "Actionable items for mastering TypeScript's type system, inference, and full-stack API design.",
    price: 42,
    isLatest: true,
    isRecommended: true,
  },
  {
    id: 13,
    name: "Learning React",
    author: "Alex Banks & Eve Porcello",
    year: 2020,
    category: "Frontend",
    tags: ["React", "Hooks", "JavaScript", "UI Architecture"],
    rating: 4.6,
    image: "https://covers.openlibrary.org/b/isbn/9781492051725-L.jpg",
    description:
      "Modern patterns for developing React apps with functional components, hooks, state management, suspense, testing, and server-side rendering.",
    shortDescription:
      "Modern patterns for developing scalable, component-driven React applications.",
    price: 40,
    isPopular: true,
  },
  {
    id: 14,
    name: "JavaScript: The Definitive Guide",
    author: "David Flanagan",
    year: 2020,
    category: "Frontend",
    tags: ["JavaScript", "ES6+", "Async", "Browser APIs", "Node.js"],
    rating: 4.7,
    image: "https://covers.openlibrary.org/b/isbn/9781491952023-L.jpg",
    description:
      "The comprehensive reference and deep dive into the JavaScript language, asynchronous programming, browser APIs, and server-side Node.js fundamentals.",
    shortDescription:
      "Master the world's most-used programming language across the browser and Node.js.",
    price: 48,
  },

  // ── Programming Languages ───────────────────────────────────────────────
  {
    id: 15,
    name: "The Rust Programming Language",
    author: "Steve Klabnik & Carol Nichols",
    year: 2023,
    category: "Programming Languages",
    tags: ["Rust", "Systems", "Memory Safety", "Concurrency"],
    rating: 4.9,
    image: "https://covers.openlibrary.org/b/isbn/9781718503106-L.jpg",
    description:
      "The official book on Rust. Master ownership, borrowing, lifetimes, traits, fearless concurrency, and zero-cost abstractions for blazingly fast systems and backend tools.",
    shortDescription:
      "The official guide to ownership, fearless concurrency, and memory-safe systems programming.",
    price: 44,
    isLatest: true,
    isPopular: true,
  },
  {
    id: 16,
    name: "Fluent Python",
    author: "Luciano Ramalho",
    year: 2022,
    category: "Programming Languages",
    tags: ["Python", "AsyncIO", "Type Hints", "AI Ecosystem"],
    rating: 4.9,
    image: "https://covers.openlibrary.org/b/isbn/9781492056355-L.jpg",
    description:
      "Write clear, concise, and effective Python—essential for AI and backend engineers. Deep dives into data structures, decorators, protocols, typing, and concurrency.",
    shortDescription:
      "Clear, concise, and idiomatic Python for backend and AI engineering.",
    price: 53,
    isRecommended: true,
    isPopular: true,
  },
  {
    id: 17,
    name: "Learning Go",
    author: "Jon Bodner",
    year: 2024,
    category: "Programming Languages",
    tags: ["Go", "Concurrency", "Backend", "Cloud Native"],
    rating: 4.8,
    image: "https://covers.openlibrary.org/b/isbn/9781492080510-L.jpg",
    description:
      "An idiomatic approach to real-world Go programming (2nd edition). Covers goroutines, channels, generics, context cancellation, testing, and building high-throughput cloud services.",
    shortDescription:
      "An idiomatic approach to real-world Go programming, generics, and cloud-native services.",
    price: 46,
    isLatest: true,
  },

  // ── Architecture & Craft ────────────────────────────────────────────────
  {
    id: 18,
    name: "Grokking Algorithms",
    author: "Aditya Bhargava",
    year: 2024,
    category: "Architecture & Craft",
    tags: ["Algorithms", "Data Structures", "Interviews", "Visual"],
    rating: 4.8,
    image: "https://covers.openlibrary.org/b/isbn/9781617298318-L.jpg",
    description:
      "A friendly, fully illustrated guide to core algorithms and data structures—covering graphs, dynamic programming, trees, k-nearest neighbors, and practical problem solving.",
    shortDescription:
      "An illustrated guide to algorithms, graphs, dynamic programming, and technical interviews.",
    price: 39,
    isLatest: true,
  },
  {
    id: 19,
    name: "The Pragmatic Programmer",
    author: "David Thomas & Andrew Hunt",
    year: 2019,
    category: "Architecture & Craft",
    tags: ["Software Engineering", "Best Practices", "Architecture"],
    rating: 4.9,
    image: "https://covers.openlibrary.org/b/isbn/9780135957059-L.jpg",
    description:
      "Timeless lessons on career mastery, orthogonality, DRY principles, tracer bullets, debugging, and pragmatic architecture for modern software engineers.",
    shortDescription:
      "Timeless software engineering practices and mental models for shipping resilient systems.",
    price: 45,
    isRecommended: true,
    isPopular: true,
  },
  {
    id: 20,
    name: "Clean Architecture",
    author: "Robert C. Martin",
    year: 2017,
    category: "Architecture & Craft",
    tags: ["SOLID", "Clean Architecture", "Modularity", "DDD"],
    rating: 4.6,
    image: "https://covers.openlibrary.org/b/isbn/9780134494166-L.jpg",
    description:
      "A practical guide to software structure and design. Explores SOLID principles, component cohesion, dependency inversion, and how to isolate core business rules from frameworks and databases.",
    shortDescription:
      "A craftsman's guide to modular software architecture, SOLID principles, and clean boundaries.",
    price: 42,
  },
  {
    id: 21,
    name: "Clean Code",
    author: "Robert C. Martin",
    year: 2008,
    category: "Architecture & Craft",
    tags: ["Clean Code", "Testing", "Refactoring", "Craftsmanship"],
    rating: 4.6,
    image: "https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg",
    description:
      "A classic handbook of agile software craftsmanship. Learn how to write readable, maintainable functions, classes, and tests, and recognize code smells.",
    shortDescription:
      "A handbook of agile software craftsmanship for writing clean, maintainable, and testable code.",
    price: 39,
  },
  {
    id: 22,
    name: "Refactoring",
    author: "Martin Fowler",
    year: 2018,
    category: "Architecture & Craft",
    tags: ["Refactoring", "JavaScript", "Testing", "Code Quality"],
    rating: 4.7,
    image: "https://covers.openlibrary.org/b/isbn/9780134757599-L.jpg",
    description:
      "Martin Fowler's essential catalog of safe, incremental code transformations. Demonstrates how to improve the design of existing codebases step by step while keeping tests green.",
    shortDescription:
      "Improving the design of existing code through safe, disciplined, test-backed refactoring patterns.",
    price: 47,
  },
];

export default books;
