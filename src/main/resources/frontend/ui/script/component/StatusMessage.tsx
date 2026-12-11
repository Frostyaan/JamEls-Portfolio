import type { LoadState } from '../types';

interface StatusMessageProps {
  state: LoadState;
  error: string | null;
  loadingText: string;
}

export const StatusMessage = ({ state, error, loadingText }: StatusMessageProps) => {
  if (state === 'loading') {
    return <p className="status-message">{loadingText}</p>;
  }

  if (state === 'error' && error) {
    return (
      <p className="status-message status-message--error" role="alert">
        {error}
      </p>
    );
  }

  return null;
};
