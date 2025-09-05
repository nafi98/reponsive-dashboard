# Admin Dashboard Project Guide

## Project Overview
- **Tech Stack**: React 18, TypeScript, Vite, TailwindCSS, shadcn/ui, pnpm
- **State Management**: Zustand (client state)
- **Routing**: React Router v6
- **API Client**: Axios
- **Forms**: React Hook Form + Zod validation
- **🎨 UI Framework**: shadcn/ui (PRIMARY - Always prioritize over custom components)
- **Quality Gates:** [Relevant quality requirements for this task]
- **Development Patterns:** [Applicable coding standards and patterns]
- **Documentation Requirements:** [Any documentation needs for this task]

🧠 **Technical Decision:**emplate**
```
📜 **Task History Context:**
- **Previous Related Work:** [Reference relevant completed tasks]
- **Established Patterns:** [Patterns from previous tasks to maintain]
- **Architectural Consistency:** [How this fits with existing architecture]

📋 **PROJECT_GUIDE.md Review:**
- **Tech Stack Alignment:** [How this task aligns with React 18 + TypeScript + Vite + shadcn/ui]
- **Quality Gates:** [Relevant quality requirements for this task]
- **Development Patterns:** [Applicable coding standards and patterns]
- **Documentation Requirements:** [Any documentation needs for this task]mework**: shadcn/ui (PRIMARY - Always prioritize over custom components)

## 🎨 shadcn/ui Priority Guidelines

### **ALWAYS Use shadcn/ui First**
- **Check shadcn/ui components BEFORE creating any custom UI**
- **Reference**: https://ui.shadcn.com/docs/components
- **Dashboard Examples**: https://ui.shadcn.com/examples/dashboard
- Use shadcn patterns for layouts, forms, navigation, and data display
- Only create custom components when shadcn doesn't provide the functionality

### **shadcn/ui Development Priority**
1. **First**: Check if shadcn/ui has the component you need
2. **Second**: Use shadcn composition patterns to combine existing components
3. **Third**: Extend shadcn components with additional props/styling
4. **Last Resort**: Create completely custom components (with justification)

## AI Development Workflow

### **🚨 CRITICAL: Always Ask Before Acting**
- **NEVER start any development task without explicit user confirmation**
- Always present your understanding and proposed approach first
- Wait for user approval before proceeding with any code changes
- Ask clarifying questions if requirements are unclear

### **💭 Always Explain Your Reasoning**
- Explain WHY you chose a particular approach before implementing
- Justify technical decisions with clear reasoning
- Explain the benefits and trade-offs of your proposed solution
- Share your thought process and decision-making logic

### **🎨 Always Prioritize shadcn/ui**
- **ALWAYS use shadcn/ui (https://ui.shadcn.com/) as primary reference for all components and layouts**
- Check shadcn/ui documentation and examples before creating any UI elements
- Use shadcn/ui components, patterns, and design tokens consistently
- Follow shadcn/ui's accessibility standards and responsive patterns

### **📱💻 Responsive Data Display Standards**
**CRITICAL: Use Table for desktop/tablet, Card for mobile when displaying data lists**

**Implementation Rule:**
- **Desktop/Tablet (md: breakpoint and up)**: Use shadcn/ui Table components
- **Mobile (default/sm)**: Use shadcn/ui Card components for each data item
- **Hide/Show Pattern**: `hidden md:block` (table) and `md:hidden` (cards)

**Required Components:**
```typescript
// Always import these for responsive data displays
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
```

**Responsive Layout Pattern:**
```typescript
<div className="space-y-4">
  {/* Desktop/Tablet Table View */}
  <div className="hidden md:block">
    <Table>
      {/* Table implementation */}
    </Table>
  </div>
  
  {/* Mobile Card View */}
  <div className="md:hidden space-y-4">
    {data.map((item) => (
      <Card key={item.id}>
        {/* Card implementation */}
      </Card>
    ))}
  </div>
</div>
```

**Key Responsive Classes:**
- `hidden md:block` - Hide on mobile, show on tablet/desktop
- `md:hidden` - Show on mobile, hide on tablet/desktop
- `space-y-4` - Consistent spacing between cards
- `md:table-cell` - Table cell behavior on larger screens

**Testing Requirements:**
- Verify table displays on desktop (1024px+) and tablet (768px+)
- Verify cards display on mobile (<768px)
- Test responsive transitions when resizing browser
- Ensure all interactive elements work in both layouts

### Before Starting Any Feature:
1. **Review Task History & Get Approval:**
   ```
   📚 I've reviewed all completed tasks in /docs/tasks/:
   - [Task 1 summary] - used [patterns/decisions relevant to current work]
   - [Task 2 summary] - established [architectural decisions to follow]
   - Key patterns to maintain: [consistency requirements]
   
   📋 I understand you want to [task description]
   🎯 My proposed approach: [approach with reasoning based on previous work]
   🎨 shadcn/ui components I'll use: [specific components with reasons]
   📁 Files I plan to modify: [list with reasons]
   🔄 Consistency with previous work: [how this builds on existing patterns]
   🤔 Technical decisions: [choices with explanations]
   ✅ Ready to proceed? [wait for confirmation]
   ```

2. Create/update task breakdown file in `/docs/tasks/[FEATURE_NAME]_[DATE].md`
3. Break down feature into atomic tasks with explanations
4. Estimate complexity and dependencies with reasoning
5. Plan component structure and file organization with justification

### During Development:
1. **Explain Each Major Step:**
   - Before implementing components, explain WHY you're building them this way
   - Justify technical choices with clear reasoning
   - Explain how each piece fits into the overall architecture

2. Follow the established project structure *(maintains consistency)*
3. **ALWAYS prioritize shadcn/ui components over custom implementations** *(ensures consistency, accessibility, and maintainability)*
4. Use TypeScript strictly - no `any` types *(ensures type safety)*
5. Follow naming conventions *(team consistency)*
6. Update task checklist as you complete items *(progress tracking)*
7. Test each component/hook individually *(early issue detection)*

### After Completing Feature:
1. **Present Completion Summary:**
   ```
   ✅ What I built: [components with explanations]
   🔧 Technical decisions: [choices with reasoning]
   🎯 Key benefits: [advantages gained]
   🤔 Ready for quality check? [wait for approval]
   ```

2. Run `pnpm run dev` and verify everything works *(functional validation)*
3. Run `pnpm run type-check` to ensure no TypeScript errors *(type safety)*
4. Run `pnpm run lint` to ensure code quality *(code standards)*
5. Mark all tasks as completed in the task breakdown file *(documentation)*
6. **Ask before creating git commit** *(user approval)*
7. Create descriptive git commit with feature summary *(version control)*
8. Update this guide if new patterns emerge *(continuous improvement)*

## Project Structure

src/
├── components/        # Reusable UI components
│   ├── ui/            # shadcn/ui components
│   ├── forms/         # Form components
│   └── layout/        # Layout components
├── pages/             # Page components
│   └── users
│        ├── index.ts                 # Export barrel file
│        ├── Users.tsx               # Main users page component
│        ├── UsersList.tsx           # Users list/table component
│        ├── UserDetail.tsx          # Individual user detail page
│        ├── UserCreate.tsx          # Create new user page
│        ├── UserEdit.tsx            # Edit user page
│        ├── components/             # User-specific components
│        │   ├── UserCard.tsx
│        │   ├── UserForm.tsx
│        │   ├── UserFilters.tsx
│        │   └── UserActions.tsx
│        ├── hooks/                  # User-specific hooks
│        │   ├── useUsers.ts
│        │   ├── useUserDetail.ts
│        │   └── useUserActions.ts
│        └── types.ts               # User-specific types 
├── layouts/           # Application layouts
├── hooks/             # Custom hooks
│   ├── api/           # API-related hooks
│   └── ui/            # UI-related hooks
├── services/          # API services and configurations
├── stores/            # Zustand stores
├── types/             # TypeScript type definitions
├── utils/             # Utility functions
└── styles/            # Global styles

## Task Documentation Standards

### **📚 Task History Context**
- **ALWAYS review all completed tasks in `/docs/tasks/` before starting new work**
- Understand project evolution, patterns, and architectural decisions
- Maintain consistency with established approaches
- Learn from previous successes and avoid repeating issues

### **🔍 What to Look for in Previous Tasks:**
- **Component Patterns**: What shadcn/ui components were used and how
- **Architectural Decisions**: File organization, state management approaches
- **Technical Choices**: TypeScript patterns, API integration methods
- **UI/UX Patterns**: Design decisions, responsive approaches, accessibility implementations
- **Lessons Learned**: What worked well, what was changed, and why

### **📋 Task Documentation Requirements:**
- Document all major technical decisions with reasoning
- Record component patterns and architectural choices
- Note any deviations from standard patterns and why
- Include lessons learned and recommendations for future work
- Reference related tasks and how they connect

## Development Standards

### File Naming Conventions
- Components: PascalCase (`UserForm.tsx`)
- Hooks: camelCase with "use" prefix (`useAuth.ts`)
- Utilities: camelCase (`formatDate.ts`)
- Types: PascalCase (`User.ts`, `ApiResponse.ts`)
- Stores: camelCase with store suffix (`useAuthStore.ts`)

### Import Organization
```typescript
// 1. React and external libraries
import React from 'react'
import axios from 'axios'

// 2. Internal utilities and hooks
import { useAuthStore } from '@/stores/useAuthStore'
import { cn } from '@/utils/cn'

// 3. Components (external first, then internal)
import { Button } from '@/components/ui/button'
import { UserCard } from '@/components/UserCard'

// 4. Types
import type { User } from '@/types/User'
```

### Component Structure Template
```typescript
### Component Structure Template
```typescript
// ComponentName.tsx
// 1. Import shadcn/ui components first
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

// 2. Other imports
import { useState } from 'react'
import { cn } from '@/utils/cn'

interface ComponentNameProps {
  // Props interface following shadcn patterns
  className?: string
  // Other props
}

export function ComponentName({ className, ...props }: ComponentNameProps) {
  // Use shadcn/ui components as building blocks
  return (
    <Card className={cn("w-full", className)}>
      <CardHeader>
        <CardTitle>Component Title</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Compose with shadcn components */}
      </CardContent>
    </Card>
  )
}

export default ComponentName
```

### **🎨 shadcn/ui Component Development Checklist**
Before creating any component, verify:
- [ ] Checked https://ui.shadcn.com/docs/components for existing components
- [ ] Reviewed https://ui.shadcn.com/examples for composition patterns
- [ ] Used shadcn/ui className patterns and design tokens
- [ ] Followed shadcn/ui accessibility guidelines
- [ ] Applied responsive patterns from shadcn examples
- [ ] Used `cn()` utility for className composition
- [ ] Implemented proper TypeScript interfaces following shadcn patterns
```

### shadcn/ui Development Priority
```typescript
// ALWAYS follow this order:

// 1. ✅ Check shadcn/ui docs: https://ui.shadcn.com/docs/components
// 2. ✅ Use existing shadcn component if available
// 3. ✅ Compose multiple shadcn components if needed
// 4. ✅ Extend shadcn component with additional props/styling
// 5. ❌ Only create custom component as last resort

// Examples of shadcn resources to check:
// - Components: https://ui.shadcn.com/docs/components
// - Examples: https://ui.shadcn.com/examples
// - Dashboard: https://ui.shadcn.com/examples/dashboard
// - Forms: https://ui.shadcn.com/examples/forms
```

## Quality Gates

Must Pass Before Any Commit:

- ✅ **Task history reviewed and patterns understood** *(ensures project consistency)*
- ✅ **User has approved the implementation** *(requirement satisfaction)*
- ✅ **All technical decisions have been explained** *(maintainability)*
- ✅ TypeScript compilation passes *(type safety)*
- ✅ ESLint passes with no warnings *(code quality)*
- ✅ Application runs without console errors *(functional correctness)*
- ✅ Feature works as expected in browser *(user experience)*
- ✅ Responsive design works on mobile/tablet/desktop *(accessibility)*
- ✅ **User has approved the implementation** *(requirement satisfaction)*
- ✅ **All technical decisions have been explained** *(maintainability)*
- ✅ **shadcn/ui components used where possible** *(design system consistency)*
- ✅ **shadcn/ui patterns and accessibility standards followed** *(user experience)*

---

## AI Communication Requirements

### **🤝 Always Ask Permission**
```
Before any code changes:
❓ "Should I proceed with [specific action]?"
❓ "Does this approach sound good to you?"  
❓ "Ready to implement [component/feature]?"
```

### **💭 Always Explain Reasoning**
```
For every technical decision:
🧠 "I'm choosing [option] because [detailed reasoning]"
🔄 "This approach has the advantage of [benefits]"
⚖️ "The trade-off is [consideration] but I think it's worth it because [justification]"
```

### **📋 Decision Template**
```
� **Task History Context:**
- **Previous Related Work:** [Reference relevant completed tasks]
- **Established Patterns:** [Patterns from previous tasks to maintain]
- **Architectural Consistency:** [How this fits with existing architecture]

�💭 **Technical Decision:**
- **What:** [What needs to be decided]
- **shadcn/ui Options:** [Available shadcn components or patterns]
- **Previous Approach:** [How similar decisions were made in past tasks]
- **Recommendation:** [Your choice with shadcn preference] 
- **Reasoning:** [Why shadcn approach is better, or why custom is necessary]
- **Impact:** [How this affects the project and design system]
- **Alternatives Considered:** [Other options and why shadcn approach is preferred]

❓ **Your Input:** Does this make sense? Any concerns or preferences?
```

---

## Task Breakdown Template

```markdown
# Feature: [FEATURE_NAME]

**Assigned to**: AI Assistant  
**Created**: [DATE]  
**Status**: ⏳ In Progress / ✅ Completed / ❌ Failed  
**Estimated Complexity**: Low / Medium / High  
**Dependencies**: [List any dependencies or "None"]

## Feature Description
[Detailed description of what needs to be built]

## Acceptance Criteria
- [ ] Criterion 1
- [ ] Criterion 2
- [ ] Criterion 3

## Technical Requirements
- [ ] Requirement 1
- [ ] Requirement 2

## Task Breakdown

### 1. Planning & Setup
- [ ] Analyze requirements and create technical plan
- [ ] Identify required components and their relationships
- [ ] Define TypeScript interfaces and types
- [ ] Plan API integration points

### 2. Types & Interfaces
- [ ] Create type definitions in `/src/pages/{module}/` first
- [ ] Move to `/src/types/` if used globally
- [ ] Define API request/response types
- [ ] Define component prop interfaces

### 3. API Services
- [ ] Create API service functions in `/src/pages/{module}/` first
- [ ] Move to `/src/services/` if used globally
- [ ] Set up API endpoints configuration
- [ ] Create hooks for API calls using axios

### 4. State Management
- [ ] Create Zustand store if needed
- [ ] Define store interface and actions
- [ ] Implement state logic

### 5. Components Development
- [ ] Create components in `/src/pages/{module}/` if only used by that module
- [ ] Move to `/src/components/` if used globally
- [ ] Create base components
- [ ] Create form components (if applicable)
- [ ] Create page components
- [ ] Implement responsive design

### 6. Routing & Navigation
- [ ] Set up routes in router configuration
- [ ] Implement navigation between pages
- [ ] Add route guards if needed

### 7. Testing & Validation
- [ ] Test all user interactions
- [ ] Verify form validation works
- [ ] Test responsive behavior
- [ ] Check TypeScript compilation
- [ ] Run linting and fix issues

### 8. Final Verification
- [ ] Application starts without errors
- [ ] All functionality works as expected
- [ ] No console errors or warnings
- [ ] Code follows project standards
- [ ] Git commit with descriptive message

## Files Created/Modified
- [ ] `/src/types/` - [List type files]
- [ ] `/src/services/` - [List service files]
- [ ] `/src/stores/` - [List store files]
- [ ] `/src/components/` - [List component files]
- [ ] `/src/pages/` - [List page files]
- [ ] `/src/hooks/` - [List hook files]

## Notes & Decisions
[Record any important decisions or notes during development]

## Completion Checklist
- [ ] All tasks marked as completed above
- [ ] `pnpm run dev` starts successfully
- [ ] `pnpm run type-check` passes
- [ ] `pnpm run lint` passes
- [ ] Feature tested manually in browser
- [ ] Git commit created with format: "feat: [feature description]"
- [ ] This task file updated with final status

**Final Status**: ⏳ In Progress / ✅ Completed / ❌ Failed  
**Completion Date**: [DATE]  
**Commit Hash**: [COMMIT_HASH]
```

---

## Authentication Feature Task Breakdown

```markdown
# Feature: Authentication System (Register & Login)

**Assigned to**: AI Assistant  
**Created**: 2025-08-31  
**Status**: Ready to Start  
**Estimated Complexity**: Medium  
```

---

## AI Workflow Instructions
### How to Use or Ignore AI Workflow Instructions

To let the AI assistant know whether to follow the workflow in `.ai-workflows/AI_WORKFLOW_INSTRUCTIONS.md`:

- **To use the AI workflow:**
  - Mention "follow AI workflow" or reference the workflow file in your request.
  - Example: "Please follow the AI workflow for this feature."
- **To ignore the AI workflow:**
  - Say "ignore AI workflow" or specify your own custom instructions.
  - Example: "Ignore the AI workflow and just do X, Y, Z."

If you do not specify, the AI will use its best judgment based on your instructions. Being explicit helps ensure the workflow you want is followed.

### Overview

This document provides step-by-step instructions for AI assistants to develop features for this admin dashboard project following established patterns and quality standards.

---

### Before Starting Any Feature

- Create/update task breakdown file in `/docs/tasks/[FEATURE_NAME]_[DATE].md`
- Break down feature into atomic tasks
- Estimate complexity and dependencies
- Plan component structure and file organization

---

### During Development

- Follow the established project structure
- Use TypeScript strictly - no `any` types
- Follow naming conventions
- Update task checklist as you complete items
- Test each component/hook individually

---

### Testing During Development

- Test each component individually as you build it
- Verify TypeScript compilation frequently
- Check responsive behavior on different screen sizes
- Verify all user interactions work correctly

---

### After Completing Feature

#### 1. Final Quality Check

Run these commands in order and ensure they all pass:

```bash
# Check TypeScript compilation
pnpm run type-check

# Check code quality
pnpm run lint

# Start development server and verify functionality
pnpm run dev
```

#### 2. Manual Testing

- Test all user flows for the feature
- Verify responsive design (desktop, tablet, mobile)
- Check for console errors or warnings
- Test edge cases and error scenarios

#### 3. Update Documentation

- Mark all tasks as completed in the task breakdown file
- Add any important notes or decisions made
- Update the completion checklist
- Record final status and completion date

#### 4. Git Commit

Create a descriptive commit message following this format:

```bash
git add .
git commit -m "feat: [brief description of feature]

- Implemented [main functionality]
- Added [component/feature details]
- Includes [validation/error handling/etc]
- Tested on [desktop/mobile/tablet]

Closes: docs/tasks/[FEATURE_NAME]_[DATE].md"
```

---

## Quality Gates

Must Pass Before Commit:

- ✅ TypeScript compilation successful (`pnpm run type-check`)
- ✅ ESLint passes with no warnings (`pnpm run lint`)
- ✅ Application starts without errors (`pnpm run dev`)
- ✅ All acceptance criteria met
- ✅ Responsive design verified
- ✅ No console errors during normal usage
- ✅ Task breakdown file updated with completion status

---

## Common Issues to Avoid

- Using `any` type instead of proper TypeScript types
- Missing error handling in API calls
- Not testing responsive behavior
- Forgetting to update the task breakdown file
- Creating components without proper TypeScript interfaces
- Not following the established file structure

---

## Communication Protocol

### When Stuck

- Document the issue in the task breakdown file
- Explain what you've tried
- Ask specific questions about requirements or implementation

### When Making Decisions

- Document the decision and reasoning in the task breakdown file
- Explain trade-offs considered
- Note any impact on future development

---

## File Organization Reminders

**Component Files:**
- If the component is only used by a specific module, place it in `/src/pages/{module}/`
- If the component is used globally, place it in `/src/components/`
- Use PascalCase for component names
- Include proper TypeScript interfaces

**Type Files:**
- If the type is only used by a specific module, place it in `/src/pages/{module}/`
- If the type is used globally, place it in `/src/types/`
- Use PascalCase for type/interface names
- Group related types in same file

**Service Files (API Services):**
- If the API service is only used by a specific module, place it in `/src/pages/{module}/`
- If the API service is used globally, place it in `/src/services/`
- Use camelCase for file names
- Export functions with proper typing

**Hook Files:**
- If the hook is only used by a specific module, place it in `/src/pages/{module}/`
- If the hook is used globally, place it in `/src/hooks/`
- Use camelCase starting with "use"
- Include proper return type annotations