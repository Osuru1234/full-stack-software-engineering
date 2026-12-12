**# Full Stack Software Engineering – Core Design Document**



**## 1. User Stories**



**1. As a user, I want to create an account so that I can join communities.**

**2. As a user, I want to view available communities so that I can find groups that interest me.**

**3. As a user, I want to search communities by name so that I can find a specific community easily.**

**4. As a user, I want to create a community so that I can bring people with similar interests together.**

**5. As a community owner, I want to manage my community so that it remains organized and safe.**

**6. As a community member, I want to join communities so that I can participate in discussions.**

**7. As a moderator, I want to manage inappropriate content so that members can interact safely.**



**## 2. Roles**



**The platform has two levels of roles.**



**### 2.1 Platform-Level Roles**



**- \*\*Super Admin:\*\* Has full control over the platform, manages platform administrators and oversees all communities.**

**- \*\*Platform Admin:\*\* Manages users, monitors communities and supports platform operations.**



**### 2.2 Community-Level Roles**



**- \*\*Owner:\*\* Creates and manages a community, assigns moderators and controls community settings.**

**- \*\*Moderator:\*\* Helps manage community activities, monitors posts and maintains community guidelines.**

**- \*\*Member:\*\* Joins communities, creates posts and participates in discussions.**



**## 3. Entities**



**The system contains five main entities.**



**### 3.1 User**



**- id: Unique user identifier.**

**- name: User's full name.**

**- email: User's email address.**

**- password: Hashed account password.**

**- createdAt: Date and time the account was created.**



**### 3.2 Community**



**- id: Unique community identifier.**

**- name: Community name.**

**- description: Description of the community.**

**- type: Category or type of community.**

**- createdAt: Date and time the community was created.**



**### 3.3 Membership**



**- id: Unique membership identifier.**

**- userId: Identifier of the user.**

**- communityId: Identifier of the community.**

**- role: User's role in the community.**

**- joinedAt: Date and time the user joined.**



**### 3.4 Post**



**- id: Unique post identifier.**

**- userId: Identifier of the author.**

**- communityId: Identifier of the community.**

**- title: Post title.**

**- content: Post content.**

**- createdAt: Date and time the post was created.**



**### 3.5 Comment**



**- id: Unique comment identifier.**

**- postId: Identifier of the post.**

**- userId: Identifier of the author.**

**- content: Comment text.**

**- createdAt: Date and time the comment was created.**



**## 4. API**



**The API uses REST principles and JSON for communication.**



**| HTTP Method | Endpoint | Description |**

**|---|---|---|**

**| GET | /api/communities | Retrieve all communities |**

**| GET | /api/communities?search=name | Search communities by name |**

**| GET | /api/communities/:id | Retrieve one community by ID |**

**| POST | /api/communities | Create a new community |**



**### API Response Codes**



**- 200 OK: Request completed successfully.**

**- 201 Created: Community created successfully.**

**- 400 Bad Request: Invalid request data.**

**- 404 Not Found: Requested community does not exist.**

**- 500 Internal Server Error: Unexpected server error.**

