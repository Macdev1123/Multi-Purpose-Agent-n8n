# Requirements Document

## Introduction

This feature rebuilds the skills section of the Next.js portfolio website to showcase a Backend Engineering, Distributed Systems, Databases, Cloud & DevOps, Observability, and AI & Data Engineering focused tech stack. The existing skills section currently displays Frontend, Backend, Database, and Tools categories with outdated technology focus. This rebuild replaces the entire skills data structure, organizes technologies into six new categories, downloads and integrates proper technology icons, and maintains the existing visual design and animations.

## Glossary

- **Skills_Section**: The section of the portfolio website that displays technology skills organized by category
- **Technology_Icon**: A graphical image (SVG or PNG) representing a specific technology or tool
- **Skills_Data_Structure**: The TypeScript constant arrays in constants/index.ts that define skill names, images, and dimensions
- **Skills_Component**: The React component (components/main/skills.tsx) that renders the skills section
- **Icon_Directory**: The public/skills/ folder containing all technology icon files
- **Category**: A logical grouping of related technologies (e.g., Backend Engineering, Distributed Systems)
- **Visual_Design**: The layout, spacing, animations, and styling of the skills section
- **Web_Optimized**: Images formatted for web display with appropriate file size, format, and dimensions

## Requirements

### Requirement 1: Replace Skills Data Structure

**User Story:** As a portfolio owner, I want to replace the current skills data with the new tech stack, so that my portfolio accurately reflects my Backend Engineering and Distributed Systems expertise.

#### Acceptance Criteria

1. THE Skills_Data_Structure SHALL contain exactly six category arrays: BACKEND_ENGINEERING_SKILL, DISTRIBUTED_SYSTEMS_SKILL, DATABASES_STORAGE_SKILL, CLOUD_DEVOPS_SKILL, OBSERVABILITY_RELIABILITY_SKILL, and AI_DATA_ENGINEERING_SKILL
2. THE BACKEND_ENGINEERING_SKILL array SHALL include the following technologies: Go, Python, Java, Kotlin, Node.js, TypeScript, FastAPI, Spring Boot, Express.js, REST APIs, gRPC, Microservices, and System Design
3. THE DISTRIBUTED_SYSTEMS_SKILL array SHALL include the following technologies: Kafka, RabbitMQ, NATS, Event-Driven Architecture, High-Load Systems, Distributed Computing, Asynchronous Processing, and CQRS
4. THE DATABASES_STORAGE_SKILL array SHALL include the following technologies: PostgreSQL, MongoDB, MySQL, Redis, ClickHouse, Database Optimization, Data Modeling, and Query Tuning
5. THE CLOUD_DEVOPS_SKILL array SHALL include the following technologies: Kubernetes, Docker, AWS, GCP, GitLab CI/CD, GitHub Actions, Jenkins, and Infrastructure Automation
6. THE OBSERVABILITY_RELIABILITY_SKILL array SHALL include the following technologies: Prometheus, Grafana, OpenTelemetry, ELK Stack, Monitoring, Alerting, and Performance Profiling
7. THE AI_DATA_ENGINEERING_SKILL array SHALL include the following technologies: LLM Integration, Vector Search, RAG Pipelines, ETL Pipelines, Recommendation Systems, and AI Workflow Automation
8. WHEN the skills data structure is updated, THE Skills_Data_Structure SHALL remove all existing FRONTEND_SKILL, BACKEND_SKILL, DATABASE_SKILL, and FULLSTACK_SKILL arrays
9. FOR ALL skill entries in each category array, THE Skills_Data_Structure SHALL include properties: skill_name (string), image (string), width (number), and height (number)

### Requirement 2: Download and Integrate Technology Icons

**User Story:** As a portfolio owner, I want proper technology icons downloaded and integrated into the project, so that each technology is visually represented with its official or recognizable logo.

#### Acceptance Criteria

1. FOR ALL technologies listed in the six skill categories, THE Icon_Directory SHALL contain a corresponding Technology_Icon file
2. WHEN downloading Technology_Icons, THE system SHALL prioritize official logos from technology vendor websites, CDNs, or reputable icon repositories
3. THE Technology_Icons SHALL be in SVG format when available, otherwise PNG format with transparent backgrounds
4. THE Technology_Icons SHALL be Web_Optimized with file sizes under 50KB per icon
5. THE Technology_Icons SHALL be saved in the Icon_Directory with descriptive filenames matching the technology name in kebab-case format (e.g., "spring-boot.svg", "rabbitmq.png")
6. WHEN a technology does not have a dedicated icon available (e.g., "System Design", "Event-Driven Architecture"), THE system SHALL use a representative generic icon or text-based placeholder
7. THE Technology_Icon dimensions SHALL be consistent within each category, with width and height values between 40-80 pixels
8. FOR ALL icon files, THE system SHALL verify that icons are properly formatted and display correctly before integration

### Requirement 3: Update Skills Component Structure

**User Story:** As a portfolio owner, I want the Skills_Component to render the six new categories, so that visitors can see my skills organized by Backend Engineering focus areas.

#### Acceptance Criteria

1. THE Skills_Component SHALL render exactly six category sections in the following order: Backend Engineering, Distributed Systems, Databases & Storage, Cloud & DevOps, Observability & Reliability, and AI & Data Engineering
2. WHEN the Skills_Component renders, THE component SHALL remove the existing Frontend, Backend, Database, and Tools & Others sections
3. FOR ALL category sections, THE Skills_Component SHALL display a category heading using an h3 element with the category name
4. FOR ALL category sections, THE Skills_Component SHALL map over the corresponding skill array from the Skills_Data_Structure and render each skill using the SkillDataProvider component
5. THE Skills_Component SHALL maintain the existing CSS classes for layout, spacing, and responsive design
6. THE Skills_Component SHALL preserve the main "My Skills" h1 heading and section container structure

### Requirement 4: Maintain Visual Design and Animations

**User Story:** As a portfolio owner, I want the existing visual design and animations preserved, so that the skills section remains consistent with the overall portfolio aesthetic.

#### Acceptance Criteria

1. THE Skills_Component SHALL maintain the existing gradient text styling for the "My Skills" heading (purple to cyan gradient)
2. THE Skills_Component SHALL maintain the existing responsive spacing classes for gaps, padding, and margins
3. THE Skills_Component SHALL maintain the existing flex layout with centered alignment and wrapping behavior
4. THE SkillDataProvider component SHALL continue to use the existing animation variants (hidden/visible opacity transition)
5. THE SkillDataProvider component SHALL continue to use the existing intersection observer trigger for animation on scroll
6. THE SkillDataProvider component SHALL continue to apply the existing hover scale effect (scale-110 transform)
7. THE SkillDataProvider component SHALL continue to display skill names as tooltips on desktop and labels on mobile
8. THE SkillDataProvider component SHALL continue to apply the existing animation delay calculation based on index

### Requirement 5: Ensure Proper Icon Path Resolution

**User Story:** As a portfolio owner, I want all technology icons to load correctly, so that the skills section displays without broken images.

#### Acceptance Criteria

1. FOR ALL skill entries in the Skills_Data_Structure, THE image property SHALL reference either a local file path (filename only) or a full URL starting with "http" or "https"
2. WHEN the SkillDataProvider component receives a local filename, THE component SHALL construct the image path as "/skills/{filename}"
3. WHEN the SkillDataProvider component receives a full URL, THE component SHALL use the URL directly without modification
4. THE Skills_Data_Structure SHALL use local filenames for all downloaded Technology_Icons stored in the Icon_Directory
5. WHEN the portfolio website is built and deployed, THE Next.js Image component SHALL successfully load all Technology_Icons without 404 errors
6. FOR ALL Technology_Icons, THE image alt attribute SHALL be set to the skill_name for accessibility

