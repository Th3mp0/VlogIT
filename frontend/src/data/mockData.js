export const availableTags = [
  "IT",
  "Workshop",
  "Victoria",
  "SEDINTA",
  "SPORT",
  "Raffa",
  "Hampi",
  "Coding",
  "React",
];

export const initialVlogs = [
  {
    id: "1",
    authorId: "1",
    authorName: "xXxL0rDm4k3rxXx",
    title: "VLOG IT DE LA WORKSHOP",
    description:
      "Un recap de la workshop-ul IT din amfiteatru, unde am învățat bazele dezvoltării web și am lucrat în echipă.",
    thumbnail: "",
    views: 500,
    createdAt: "12h ago",
    likes: 99,
    likedByUser: false,
    tags: ["Workshop", "IT", "Victoria"],
    comments: [
      { id: "c1", author: "Andrei", text: "Super tare workshop-ul!" },
      { id: "c2", author: "Maria", text: "Abia aștept următoarea sesiune!" },
    ],
  },
  {
    id: "2",
    authorId: "1",
    authorName: "xXxL0rDm4k3rxXx",
    title: "ASSESMENT CENTER VLOG IT #1",
    description:
      "Primul vlog din seria Assessment Center alături de echipa departamentului de IT.",
    thumbnail: "",
    views: 200,
    createdAt: "2d ago",
    likes: 100,
    likedByUser: false,
    tags: ["IT", "SEDINTA"],
    comments: [
      { id: "c3", author: "Vlad", text: "Cea mai faină echipă!" },
    ],
  },
  {
    id: "3",
    authorId: "2",
    authorName: "RaffaIT",
    title: "RAFFA & HAMPI VS USAIN BOLT VLOG IT #66",
    description:
      "Provocarea sportivă a departamentului IT! Cine a scos cel mai bun timp la alergare?",
    thumbnail: "",
    views: 1000,
    createdAt: "5d ago",
    likes: 300,
    likedByUser: false,
    tags: ["IT", "SPORT", "Raffa", "Hampi"],
    comments: [
      { id: "c4", author: "Elena", text: "Incredibil ritmul de pe final!" },
    ],
  },
];