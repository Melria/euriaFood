// Example shared type
type User = {
  id: string;
  name: string;
  email: string;
};

// Example shared function
export function greetUser(user: User) {
  return `Hello, ${user.name}!`;
}

export type { User };
