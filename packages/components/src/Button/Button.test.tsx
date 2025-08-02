import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './Button';

describe('Button', () => {
  it('renders correctly with default props', () => {
    render(<Button>Click me</Button>);
    
    const button = screen.getByRole('button', { name: /click me/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveClass('awesome-ui-button');
    expect(button).not.toBeDisabled();
  });

  it('renders different variants correctly', () => {
    const variants = ['primary', 'secondary', 'outline', 'ghost'] as const;
    
    variants.forEach((variant) => {
      const { unmount } = render(<Button variant={variant}>{variant} button</Button>);
      
      const button = screen.getByRole('button', { name: new RegExp(`${variant} button`, 'i') });
      expect(button).toBeInTheDocument();
      
      unmount();
    });
  });

  it('renders different sizes correctly', () => {
    const sizes = ['sm', 'md', 'lg'] as const;
    
    sizes.forEach((size) => {
      const { unmount } = render(<Button size={size}>{size} button</Button>);
      
      const button = screen.getByRole('button', { name: new RegExp(`${size} button`, 'i') });
      expect(button).toBeInTheDocument();
      
      unmount();
    });
  });

  it('handles disabled state correctly', () => {
    render(<Button disabled>Disabled button</Button>);
    
    const button = screen.getByRole('button', { name: /disabled button/i });
    expect(button).toBeDisabled();
    expect(button).toHaveStyle({ cursor: 'not-allowed' });
  });

  it('handles loading state correctly', () => {
    render(<Button loading>Loading button</Button>);
    
    const button = screen.getByRole('button', { name: /loading button/i });
    expect(button).toBeDisabled();
    expect(button).toHaveStyle({ cursor: 'not-allowed' });
    
    // Check for loading spinner
    const spinner = screen.getByText('⟳');
    expect(spinner).toBeInTheDocument();
    expect(spinner).toHaveAttribute('aria-hidden', 'true');
  });

  it('calls onClick handler when clicked', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();
    
    render(<Button onClick={handleClick}>Clickable button</Button>);
    
    const button = screen.getByRole('button', { name: /clickable button/i });
    await user.click(button);
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('does not call onClick when disabled', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();
    
    render(<Button onClick={handleClick} disabled>Disabled button</Button>);
    
    const button = screen.getByRole('button', { name: /disabled button/i });
    await user.click(button);
    
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('does not call onClick when loading', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();
    
    render(<Button onClick={handleClick} loading>Loading button</Button>);
    
    const button = screen.getByRole('button', { name: /loading button/i });
    await user.click(button);
    
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('handles focus and blur events', () => {
    const handleFocus = vi.fn();
    const handleBlur = vi.fn();
    
    render(
      <Button onFocus={handleFocus} onBlur={handleBlur}>
        Focus test button
      </Button>
    );
    
    const button = screen.getByRole('button', { name: /focus test button/i });
    
    fireEvent.focus(button);
    expect(handleFocus).toHaveBeenCalledTimes(1);
    
    fireEvent.blur(button);
    expect(handleBlur).toHaveBeenCalledTimes(1);
  });

  it('handles mouse enter and leave events', () => {
    const handleMouseEnter = vi.fn();
    const handleMouseLeave = vi.fn();
    
    render(
      <Button onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
        Hover test button
      </Button>
    );
    
    const button = screen.getByRole('button', { name: /hover test button/i });
    
    fireEvent.mouseEnter(button);
    expect(handleMouseEnter).toHaveBeenCalledTimes(1);
    
    fireEvent.mouseLeave(button);
    expect(handleMouseLeave).toHaveBeenCalledTimes(1);
  });

  it('accepts custom className and style props', () => {
    const customStyle = { marginTop: '10px' };
    
    render(
      <Button className="custom-class" style={customStyle}>
        Styled button
      </Button>
    );
    
    const button = screen.getByRole('button', { name: /styled button/i });
    expect(button).toHaveClass('awesome-ui-button', 'custom-class');
    expect(button).toHaveStyle({ marginTop: '10px' });
  });

  it('forwards other props to the button element', () => {
    render(
      <Button data-testid="custom-button" aria-label="Custom label">
        Test button
      </Button>
    );
    
    const button = screen.getByTestId('custom-button');
    expect(button).toHaveAttribute('aria-label', 'Custom label');
  });

  it('has correct accessibility attributes', () => {
    render(<Button>Accessible button</Button>);
    
    const button = screen.getByRole('button', { name: /accessible button/i });
    expect(button).toHaveAttribute('type', 'button');
  });

  it('supports form submission when type is submit', () => {
    render(<Button type="submit">Submit button</Button>);
    
    const button = screen.getByRole('button', { name: /submit button/i });
    expect(button).toHaveAttribute('type', 'submit');
  });
});
