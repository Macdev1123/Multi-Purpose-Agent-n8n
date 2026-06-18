# Design Document

## Overview

This design document specifies the technical approach for rebuilding the skills section of a Next.js portfolio website to showcase Backend Engineering, Distributed Systems, Databases, Cloud & DevOps, Observability, and AI & Data Engineering expertise. The rebuild replaces the existing skills data structure (Frontend, Backend, Database, Tools & Others) with six new categories containing 55+ technologies, downloads and integrates official technology icons, modifies the Skills component to render the new structure, and maintains the existing visual design and animations.

The implementation follows a data-driven approach where the skills data structure in `constants/index.ts` defines all technologies, their icons, and dimensions. The Skills component in `components/main/skills.tsx` maps over these data structures to render category sections, delegating individual skill rendering to the existing `SkillDataProvider` component which handles animations, hover effects, and responsive display.

### Key Design Decisions

1. **Complete Data Replacement**: Rather than extending the existing skills arrays, we completely replace FRONTEND_SKILL, BACKEND_SKILL, DATABASE_SKILL, and FULLSTACK_SKILL with six new category arrays. This provides a clean break from the old structure and prevents confusion.

2. **Icon Sourcing Strategy**: Prioritize official SVG logos from technology vendor websites and reputable CDNs (Simple Icons, DevIcon). Use PNG with transparent backgrounds as fallback. For abstract concepts without dedicated icons (System Design, Event-Driven Architecture), use representative generic icons or text-based placeholders.

3. **Preserve Existing Component Architecture**: The SkillDataProvider component already handles animations, hover effects, and responsive image display. We leverage this existing infrastructure without modification, only changing the data it receives.

4. **Local Icon Storage**: All icons will be stored locally in `public/skills/` directory rather than relying on external CDN URLs. This ensures reliability, performance, and consistency across the portfolio.

5. **Consistent Icon Dimensions**: Standardize all icons to 80x80 pixels for uniformity, with exceptions for icons that require different aspect ratios (e.g., wide logos). This simplifies maintenance and provides visual consistency.

## Architecture

### Component Hierarchy

```
Skills (components/main/skills.tsx)
├── Section Container (section#skills)
├── Main Heading (h1: "My Skills")
├── Backend Engineering Category (div)
│   ├── Category Heading (h3)
│   └── Skills Grid (div)
│       └── SkillDataProvider × 13 (mapped from BACKEND_ENGINEERING_SKILL)
├── Distributed Systems Category (div)
│   ├── Category Heading (h3)
│   └── Skills Grid (div)
│       └── SkillDataProvider × 8 (mapped from DISTRIBUTED_SYSTEMS_SKILL)
├── Databases & Storage Category (div)
│   ├── Category Heading (h3)
│   └── Skills Grid (div)
│       └── SkillDataProvider × 8 (mapped from DATABASES_STORAGE_SKILL)
├── Cloud & DevOps Category (div)
│   ├── Category Heading (h3)
│   └── Skills Grid (div)
│       └── SkillDataProvider × 8 (mapped from CLOUD_DEVOPS_SKILL)
├── Observability & Reliability Category (div)
│   ├── Category Heading (h3)
│   └── Skills Grid (div)
│       └── SkillDataProvider × 7 (mapped from OBSERVABILITY_RELIABILITY_SKILL)
└── AI & Data Engineering Category (div)
    ├── Category Heading (h3)
    └── Skills Grid (div)
        └── SkillDataProvider × 6 (mapped from AI_DATA_ENGINEERING_SKILL)
```

### Data Flow

1. **Skills Data Definition**: Six TypeScript constant arrays defined in `constants/index.ts`, each containing skill objects with `skill_name`, `image`, `width`, and `height` properties.

2. **Import and Mapping**: Skills component imports the six arrays and maps over each to render category sections.

3. **Individual Skill Rendering**: For each skill in an array, the Skills component passes props to SkillDataProvider which:
   - Resolves image paths (local filename → `/skills/{filename}`, full URL → direct)
   - Applies intersection observer for scroll-triggered animations
   - Handles hover scale effects
   - Displays skill name as tooltip (desktop) or label (mobile)

4. **Image Loading**: Next.js Image component loads icons from `public/skills/` directory with automatic optimization.

### File Structure

```
constants/
  index.ts (UPDATED: Replace old skill arrays with 6 new arrays)

components/
  main/
    skills.tsx (UPDATED: Replace 4 category sections with 6 new sections)
  sub/
    skill-data-provider.tsx (NO CHANGE: Existing component handles rendering)
    skill-text.tsx (NO CHANGE: Currently commented out)

public/
  skills/
    (NEW: 55+ icon files for technologies across 6 categories)
    go.svg
    python.svg
    java.svg
    kotlin.svg
    nodejs.svg
    typescript.svg
    fastapi.svg
    spring-boot.svg
    express.svg
    rest-api.svg
    grpc.svg
    microservices.svg
    system-design.svg
    kafka.svg
    rabbitmq.svg
    nats.svg
    event-driven.svg
    high-load.svg
    distributed-computing.svg
    async-processing.svg
    cqrs.svg
    postgresql.svg
    mongodb.svg
    mysql.svg
    redis.svg
    clickhouse.svg
    db-optimization.svg
    data-modeling.svg
    query-tuning.svg
    kubernetes.svg
    docker.svg
    aws.svg
    gcp.svg
    gitlab-ci.svg
    github-actions.svg
    jenkins.svg
    infrastructure-automation.svg
    prometheus.svg
    grafana.svg
    opentelemetry.svg
    elk-stack.svg
    monitoring.svg
    alerting.svg
    performance-profiling.svg
    llm-integration.svg
    vector-search.svg
    rag-pipelines.svg
    etl-pipelines.svg
    recommendation-systems.svg
    ai-workflow.svg
```

## Components and Interfaces

### Data Structure Interface

```typescript
// Type definition for skill objects
type Skill = {
  skill_name: string;
  image: string;      // Filename (e.g., "go.svg") or full URL
  width: number;      // Icon width in pixels
  height: number;     // Icon height in pixels
};

// Six new constant arrays in constants/index.ts
export const BACKEND_ENGINEERING_SKILL: readonly Skill[] = [
  { skill_name: "Go", image: "go.svg", width: 80, height: 80 },
  { skill_name: "Python", image: "python.svg", width: 80, height: 80 },
  { skill_name: "Java", image: "java.svg", width: 80, height: 80 },
  { skill_name: "Kotlin", image: "kotlin.svg", width: 80, height: 80 },
  { skill_name: "Node.js", image: "nodejs.svg", width: 80, height: 80 },
  { skill_name: "TypeScript", image: "typescript.svg", width: 80, height: 80 },
  { skill_name: "FastAPI", image: "fastapi.svg", width: 80, height: 80 },
  { skill_name: "Spring Boot", image: "spring-boot.svg", width: 80, height: 80 },
  { skill_name: "Express.js", image: "express.svg", width: 80, height: 80 },
  { skill_name: "REST APIs", image: "rest-api.svg", width: 80, height: 80 },
  { skill_name: "gRPC", image: "grpc.svg", width: 80, height: 80 },
  { skill_name: "Microservices", image: "microservices.svg", width: 80, height: 80 },
  { skill_name: "System Design", image: "system-design.svg", width: 80, height: 80 },
];

export const DISTRIBUTED_SYSTEMS_SKILL: readonly Skill[] = [
  { skill_name: "Kafka", image: "kafka.svg", width: 80, height: 80 },
  { skill_name: "RabbitMQ", image: "rabbitmq.svg", width: 80, height: 80 },
  { skill_name: "NATS", image: "nats.svg", width: 80, height: 80 },
  { skill_name: "Event-Driven Architecture", image: "event-driven.svg", width: 80, height: 80 },
  { skill_name: "High-Load Systems", image: "high-load.svg", width: 80, height: 80 },
  { skill_name: "Distributed Computing", image: "distributed-computing.svg", width: 80, height: 80 },
  { skill_name: "Asynchronous Processing", image: "async-processing.svg", width: 80, height: 80 },
  { skill_name: "CQRS", image: "cqrs.svg", width: 80, height: 80 },
];

export const DATABASES_STORAGE_SKILL: readonly Skill[] = [
  { skill_name: "PostgreSQL", image: "postgresql.svg", width: 80, height: 80 },
  { skill_name: "MongoDB", image: "mongodb.svg", width: 80, height: 80 },
  { skill_name: "MySQL", image: "mysql.svg", width: 80, height: 80 },
  { skill_name: "Redis", image: "redis.svg", width: 80, height: 80 },
  { skill_name: "ClickHouse", image: "clickhouse.svg", width: 80, height: 80 },
  { skill_name: "Database Optimization", image: "db-optimization.svg", width: 80, height: 80 },
  { skill_name: "Data Modeling", image: "data-modeling.svg", width: 80, height: 80 },
  { skill_name: "Query Tuning", image: "query-tuning.svg", width: 80, height: 80 },
];

export const CLOUD_DEVOPS_SKILL: readonly Skill[] = [
  { skill_name: "Kubernetes", image: "kubernetes.svg", width: 80, height: 80 },
  { skill_name: "Docker", image: "docker.svg", width: 80, height: 80 },
  { skill_name: "AWS", image: "aws.svg", width: 80, height: 80 },
  { skill_name: "GCP", image: "gcp.svg", width: 80, height: 80 },
  { skill_name: "GitLab CI/CD", image: "gitlab-ci.svg", width: 80, height: 80 },
  { skill_name: "GitHub Actions", image: "github-actions.svg", width: 80, height: 80 },
  { skill_name: "Jenkins", image: "jenkins.svg", width: 80, height: 80 },
  { skill_name: "Infrastructure Automation", image: "infrastructure-automation.svg", width: 80, height: 80 },
];

export const OBSERVABILITY_RELIABILITY_SKILL: readonly Skill[] = [
  { skill_name: "Prometheus", image: "prometheus.svg", width: 80, height: 80 },
  { skill_name: "Grafana", image: "grafana.svg", width: 80, height: 80 },
  { skill_name: "OpenTelemetry", image: "opentelemetry.svg", width: 80, height: 80 },
  { skill_name: "ELK Stack", image: "elk-stack.svg", width: 80, height: 80 },
  { skill_name: "Monitoring", image: "monitoring.svg", width: 80, height: 80 },
  { skill_name: "Alerting", image: "alerting.svg", width: 80, height: 80 },
  { skill_name: "Performance Profiling", image: "performance-profiling.svg", width: 80, height: 80 },
];

export const AI_DATA_ENGINEERING_SKILL: readonly Skill[] = [
  { skill_name: "LLM Integration", image: "llm-integration.svg", width: 80, height: 80 },
  { skill_name: "Vector Search", image: "vector-search.svg", width: 80, height: 80 },
  { skill_name: "RAG Pipelines", image: "rag-pipelines.svg", width: 80, height: 80 },
  { skill_name: "ETL Pipelines", image: "etl-pipelines.svg", width: 80, height: 80 },
  { skill_name: "Recommendation Systems", image: "recommendation-systems.svg", width: 80, height: 80 },
  { skill_name: "AI Workflow Automation", image: "ai-workflow.svg", width: 80, height: 80 },
];
```

### Skills Component Interface

```typescript
// components/main/skills.tsx - No prop interface needed (no props)
export const Skills = () => {
  // Component renders six hardcoded category sections
  // Each section maps over corresponding skills array from constants
  // Delegates individual skill rendering to SkillDataProvider
};
```

### SkillDataProvider Component Interface

```typescript
// components/sub/skill-data-provider.tsx - NO CHANGES
type SkillDataProviderProps = {
  src: string;         // Image filename or full URL
  name: string;        // Skill name for display and accessibility
  width: number;       // Icon width
  height: number;      // Icon height
  index: number;       // Array index for animation delay calculation
};

export const SkillDataProvider = (props: SkillDataProviderProps) => {
  // Resolves image path (local vs. URL)
  // Applies scroll-triggered animation using intersection observer
  // Handles hover scale effect
  // Displays skill name as tooltip (desktop) or label (mobile)
};
```

## Data Models

### Skill Data Model

```typescript
type Skill = {
  skill_name: string;  // Human-readable technology name (e.g., "Spring Boot")
  image: string;       // Filename only (e.g., "spring-boot.svg") or full URL
  width: number;       // Icon width in pixels (typically 80)
  height: number;      // Icon height in pixels (typically 80)
};
```

**Constraints:**
- `skill_name`: Non-empty string, used for display and alt text
- `image`: Must be valid filename (with extension) or full URL starting with "http" or "https"
- `width` and `height`: Positive integers between 40-80 pixels (recommendation)

### Category Data Model

```typescript
type SkillCategory = readonly Skill[];  // Immutable array of skills

// Six categories exported from constants/index.ts
export const BACKEND_ENGINEERING_SKILL: SkillCategory;
export const DISTRIBUTED_SYSTEMS_SKILL: SkillCategory;
export const DATABASES_STORAGE_SKILL: SkillCategory;
export const CLOUD_DEVOPS_SKILL: SkillCategory;
export const OBSERVABILITY_RELIABILITY_SKILL: SkillCategory;
export const AI_DATA_ENGINEERING_SKILL: SkillCategory;
```

**Constraints:**
- Each category array must be declared as `const` with TypeScript `as const` assertion for type safety
- Category arrays are immutable (readonly)
- Each category contains 6-13 skill entries

### Icon Resource Model

```
Icon Resource:
  - Location: public/skills/{filename}
  - Format: SVG (preferred) or PNG with transparent background
  - Dimensions: 80×80 pixels (or proportional for non-square logos)
  - File Size: < 50KB per icon
  - Naming: kebab-case matching technology name (e.g., "spring-boot.svg")
```

**Icon Resolution Logic:**
```typescript
// In SkillDataProvider component
const imageSrc = src.startsWith('http') 
  ? src                    // Use full URL directly
  : `/skills/${src}`;      // Prepend /skills/ for local files
```

## Error Handling

### Icon Loading Failures

**Problem**: Technology icon file missing or failed to load (404 error).

**Solution**:
1. Next.js Image component will display a broken image placeholder
2. Alt text (`skill_name`) will be visible for accessibility
3. During development, verify all icons load correctly before deployment
4. Implement a fallback strategy in SkillDataProvider:
   ```typescript
   <Image 
     src={imageSrc} 
     alt={name}
     onError={(e) => {
       // Fallback to generic icon or placeholder
       e.currentTarget.src = '/skills/placeholder.svg';
     }}
   />
   ```

### Invalid Image Paths

**Problem**: Incorrect image path format in skills data structure.

**Solution**:
1. TypeScript type checking ensures `image` property is a string
2. Path resolution logic in SkillDataProvider handles both local filenames and full URLs
3. During implementation, validate all image paths before committing
4. Use consistent naming convention (kebab-case) for all icon filenames

### Missing Skill Data

**Problem**: Skills array is empty or undefined.

**Solution**:
1. TypeScript `const` assertion ensures arrays are always defined
2. If an array is accidentally empty, the component will render an empty category section with heading only
3. No runtime errors occur; the section simply has no skill icons

### Responsive Layout Breaks

**Problem**: Too many skills in a category cause layout overflow or wrapping issues.

**Solution**:
1. Existing `flex-wrap` class ensures skills wrap to multiple rows
2. Responsive gap classes (`gap-2 sm:gap-3 md:gap-4 lg:gap-5 xl:gap-6`) maintain spacing
3. Max-width containers prevent excessive horizontal expansion
4. CSS grid would be an alternative if flex layout causes issues, but current flex implementation should handle 13 items per category

### Animation Performance

**Problem**: Animating 55+ skill icons simultaneously could cause performance issues.

**Solution**:
1. Intersection observer ensures animations only trigger when scrolled into view
2. Staggered animation delays (`index * animationDelay`) spread out the animation load
3. Framer Motion optimizes animations using transform and opacity (GPU-accelerated properties)
4. `triggerOnce: true` ensures animations run only once, not on every scroll

## Testing Strategy

This feature focuses on data structure replacement, icon integration, and component rendering. Property-based testing is not applicable because:
- The skills data is static configuration, not dynamic logic with variable inputs
- The component is primarily presentational with no complex business logic
- Icon loading is handled by Next.js Image component (already tested by Next.js)
- Animations are handled by Framer Motion library (already tested by library authors)

### Unit Testing Approach

**Test Coverage Areas:**
1. **Skills Data Structure Validation**
   - Verify all six category arrays are exported from constants/index.ts
   - Verify old arrays (FRONTEND_SKILL, BACKEND_SKILL, DATABASE_SKILL, FULLSTACK_SKILL) are removed
   - Verify each skill object has required properties (skill_name, image, width, height)
   - Verify image paths use correct format (local filename or full URL)

2. **Skills Component Rendering**
   - Verify component renders six category sections in correct order
   - Verify each category heading displays correct text
   - Verify SkillDataProvider is called with correct props for each skill
   - Verify old category sections are removed

3. **Icon Path Resolution**
   - Verify local filenames are prepended with "/skills/"
   - Verify full URLs are used directly without modification
   - Verify alt text matches skill_name for accessibility

4. **Responsive Layout**
   - Verify CSS classes for responsive spacing are maintained
   - Verify flex-wrap ensures skills wrap properly on small screens
   - Verify max-width constraints prevent overflow

### Integration Testing Approach

**Test Coverage Areas:**
1. **End-to-End Icon Loading**
   - Load skills section in browser
   - Verify all 55+ icons load successfully without 404 errors
   - Verify icons display at correct dimensions
   - Verify fallback behavior for missing icons

2. **Visual Regression Testing**
   - Compare skills section rendering before/after changes
   - Verify gradient text styling preserved
   - Verify spacing and alignment consistent with original design
   - Verify animations trigger correctly on scroll

3. **Cross-Browser Testing**
   - Test in Chrome, Firefox, Safari, Edge
   - Verify SVG icons render correctly across browsers
   - Verify animations work consistently

4. **Responsive Testing**
   - Test on mobile (320px, 375px, 425px)
   - Test on tablet (768px, 1024px)
   - Test on desktop (1440px, 1920px)
   - Verify skill name display switches between label and tooltip appropriately

### Manual Testing Checklist

**Before Deployment:**
- [ ] All 55+ icon files downloaded and placed in `public/skills/`
- [ ] All icon filenames match the `image` property in skills arrays
- [ ] All icons are web-optimized (< 50KB, correct format)
- [ ] Skills data structure contains all 55+ technologies across 6 categories
- [ ] Old skill arrays removed from constants/index.ts
- [ ] Skills component renders all 6 new categories
- [ ] Old category sections removed from Skills component
- [ ] All imports updated (old arrays removed, new arrays imported)
- [ ] Dev server runs without errors
- [ ] Skills section displays correctly on localhost
- [ ] All icons load without 404 errors
- [ ] Hover effects work on desktop
- [ ] Animations trigger on scroll
- [ ] Mobile layout displays skill names above icons
- [ ] Desktop layout displays tooltips on hover
- [ ] Responsive spacing looks correct on all screen sizes
- [ ] Gradient heading text displays correctly

### Test Execution Strategy

**Unit Tests:**
- Use Jest + React Testing Library for component tests
- Mock Next.js Image component to avoid image loading in tests
- Mock Framer Motion to avoid animation complexity in tests
- Test data structure exports directly from constants/index.ts

**Integration Tests:**
- Use Playwright or Cypress for end-to-end tests
- Load skills page and verify all icons visible
- Check for console errors or 404 network requests
- Verify animations trigger using page interactions

**Visual Tests:**
- Use Percy or Chromatic for visual regression
- Capture screenshots at multiple viewport sizes
- Compare against baseline before changes

**Manual Tests:**
- Developer performs manual checklist before PR
- QA performs cross-browser testing on staging
- Designer reviews visual consistency
