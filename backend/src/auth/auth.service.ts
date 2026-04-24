export class AuthService {
  validateEmail(email: string): boolean {
    return email.endsWith('.edu');
  }
}
