import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    service = new AuthService();
  });

  it('should reject non-edu emails', () => {
    expect(service.validateEmail('user@gmail.com')).toBe(false);
  });

  it('should accept edu emails', () => {
    expect(service.validateEmail('student@university.edu')).toBe(true);
  });
});
