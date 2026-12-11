import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CourseList } from './CourseList';

describe('CourseList', () => {
  it('renders course cards and refreshes courses', async () => {
    const onReload = vi.fn().mockResolvedValue(undefined);
    const user = userEvent.setup();

    render(
      <CourseList
        courses={[{ id: 1, name: 'Speaking Club' }]}
        error={null}
        onReload={onReload}
        state="success"
      />
    );

    expect(screen.getByText('#1 Speaking Club')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /refresh courses/i }));
    expect(onReload).toHaveBeenCalledOnce();
  });
});
