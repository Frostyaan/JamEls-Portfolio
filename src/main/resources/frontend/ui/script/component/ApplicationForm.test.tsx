import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ApplicationForm } from './ApplicationForm';
import { emptyApplicationForm } from '../utility/validation';

describe('ApplicationForm', () => {
  it('disables submission when no courses are available', () => {
    render(
      <ApplicationForm
        courses={[]}
        errors={{}}
        isSubmitting={false}
        message={null}
        onSubmit={vi.fn()}
        onUpdate={vi.fn()}
        values={emptyApplicationForm()}
      />
    );

    expect(screen.getByRole('button', { name: /send application/i })).toBeDisabled();
  });

  it('sends field updates to the parent', async () => {
    const onUpdate = vi.fn();
    const user = userEvent.setup();

    render(
      <ApplicationForm
        courses={[{ id: 1, name: 'Speaking' }]}
        errors={{}}
        isSubmitting={false}
        message={null}
        onSubmit={vi.fn()}
        onUpdate={onUpdate}
        values={emptyApplicationForm()}
      />
    );

    await user.type(screen.getByLabelText('Name'), 'A');

    expect(onUpdate).toHaveBeenCalledWith('name', 'A');
  });
});
