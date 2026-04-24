# Campus Flow Phase 1: Foundation & Authentication Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Scaffold the project and implement student email verification auth.

**Architecture:** Monorepo-style or separate folders for `frontend` and `backend`. NestJS for API and React for Web.

**Tech Stack:** NestJS, React, TypeScript, PostgreSQL, Prisma (ORM), Tailwind CSS.

---

### Task 1: Project Scaffolding

**Files:**
- Create: `package.json` (Root)
- Create: `backend/package.json`
- Create: `frontend/package.json`

- [ ] **Step 1: Initialize root package.json**

```json
{
  "name": "campus-flow",
  "private": true,
  "workspaces": [
    "frontend",
    "backend"
  ],
  "scripts": {
    "dev:backend": "npm run start:dev --workspace=backend",
    "dev:frontend": "npm run dev --workspace=frontend"
  }
}
```

- [ ] **Step 2: Commit scaffolding**

```bash
git add package.json
git commit -m "chore: initial project scaffolding"
```

### Task 2: Backend Setup (NestJS + Prisma)

**Files:**
- Create: `backend/src/main.ts`
- Create: `backend/prisma/schema.prisma`

- [ ] **Step 1: Define User Schema in Prisma**

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  username  String?
  verified  Boolean  @default(false)
  createdAt DateTime @default(now())
}
```

- [ ] **Step 2: Initialize NestJS main.ts**

```typescript
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  await app.listen(3001);
}
bootstrap();
```

- [ ] **Step 3: Commit backend setup**

```bash
git add backend/
git commit -m "feat: setup backend with NestJS and Prisma"
```

### Task 3: Email Verification Logic

**Files:**
- Create: `backend/src/auth/auth.service.ts`
- Test: `backend/src/auth/auth.service.spec.ts`

- [ ] **Step 1: Write failing test for email validation**

```typescript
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
```

- [ ] **Step 2: Run test and verify it fails**

Run: `npm test backend/src/auth/auth.service.spec.ts`
Expected: FAIL (AuthService not defined)

- [ ] **Step 3: Implement validation logic**

```typescript
export class AuthService {
  validateEmail(email: string): boolean {
    return email.endsWith('.edu');
  }
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test backend/src/auth/auth.service.spec.ts`
Expected: PASS

- [ ] **Step 5: Commit auth logic**

```bash
git add backend/src/auth/
git commit -m "feat: add campus email validation logic"
```
