import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StatusMessage } from './StatusMessage';

describe('StatusMessage', () => {
  it('renders loading text', () => {
    render(<StatusMessage state="loading" error={null} loadingText="Loading data..." />);

    expect(screen.getByText('Loading data...')).toBeInTheDocument();
  });

  it('renders an alert for errors', () => {
    render(<StatusMessage state="error" error="Failed" loadingText="Loading data..." />);

    expect(screen.getByRole('alert')).toHaveTextContent('Failed');
  });

  it('renders nothing for successful state', () => {
    const { container } = render(<StatusMessage state="success" error={null} loadingText="Loading data..." />);

    expect(container).toBeEmptyDOMElement();
  });
});
