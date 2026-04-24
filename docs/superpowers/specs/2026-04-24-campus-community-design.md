# Campus Community (Campus Flow) Design Specification

## 1. Project Overview
Campus Flow is a modern, web-based campus community platform designed for university students. It integrates social interaction, second-hand trading, and activity teaming into a single, cohesive experience. The platform prioritizes safety and authenticity through campus email verification.

## 2. Core Objectives
- **Connect Students**: Provide a safe space for general discussion, help-seeking, and sharing.
- **Efficient Circular Economy**: Facilitate easy listing and buying of second-hand goods within the campus.
- **Social Facilitation**: Help students find partners for study, sports, or competitions through a structured teaming system.
- **Safety First**: Ensure all users are verified students using school-provided `.edu` emails.

## 3. Technology Stack
- **Frontend**: React 18 with TypeScript, Tailwind CSS, and Shadcn/UI for a modern desktop-first experience.
- **Backend**: Node.js (NestJS) for a scalable and type-safe API.
- **Database**: PostgreSQL for structured data (users, posts, products, teams).
- **Real-time**: Socket.io for instant messaging and notification updates.
- **Authentication**: JWT-based auth with campus email verification flow.

## 4. System Architecture
### 4.1. Interface Layout (Three-Column Design)
- **Left Sidebar**: Global navigation (Home, Market, Teaming, Profile).
- **Center Column**: Main Feed. A unified stream of content tagged by category (#General, #Market, #Teaming).
- **Right Sidebar**: Contextual widgets (Trending, Personal Status, Campus Announcements).

### 4.2. Data Models
- **User**: ID, Username, Email (verified), School, Major, Avatar.
- **Post**: ID, AuthorID, Content, Images, Tags, LikesCount, CreatedAt.
- **Product**: ID, SellerID, Title, Description, Price, Condition, Category, Status (Available/Reserved/Sold).
- **Team**: ID, LeaderID, Title, Description, Type, MaxMembers, CurrentMembers, Deadline, Status (Open/Full/Expired).

## 5. Functional Modules
### 5.1. Authentication & Security
- Users must sign up with an email ending in `.edu`.
- A verification code is sent to the email to activate the account.
- Rate limiting on post creation and messaging to prevent spam.

### 5.2. Unified Feed (Modern Social Style)
- Infinitely scrolling feed combining all content types.
- Quick filter chips at the top to toggle visibility of specific categories.
- Real-time updates for new likes and comments.

### 5.3. Second-hand Marketplace
- "I'm interested" button on product cards to initiate a private chat with the seller.
- Categorization (Books, Electronics, Clothing, etc.).
- Mark as sold feature to hide from main listings.

### 5.4. Teaming Center
- Visual progress bars showing how many spots are left in a team.
- "Apply to join" workflow for team members.
- Leader dashboard to manage applications.

## 6. Implementation Phases (High-Level)
1. **Infrastructure**: Backend setup, database schema, and authentication flow.
2. **Core Feed**: Post creation, listing, and filtering.
3. **Marketplace & Teaming**: Specialized logic for trading and joining teams.
4. **Real-time Features**: Chat and notifications.
5. **Polishing**: UI/UX refinements and performance optimization.

## 7. Success Criteria
- Secure authentication system working with educational emails.
- Seamless performance of the unified feed on desktop browsers.
- Working real-time notifications for trade requests and team applications.
