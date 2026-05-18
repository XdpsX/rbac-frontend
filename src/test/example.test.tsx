import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';

describe('Testing Environment', () => {
  it('should render a simple component', () => {
    render(<h1>Hello RBAC</h1>);
    expect(screen.getByText('Hello RBAC')).toBeInTheDocument();
  });

  it('should work with matchers', () => {
    expect(1 + 1).toBe(2);
  });
});
