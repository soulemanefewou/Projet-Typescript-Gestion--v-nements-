export class User {
  id: string;
  name: string;
  email: string;

  constructor(name: string, email: string) {
    this.id = crypto.randomUUID();
    this.name = name;
    this.email = email.toLowerCase().trim(); // Normaliser l'email
  }

  static isValidEmail(email: string): boolean {
    const emailRegex = /^[a-zA-Z0-9._-]+@gmail\.com$/;
    return emailRegex.test(email.toLowerCase());
  }
}

