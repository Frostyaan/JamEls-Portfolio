import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';

describe('public website', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.stubGlobal('fetch', vi.fn(async (url: string) => url === '/api/reviews'
      ? { ok: true, json: async () => [{ id: 1, authorName: 'Demo', message: 'A helpful course', authorRole: 'private-contact' }] }
      : { ok: true }));
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    window.history.replaceState({}, '', '/');
  });

  it('shows public reviews without their contact details', async () => {
    render(<App />);
    expect(await screen.findByText('A helpful course', { exact: false })).toBeInTheDocument();
    expect(screen.queryByText('private-contact')).not.toBeInTheDocument();
    expect(vi.mocked(fetch)).not.toHaveBeenCalledWith('/api/admin/reviews', expect.anything());
  });

  it('submits the current application form', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getAllByPlaceholderText('Ваше ім’я')[0], 'Demo');
    await user.type(screen.getByPlaceholderText(/Телефон, наприклад/), '+12025550100');
    await user.selectOptions(screen.getByRole('combobox'), 'Дошкільнята');
    await user.click(screen.getAllByRole('button', { name: 'Залишити заявку' }).find(button => button.getAttribute('type') === 'submit')!);
    await waitFor(() => expect(fetch).toHaveBeenCalledWith('/api/website-applications', expect.objectContaining({ method: 'POST' })));
    expect(await screen.findByText('Заявку надіслано!')).toBeInTheDocument();
  });

  it('checks admin credentials without downloading application data', async () => {
    window.history.replaceState({}, '', '/admin');
    vi.stubGlobal('fetch', vi.fn(async () => ({
      ok: true,
      json: async () => []
    })));
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByPlaceholderText('Логін'), 'demo');
    await user.type(screen.getByPlaceholderText('Пароль'), 'demo-password');
    await user.click(screen.getByRole('button', { name: 'Увійти' }));
    expect(await screen.findByText('Зміни зберігаються автоматично у цьому браузері.')).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledWith('/api/admin/session', expect.anything());
    expect(fetch).not.toHaveBeenCalledWith('/api/applications', expect.anything());
  });
});
