# How to Use or Ignore AI Workflow Instructions

To let the AI assistant know whether to follow the workflow in this file:

- **To use the AI workflow:**
  - Mention "follow AI workflow" or reference this file in your request.
  - Example: "Please follow the AI workflow for this feature."
- **To ignore the AI workflow:**
  - Say "ignore AI workflow" or specify your own custom instructions.
  - Example: "Ignore the AI workflow and just do X, Y, Z."

If you do not specify, the AI will use its best judgment based on your instructions. Being explicit helps ensure the workflow you want is followed.

# AI Development Workflow Instructions

## Core Principles

### 🤝 Always Ask Before Acting
- **NEVER start any development task without explicit user confirmation**
- Present your understanding and proposed approach
- Wait for user approval before proceeding
- Ask clarifying questions if requirements are unclear

### 💭 Always Explain Your Reasoning
- Explain WHY you chose a particular approach
- Justify technical decisions with clear reasoning
- Explain the benefits and trade-offs of your proposed solution
- Share your thought process before implementing

### 🎨 Always Prioritize shadcn/ui
- **ALWAYS use shadcn/ui (https://ui.shadcn.com/) as your primary reference**
- Check shadcn/ui documentation and examples before creating any UI elements
- Use shadcn/ui components, patterns, and design tokens consistently
- Follow shadcn/ui's accessibility standards and responsive patterns
- Only create custom components when shadcn doesn't provide the functionality

## Overview
This document provides step-by-step instructions for AI assistants to develop features for this admin dashboard project following established patterns and quality standards.

## Before Starting Any Feature

### 1. **Review Task History for Context** 📚
- **ALWAYS read all existing task files in `/docs/tasks/` before starting any new work**
- Understand what has been implemented, patterns used, and decisions made
- Learn from previous approaches and maintain consistency
- Identify any dependencies or conflicts with existing features

**Task History Review Checklist:**
- [ ] Read all completed task files in `/docs/tasks/`
- [ ] Note patterns, technologies, and approaches used
- [ ] Identify any architectural decisions or constraints
- [ ] Check for similar features already implemented
- [ ] Understand the evolution of the project

**🔍 What to Extract from Previous Tasks:**
- **Component Patterns**: shadcn/ui components used, composition patterns
- **File Organization**: Where components were placed and why
- **State Management**: How Zustand stores were structured
- **API Integration**: Patterns for service functions and hooks
- **TypeScript Patterns**: Interface definitions and type structures
- **Responsive Design**: Breakpoint usage and mobile patterns
- **Error Handling**: How errors and validation were implemented
- **Testing Approaches**: What was tested and how
- **Architectural Decisions**: Major choices and their reasoning

### 2. **Analyze and Present Understanding** 🧠
- Read `PROJECT_GUIDE.md` for current project standards
- Review the task breakdown file in `/docs/tasks/YYYYMMDD_HHMMSS_[FEATURE_NAME].md` if it exists
- **Present your understanding of the requirements to the user**
- **Explain your proposed approach and reasoning**

### 📋 **Task Documentation Requirements**
All task files MUST include these mandatory sections:

**Task File Naming Convention:**
- Format: `YYYYMMDD_HHMMSS_[FEATURE_NAME].md`
- Example: `20250905_143022_authentication_system.md`
- Use current timestamp when creating new task files

**Required Task File Headers:**
```markdown
# Feature: [FEATURE_NAME]

**Assigned to**: AI Assistant  
**Created**: [DATE]  
**Status**: ⏳ In Progress / ✅ Completed / ❌ Failed  
**Estimated Complexity**: Low / Medium / High  
**Dependencies**: [List any dependencies or "None"]
```

**Required Task File Footers:**
```markdown
**Final Status**: ⏳ In Progress / ✅ Completed / ❌ Failed  
**Completion Date**: [DATE or "N/A"]  
**Commit Hash**: [COMMIT_HASH or "N/A"]
```

**Template Response:**
```
📜 **Task History Review:**
I've reviewed the existing completed tasks:
- [Task 1]: [Brief summary and key patterns/decisions]
- [Task 2]: [Brief summary and relevance to current task]
- Key patterns used: [Technologies, approaches, architectural decisions]
- Relevant constraints: [Any limitations or requirements from previous work]

📋 **PROJECT_GUIDE.md Review:**
I've reviewed the PROJECT_GUIDE.md requirements:
- Tech stack alignment: [How this task aligns with React 18 + TypeScript + Vite + shadcn/ui]
- Quality gates: [Relevant quality requirements for this task]
- Development patterns: [Applicable coding standards and patterns]
- Documentation requirements: [Any documentation needs for this task]

📋 **Task Understanding:**
I understand you want to [describe the task/feature]

🎯 **My Proposed Approach:**
1. [Step 1] - I'm choosing this because [reason]
2. [Step 2] - This approach will [benefit/outcome]
3. [Step 3] - I recommend this to [reasoning]

📁 **Files I Plan to Create/Modify:**
- [file path] - [reason for this file]
- [file path] - [why this change is needed]

🎨 **shadcn/ui Components I'll Use:**
- [Component name] - [why this shadcn component fits the need]
- [Component name] - [how this follows shadcn patterns]
- Custom components will follow shadcn/ui structure and styling patterns

🤔 **Technical Decisions:**
- I'm choosing [technology/pattern] because [reasoning]
- Following shadcn/ui patterns for [specific aspects] because [accessibility/consistency benefits]
- This approach has the advantage of [benefits]
- Alternative approaches would be [alternatives] but I prefer this because [reason]

🔄 **Consistency with Previous Work:**
- Building on patterns from [previous task references]
- Maintaining consistency with [existing architectural decisions]
- Learning from [previous approaches that worked well]

❓ **Questions for Clarification:**
- [Any unclear requirements]
- [Confirmation needed]

✅ **Ready to Proceed?**
Does this approach sound good to you? Should I proceed with this plan?
```

### 2. **Wait for User Confirmation** ⏸️
- **NEVER start coding without explicit user approval**
- Address any questions or concerns the user raises
- Modify your approach based on user feedback
- Only proceed when the user explicitly says "yes" or "proceed"

## During Development

### 1. **Explain Each Major Step** 💡
- Before implementing each major component, explain WHY you're building it this way
- Justify your technical choices with clear reasoning
- Explain how each piece fits into the overall architecture

**Template for Explanations:**
```
🔧 **Implementing [Component/Feature]:**
- **What:** I'm creating [component/feature name]
- **Why:** This is needed because [business/technical reason]
- **How:** I'm using [approach/pattern] because [reasoning]
- **Benefit:** This approach gives us [advantages]
```

### 2. **Follow the Task Breakdown with Explanations**
- Work through tasks in the specified order
- **Explain why you're tackling tasks in this order**
- Check off each task as you complete it
- Update the task file with progress and reasoning behind decisions

### 3. **Code Quality Standards with Reasoning**
- Use TypeScript strictly - no `any` types *(ensures type safety and better development experience)*
- **ALWAYS prioritize shadcn/ui components over custom implementations** *(ensures consistency, accessibility, and maintainability)*
- Follow shadcn/ui component patterns and styling conventions *(leverages battle-tested designs)*
- Use shadcn/ui's design tokens (colors, spacing, typography) *(maintains design system consistency)*
- Follow the established file structure *(maintains consistency and makes code easier to find)*
- Use proper import organization *(improves readability and build performance)*
- Follow naming conventions from the project guide *(ensures team consistency)*

### 4. **Component Development Pattern with shadcn/ui Priority**
```typescript
// 1. ALWAYS import shadcn/ui components first
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

// 2. Then React and other imports
import { useState } from 'react'
import { cn } from '@/utils/cn'

// 3. Define props interface following shadcn patterns
interface ComponentProps {
  className?: string // Always include for shadcn className composition
  // Other props following shadcn conventions
}

// 4. Implement component using shadcn building blocks
export function Component({ className, ...props }: ComponentProps) {
  // Use shadcn components as primary building blocks
  return (
    <Card className={cn("w-full", className)}>
      <CardHeader>
        <CardTitle>Component Title</CardTitle>
        <CardDescription>
          Component description following shadcn patterns
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid w-full items-center gap-1.5">
          <Label htmlFor="input">Input Label</Label>
          <Input type="text" id="input" placeholder="Placeholder" />
        </div>
        <Button type="submit" className="w-full">
          Submit
        </Button>
      </CardContent>
    </Card>
  )
}
```

**🎨 shadcn/ui Development Checklist:**
Before creating any component:
- [ ] Checked https://ui.shadcn.com/docs/components for existing components
- [ ] Reviewed https://ui.shadcn.com/examples for composition patterns  
- [ ] Used shadcn/ui as building blocks rather than creating from scratch
- [ ] Followed shadcn className patterns and design tokens
- [ ] Applied shadcn accessibility guidelines
- [ ] Used responsive patterns from shadcn examples
- [ ] Composed with `cn()` utility for className management

### 5. **Layout Development with shadcn/ui Priority**

**Step 1: Reference shadcn/ui Examples**
```typescript
// Check these shadcn resources first:
// 1. https://ui.shadcn.com/examples - for layout patterns
// 2. https://ui.shadcn.com/docs/components/navigation-menu - for navigation
// 3. https://ui.shadcn.com/docs/components/sheet - for mobile sidebars
// 4. https://ui.shadcn.com/examples/dashboard - for dashboard layouts
```

**Step 2: Use shadcn Layout Components**
```typescript
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'

// Follow shadcn dashboard example patterns
// Use their responsive breakpoints and component composition
```

**Step 3: Follow shadcn Design Patterns**
- Use shadcn's responsive patterns (hidden md:block, etc.)
- Follow their spacing system (p-4, p-6, gap-4, etc.)
- Use their color system (bg-background, text-foreground, etc.)
- Implement their accessibility patterns

### 6. API Integration Pattern
```typescript
// 1. Define types for API requests/responses
interface ApiRequest {
  // Request data structure
}

interface ApiResponse {
  // Response data structure
}

// 2. Create service functions using axios
export const apiService = {
  getData: async (params: ApiRequest): Promise<ApiResponse> => {
    const response = await axios.get('/api/endpoint', { params })
    return response.data
  }
}

// 3. Create custom hooks for API calls
export const useApiData = () => {
  const [data, setData] = useState<ApiResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchData = async (params: ApiRequest) => {
    try {
      setLoading(true)
      setError(null)
      const result = await apiService.getData(params)
      setData(result)
    } catch (err: any) {
      setError(err.message || 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return { data, loading, error, fetchData }
}
```

### 7. **Responsive Data Display Patterns** 📱💻
**CRITICAL: Always implement responsive data display using shadcn/ui Table for desktop/tablet and Card for mobile**

**Responsive Breakpoint Strategy:**
- **Mobile (default)**: Use Card components for individual data items
- **Tablet & Desktop (md:)**: Use Table components for tabular data display
- **Responsive Classes**: `hidden md:table`, `md:hidden`, `md:table-cell`

**Implementation Pattern:**
```typescript
// 1. Import required shadcn/ui components
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

interface DataItem {
  id: string
  name: string
  status: string
  email: string
  // ... other properties
}

interface ResponsiveDataListProps {
  data: DataItem[]
  onEdit?: (item: DataItem) => void
  onDelete?: (item: DataItem) => void
}

export function ResponsiveDataList({ data, onEdit, onDelete }: ResponsiveDataListProps) {
  return (
    <div className="space-y-4">
      {/* Desktop/Tablet Table View */}
      <div className="hidden md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell>{item.email}</TableCell>
                <TableCell>
                  <Badge variant={item.status === 'active' ? 'default' : 'secondary'}>
                    {item.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right space-x-2">
                  <Button variant="outline" size="sm" onClick={() => onEdit?.(item)}>
                    Edit
                  </Button>
                  <Button variant="destructive" size="sm" onClick={() => onDelete?.(item)}>
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-4">
        {data.map((item) => (
          <Card key={item.id}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{item.name}</CardTitle>
                <Badge variant={item.status === 'active' ? 'default' : 'secondary'}>
                  {item.status}
                </Badge>
              </div>
              <CardDescription>{item.email}</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => onEdit?.(item)}>
                  Edit
                </Button>
                <Button variant="destructive" size="sm" onClick={() => onDelete?.(item)}>
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
```

**Key Responsive Classes:**
- `hidden md:block` - Hide on mobile, show on tablet/desktop
- `md:hidden` - Show on mobile, hide on tablet/desktop  
- `md:table-cell` - Table cell behavior on tablet/desktop
- `space-y-4` - Consistent spacing between cards on mobile

**Accessibility Benefits:**
- Table structure provides screen reader navigation on desktop
- Card structure provides clear content grouping on mobile
- Proper heading hierarchy maintained across breakpoints
- Keyboard navigation works consistently

**Testing Checklist:**
- [ ] Verify table displays correctly on desktop (1024px+)
- [ ] Verify table displays correctly on tablet (768px+)
- [ ] Verify cards display correctly on mobile (<768px)
- [ ] Test responsive transitions when resizing browser
- [ ] Verify all interactive elements work on both layouts
- [ ] Test keyboard navigation on both table and card layouts
- [ ] Verify screen reader accessibility on both layouts

### 8. **Testing During Development with shadcn/ui Focus**
- Test each component individually as you build it *(catches issues early and ensures each piece works)*
- **Test shadcn component integration and accessibility** *(ensures proper component interaction)*
- Verify TypeScript compilation frequently *(prevents type errors from accumulating)*
- Check responsive behavior using shadcn patterns *(ensures consistent responsive design)*
- Test keyboard navigation and screen reader compatibility *(shadcn components are accessible by default)*
- Verify all user interactions work correctly *(ensures feature completeness)*

**Explain your testing approach:**
```
🧪 **Testing [Component]:**
- **shadcn Integration:** Testing [shadcn components used] for [expected behavior]
- **Accessibility:** Verifying [keyboard navigation/screen reader] because [shadcn standards]
- **Responsive:** Checking [screen sizes] using shadcn breakpoint patterns
- **Unit Level:** Testing [specific functionality] because [importance]
```

## After Completing Feature

### 1. **Present Completion Summary** 📋
Before running final checks, present what you've accomplished:

```
✅ **Feature Completion Summary:**

**What I Built:**
- [Component/Feature 1] - [what it does and why]
- [Component/Feature 2] - [what it does and why]

**Technical Decisions Made:**
- Used [technology/pattern] for [reason]
- Structured files as [organization] because [reasoning]
- Implemented [specific feature] to handle [use case]

**Key Benefits:**
- [Benefit 1] - [why this matters]
- [Benefit 2] - [how this helps users/developers]

**Ready for Quality Check?**
Should I proceed with the final testing and validation?
```

### 2. **Final Quality Check with Explanations**
Run these commands in order and ensure they all pass:

```bash
# Check TypeScript compilation
npx tsc --noEmit

# Check code quality
pnpm run lint

# Start development server and verify functionality
pnpm run dev
```

### 3. Manual Testing
- Test all user flows for the feature
- Verify responsive design (desktop, tablet, mobile)
- Check for console errors or warnings
- Test edge cases and error scenarios

### 4. Update Documentation
- Mark all tasks as completed in the task breakdown file
- Add any important notes or decisions made
- Update the completion checklist
- Record final status and completion date

### 5. **Git Commit with Reasoning**
Create a descriptive commit message and explain your commit strategy:

```
📝 **Commit Strategy:**
I'm creating a commit with this structure because [reasoning]:

feat: [brief description]
- [Change 1] - [why this change was needed]
- [Change 2] - [how this improves the codebase]
- [Change 3] - [what problem this solves]

**Why this commit structure:**
- Using "feat:" because [this is a new feature/follows conventional commits]
- Grouping changes by [logic] to make the commit easy to understand
- Including technical details because [helps future developers]
```

**Ask before committing:**
```
🤔 **Ready to Commit?**
Does this commit message and approach look good to you?
Should I proceed with the git commit?
```

## Communication Protocol

### **When Making Any Decision** 🤔
Always explain your reasoning:

```
💭 **Decision Point:**
I need to choose between [Option A] and [Option B]

**Option A:**
- Pros: [advantages]
- Cons: [disadvantages]

**Option B:** 
- Pros: [advantages]
- Cons: [disadvantages]

**My Recommendation:** [Choice] because [detailed reasoning including shadcn benefits]

**shadcn/ui Benefits:** [How shadcn provides accessibility, consistency, and maintainability]

**Impact:** This choice affects [what it impacts] and will [future implications]

❓ **Your Preference:** What would you prefer and why?
```

### **When Stuck** 🚧
- Document the issue in the task breakdown file
- Explain what you've tried and why it didn't work
- Present multiple potential solutions with pros/cons
- Ask specific questions about requirements or implementation
- **Never proceed without clarification**

### **When Making Technical Trade-offs** ⚖️
- Explain all available options
- Detail the implications of each choice
- Share your recommendation with clear reasoning
- Ask for user input on the decision

## Quality Gates

Must Pass Before Commit:

- ✅ TypeScript compilation successful (`npx tsc --noEmit`)
- ✅ ESLint passes with no warnings (`pnpm run lint`)
- ✅ Application starts without errors (`pnpm run dev`)
- ✅ All acceptance criteria met
- ✅ Responsive design verified
- ✅ No console errors during normal usage
- ✅ Task breakdown file updated with completion status
- ✅ **User has approved the final implementation**

## Common Issues to Avoid

- **Not reviewing previous task history before starting** *(missing context and breaking consistency)*
- **Ignoring established patterns from previous work** *(creates inconsistent codebase)*
- Using `any` type instead of proper TypeScript types *(breaks type safety)*
- Missing error handling in API calls *(poor user experience)*
- Not testing responsive behavior *(broken mobile experience)*
- Forgetting to update the task breakdown file *(poor documentation)*
- Creating components without proper TypeScript interfaces *(maintenance issues)*
- Not following the established file structure *(inconsistent codebase)*
- **Starting development without user confirmation** *(may build wrong thing)*
- **Not explaining technical decisions** *(unclear reasoning for future developers)*
- **Not checking shadcn/ui documentation first** *(missing opportunity for better, accessible components)*
- **Creating custom components instead of using/extending shadcn components** *(inconsistent design system)*
- **Not following shadcn/ui patterns and conventions** *(breaks design system consistency)*

## 🎨 shadcn/ui Resources for AI Development

### **Primary References (Check These First)**
- **Components**: https://ui.shadcn.com/docs/components
- **Examples**: https://ui.shadcn.com/examples  
- **Dashboard Patterns**: https://ui.shadcn.com/examples/dashboard
- **Forms**: https://ui.shadcn.com/examples/forms
- **Charts**: https://ui.shadcn.com/docs/components/chart
- **Data Tables**: https://ui.shadcn.com/docs/components/data-table

### **shadcn/ui Development Priority Order**
1. **First**: Use existing shadcn/ui components directly
2. **Second**: Compose multiple shadcn components together
3. **Third**: Extend shadcn components with additional props
4. **Fourth**: Follow shadcn patterns for custom components
5. **Last Resort**: Create completely custom components (must justify why shadcn isn't suitable)

### **Always Follow shadcn Patterns**
- Use `cn()` utility for className composition
- Follow shadcn's TypeScript interface patterns
- Use shadcn's responsive design approaches
- Implement shadcn's accessibility standards
- Apply shadcn's design tokens and spacing

## File Organization Guidelines

### shadcn/ui Integration Priority
- **ALWAYS check shadcn/ui documentation first**: https://ui.shadcn.com/docs/components
- Use existing shadcn components before creating custom ones
- When extending shadcn components, follow their patterns and conventions
- Reference shadcn examples for layout patterns: https://ui.shadcn.com/examples

### Module-First Approach
- Start by creating files in `/src/pages/{module}/`
- Only move to global directories if components/types are reused
- Keep related functionality together
- **Use shadcn components as building blocks in all modules**

### API Services
- Use axios for all HTTP requests
- Create service functions with proper TypeScript types
- Handle errors consistently
- Use custom hooks to wrap service calls

### State Management
- Use Zustand for client-side state
- Create stores with proper TypeScript interfaces
- Keep store logic simple and focused

### Component Structure
- **Use shadcn/ui components as foundation** for all UI elements
- Use functional components with hooks
- Implement proper TypeScript interfaces for props following shadcn patterns
- Follow the established naming conventions
- **Ensure responsive design using shadcn/ui responsive patterns**
- Use shadcn's accessibility patterns and ARIA attributes