const firstNames = [
  "Alice",
  "Bob",
  "Charlie",
  "Diana",
  "Ethan",
  "Fiona",
  "George",
  "Hannah",
  "Ian",
  "Julia",
  "Kevin",
  "Laura",
  "Mike",
  "Nina",
  "Oscar",
  "Paula",
  "Quentin",
  "Rachel",
  "Sam",
  "Tina",
  "Uma",
  "Victor",
  "Wendy",
  "Xander",
  "Yara",
  "Zane",
  "Amber",
  "Brian",
  "Cathy",
  "David",
  "Ella",
  "Frank",
  "Grace",
  "Henry",
  "Isabel",
  "Jack",
  "Kara",
  "Liam",
  "Mona",
  "Noah",
  "Olivia",
  "Peter",
  "Queen",
  "Ron",
  "Sara",
  "Tom",
  "Ursula",
  "Vera",
  "Will",
  "Xenia",
];

const lastNames = [
  "Smith",
  "Johnson",
  "Williams",
  "Brown",
  "Jones",
  "Garcia",
  "Miller",
  "Davis",
  "Martinez",
  "Hernandez",
  "Lopez",
  "Gonzalez",
  "Wilson",
  "Anderson",
  "Thomas",
  "Taylor",
  "Moore",
  "Jackson",
  "Martin",
  "Lee",
  "Perez",
  "Thompson",
  "White",
  "Harris",
  "Sanchez",
  "Clark",
  "Ramirez",
  "Lewis",
  "Robinson",
  "Walker",
  "Young",
  "Allen",
  "King",
  "Wright",
  "Scott",
  "Torres",
  "Nguyen",
  "Hill",
  "Flores",
  "Green",
  "Adams",
  "Nelson",
  "Baker",
  "Hall",
  "Rivera",
  "Campbell",
  "Mitchell",
  "Carter",
  "Roberts",
  "Gomez",
];

export const mockUsers = Array.from({ length: 100 }, (_, i) => {
  const first = firstNames[Math.floor(Math.random() * firstNames.length)];
  const last = lastNames[Math.floor(Math.random() * lastNames.length)];
  return {
    first,
    last,
    value: `user_${i + 1}_${Date.now()}`,
  };
});

export function searchUsers(query: string) {
  const lowerQuery = query.toLowerCase();
  return mockUsers.filter((user) =>
    user.first.toLowerCase().includes(lowerQuery)
  );
}

export function searchUsersAsync(query: string): Promise<typeof mockUsers> {
  console.log("Searching for:", query);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(searchUsers(query));
    }, 5000);
  });
}
