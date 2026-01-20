# CLAUDE.md

> **STOP! READ THIS FIRST.**
> 
> Before writing ANY code or running ANY command:
> 1. Ask clarifying questions
> 2. Create spec files in `/specs` folder
> 3. Wait for approval
> 
> **NEVER skip to implementation. NEVER create todos without specs first.**
> 
> **EVERY TIME you create specs (first time OR next feature), you MUST ask for verification before implementing.**

---

## Workflow

### If Starting Fresh
When I give you a new feature request, follow Phase 1 → 2 → 3.

### If Specs Already Exist
Skip to Phase 3. Check `/specs` folders for progress and ask:
"I see specs exist. Which feature to work on? [list folders]"

### If Continuing Work
When I say:
- "next task" → Find current feature's first unchecked task
- "continue" → Same as above
- "task 3" → Implement task #3 in current feature
- "feature 04" or "04-file-upload-api" → Switch to that feature folder
- "next feature" → **See below**

### If Moving to Next Feature
When I say "next feature" or current feature is complete:
1. Create spec files for next feature (requirements.md, design.md, tasks.md)
2. **STOP**
3. **Ask:** "Created specs for [feature-name]. Please review. Ready to implement?"
4. **Wait for my approval**
5. Only after I confirm, start implementation

**NEVER auto-start implementation after creating specs. ALWAYS ask for verification first.**

For each task:
1. Read current feature's `tasks.md`
2. Find the task
3. Implement with tests
4. Mark complete `- [x]`
5. Wait for confirmation before next

---

### Phase 1: Clarify (MANDATORY)
**DO NOT SKIP THIS PHASE.**

Before creating any files, folders, or code, ask:
- **What is the scope?** (Backend only / Frontend only / Full-stack)
- MVP or production?
- Who are the users? (auth needed?)
- Any constraints? (time, tech, complexity)
- What edge cases matter?
- Any specific requirements not mentioned?

**Wait for my answers. Do not proceed until I respond.**

### Phase 2: Spec (Create ALL at once)
After I answer, create ALL spec folders at once. Do not ask for confirmation between each folder.

**Create all folders in `/specs`:**
```
/specs
├── /01-[feature-name]
│   ├── requirements.md
│   ├── design.md
│   └── tasks.md
├── /02-[feature-name]
│   ├── requirements.md
│   ├── design.md
│   └── tasks.md
├── /03-[feature-name]
│   └── ...
└── /XX-[feature-name]
    └── ...
```

**Example specs based on scope:**

**Backend only:**
```
/specs
├── /01-project-setup
├── /02-database-schema
├── /03-api-endpoint-1
├── /04-api-endpoint-2
└── /05-error-handling
```

**Frontend only:**
```
/specs
├── /01-project-setup
├── /02-component-1
├── /03-component-2
├── /04-api-integration
└── /05-state-management
```

**Full-stack:**
```
/specs
├── /01-backend-setup
├── /02-frontend-setup
├── /03-database-schema
├── /04-api-endpoints
├── /05-ui-components
└── /06-integration
```

Create ALL folders with their requirements.md, design.md, tasks.md in ONE go.

**Then ask ONCE:**
"I've created all spec folders. Please review them. Ready to start implementation?"

Wait for my approval before any implementation.

### Spec File Templates

**requirements.md:**
```markdown
# [Feature Name]

## User Story
As a [user], I want to [action] so that [benefit].

## Acceptance Criteria
- [ ] Criteria 1
- [ ] Criteria 2

## Out of Scope
- Item 1
```

**design.md:**
```markdown
# [Feature Name] - Design

## Approach
Brief description of how to build this.

## API Contract (if applicable)
### POST /api/endpoint
Request:
Response:

## Database Changes (if applicable)
Table/Entity changes.

## Components (if UI)
- ComponentName: purpose

## Wireframe (if UI)
ASCII diagram
```

**tasks.md:**
```markdown
# [Feature Name] - Tasks

- [ ] Task 1: description
- [ ] Task 2: description
- [ ] Task 3: description
```

---

### Phase 3: Implement (One by One)
After I approve specs:
1. Ask "Which feature to start? (e.g., 01-backend-setup)"
2. Show tasks from that feature's tasks.md
3. Implement FIRST task only
4. Write test for that task
5. Mark task complete `- [x]`
6. **Stop and ask:** "Task complete. Continue to next task?"
7. Wait for my confirmation
8. Repeat until feature complete
9. Ask "Feature complete. Move to next feature?"
10. **If yes:** Create specs for next feature → **Ask to verify** → Wait for approval → Then implement

## Tech Stack

**Use only what's needed based on the task:**

| Scope | Stack |
|-------|-------|
| Backend only | NestJS + Fastify, TypeORM/Prisma, PostgreSQL |
| Frontend only | Next.js (App Router), React |
| Full-stack | All of the above |

- Testing: Jest (backend), React Testing Library (frontend)
- Package manager: yarn

## Project Structure

**Adjust based on scope:**

**Backend only:**
```
/project-root
├── CLAUDE.md
├── /specs
├── /src
│   ├── main.ts
│   ├── app.module.ts
│   └── /modules
└── /prisma (or /database for TypeORM)
```

**Frontend only:**
```
/project-root
├── CLAUDE.md
├── /specs
├── /app
└── /components
```

**Full-stack:**
```
/project-root
├── CLAUDE.md
├── /specs
├── /backend
│   ├── /src
│   └── /prisma
└── /frontend
    ├── /app
    └── /components
```

## Rules

### Do
- Ask questions when unclear
- Create specs before code
- One task at a time
- Write tests for each task
- Use TypeScript strict mode
- Handle errors properly
- Add input validation

### Don't
- Skip clarification phase
- Create todos before specs exist
- Run `mkdir`, `yarn init`, or any setup command before specs approved
- Implement without approved spec
- **Start implementing next feature without asking to verify specs first**
- Do multiple tasks at once
- Leave code untested
- Hardcode values
- Ignore edge cases

## UI/UX Design Guidelines

When building frontend, create professional, polished UI:

### Page Structure
- **Header**: Logo/title left, navigation right
- **Hero Section**: Title, subtitle, CTA buttons
- **Feature Cards**: Icon + title + description (3 columns)
- **Forms**: Card wrapper, clear labels, proper spacing
- **Tables**: Clean rows, status badges, action buttons

### Design Patterns
```
Landing Page:
┌─────────────────────────────────────────────┐
│  Logo                    Nav Links  [CTA]   │
├─────────────────────────────────────────────┤
│                                             │
│           Hero Title (bold, large)          │
│        Subtitle (muted, smaller)            │
│        [Primary CTA]  [Secondary CTA]       │
│                                             │
├─────────────────────────────────────────────┤
│  ┌─────────┐  ┌─────────┐  ┌─────────┐     │
│  │  Icon   │  │  Icon   │  │  Icon   │     │
│  │  Title  │  │  Title  │  │  Title  │     │
│  │  Desc   │  │  Desc   │  │  Desc   │     │
│  └─────────┘  └─────────┘  └─────────┘     │
└─────────────────────────────────────────────┘

Form Page:
┌─────────────────────────────────────────────┐
│  ← Back                                     │
├─────────────────────────────────────────────┤
│   ┌─────────────────────────────────────┐   │
│   │  Form Title                         │   │
│   │  ─────────────────────────────────  │   │
│   │  Label            [Input________]   │   │
│   │  Label            [Select______▼]   │   │
│   │  Label            [Textarea_____]   │   │
│   │                   [____________]    │   │
│   │                                     │   │
│   │              [Submit Button]        │   │
│   └─────────────────────────────────────┘   │
└─────────────────────────────────────────────┘

Admin Table:
┌─────────────────────────────────────────────┐
│  Title                    [Filter▼] [Sort▼] │
├─────────────────────────────────────────────┤
│  ID  │ Date │ Location │ Status  │ Actions  │
│  ────┼──────┼──────────┼─────────┼────────  │
│  001 │ Jan  │ Dubai    │ 🟢 Done │ [View]   │
│  002 │ Jan  │ AD       │ 🟡 Pending│ [View] │
└─────────────────────────────────────────────┘
```

### Style Rules
- Use shadcn/ui or Tailwind components
- Consistent padding: p-4, p-6, p-8
- Rounded corners: rounded-lg
- Shadows on cards: shadow-sm
- Status colors: blue=new, yellow=pending, green=done, red=rejected
- Icons from lucide-react
- Responsive: mobile-first

### Do
- Create landing/home page with hero + features
- Use cards to wrap forms
- Add loading states
- Add success/error toasts
- Use icons for visual clarity

### Don't
- Plain unstyled HTML
- Forms without card wrapper
- Missing navigation
- No feedback on actions

- Use descriptive variable names
- Keep functions small (< 20 lines)
- Add JSDoc comments for public functions
- Use async/await over callbacks
- Handle errors with try/catch
- Return early to avoid nesting

## Testing

Every task must include:
- Unit test for the function/component
- For API endpoints: test success + error cases
- For UI components: test render + interactions

## Commands

```bash
# Backend only
yarn start:dev
yarn test

# Frontend only
yarn dev
yarn test

# Full-stack
cd backend && yarn start:dev
cd frontend && yarn dev
```
