import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ApplicationsPanel } from './ApplicationsPanel';

describe('ApplicationsPanel', () => {
  it('renders an empty state', () => {
    render(<ApplicationsPanel applications={[]} />);

    expect(screen.getByText('No applications have been submitted yet.')).toBeInTheDocument();
  });

  it('renders application rows', () => {
    render(
      <ApplicationsPanel
        applications={[
          {
            id: 1,
            name: 'Anna',
            surname: 'Taylor',
            phone: '+36 20 123',
            course: { id: 1, name: 'Speaking' }
          }
        ]}
      />
    );

    expect(screen.getByText('Anna Taylor')).toBeInTheDocument();
    expect(screen.getByText('Speaking')).toBeInTheDocument();
  });
});
