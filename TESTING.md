# Testing Guide

This project uses a comprehensive testing strategy with **Vitest**, **Testing Library**, and **Chromatic** for visual testing.

## Testing Stack

### Unit & Integration Testing
- **Vitest** - Fast unit test runner with native TypeScript support
- **@testing-library/react** - Simple and complete testing utilities for React components
- **@testing-library/user-event** - Fire events the same way the user does
- **@testing-library/jest-dom** - Custom jest matchers for better assertions

### Visual Testing
- **Chromatic** - Visual testing platform for Storybook stories
- **Storybook** - Component development and documentation

## Available Scripts

### Root Level Commands
```bash
# Run all tests across the monorepo
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run tests with coverage report
pnpm test:coverage

# Run visual tests with Chromatic
pnpm chromatic
```

### Package Level Commands
```bash
# Run tests for a specific package
pnpm --filter @awesome-ui/components test

# Run tests in watch mode for a package
pnpm --filter @awesome-ui/components test:watch

# Run tests with coverage for a package
pnpm --filter @awesome-ui/components test:coverage
```

## Testing Philosophy

### Unit Tests
- **Behavior over Implementation**: Test what the component does, not how it does it
- **User-Centric**: Test from the user's perspective using accessible queries
- **Comprehensive Coverage**: Aim for high test coverage while focusing on meaningful tests

### Visual Tests
- **Component Isolation**: Each component story can be visually tested in isolation
- **Cross-Browser**: Chromatic automatically tests across different browsers
- **Regression Detection**: Catches visual regressions before they reach production

## Example Test Structure

```typescript
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './Button';

describe('Button', () => {
  it('renders correctly with default props', () => {
    render(<Button>Click me</Button>);
    
    const button = screen.getByRole('button', { name: /click me/i });
    expect(button).toBeInTheDocument();
    expect(button).not.toBeDisabled();
  });

  it('calls onClick handler when clicked', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();
    
    render(<Button onClick={handleClick}>Clickable button</Button>);
    
    const button = screen.getByRole('button', { name: /clickable button/i });
    await user.click(button);
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

## Coverage Reports

Test coverage reports are generated in the `coverage/` directory and include:
- **Line Coverage**: Percentage of code lines executed
- **Branch Coverage**: Percentage of code branches taken
- **Function Coverage**: Percentage of functions called
- **Statement Coverage**: Percentage of statements executed

### Current Coverage
- **Button Component**: 98.36% line coverage, 92.59% branch coverage

## Visual Testing with Chromatic

### Setup
1. Create a Chromatic account at [chromatic.com](https://chromatic.com)
2. Get your project token
3. Update `chromatic.config.json` with your project token

### Running Visual Tests
```bash
# Run visual tests
pnpm chromatic

# Run visual tests and exit with code 0 on changes (CI mode)
pnpm chromatic --exit-zero-on-changes
```

### Benefits
- **Automated Screenshots**: Every story is automatically screenshotted
- **Visual Diff**: Changes are highlighted with visual diffs
- **Review Process**: Team can approve/reject changes through UI
- **CI Integration**: Integrates with GitHub, GitLab, and other CI systems

## Best Practices

### Writing Tests
1. **Use descriptive test names** that explain the expected behavior
2. **Test user interactions** rather than implementation details
3. **Use appropriate queries** (getByRole, getByLabelText, etc.)
4. **Mock external dependencies** but not the component itself
5. **Test error states and edge cases**

### Maintaining Tests
1. **Keep tests close to components** (same directory)
2. **Update tests when behavior changes**
3. **Remove tests for removed features**
4. **Refactor tests when they become hard to maintain**

### Performance
1. **Use cleanup functions** to prevent memory leaks
2. **Mock heavy dependencies** in unit tests
3. **Use beforeEach/afterEach** for common setup/teardown
4. **Prefer integration tests** over isolated unit tests when appropriate

## Troubleshooting

### Common Issues

#### Tests are slow
- Check for unnecessary `waitFor` calls
- Mock external API calls
- Use `screen.debug()` to see what's being rendered

#### Tests are flaky
- Avoid `waitFor` with arbitrary timeouts
- Use proper user events instead of fireEvent
- Ensure proper cleanup between tests

#### Coverage is low
- Add tests for uncovered branches
- Test error conditions
- Test different prop combinations

## CI/CD Integration

The project is configured to run tests in CI with:
- **Unit tests** run on every commit
- **Visual tests** run on pull requests
- **Coverage reports** generated and tracked
- **Build verification** ensures tests pass before deployment
