import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SettingsForm from './SettingsForm';
import { TOPIC_ERRORS } from '../utils/settingsValidation';

describe('SettingsForm validation', () => {
  it('shows inline error when topic is empty on submit', async () => {
    const handleSubmit = jest.fn();

    render(<SettingsForm onSubmit={handleSubmit} />);

    await userEvent.click(screen.getByRole('button', { name: /generate ideas/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent(TOPIC_ERRORS.required);
    expect(screen.getByLabelText(/topic/i)).toHaveAttribute('aria-invalid', 'true');
    expect(handleSubmit).not.toHaveBeenCalled();
  });

  it('shows inline error when topic is under 3 characters on submit', async () => {
    const handleSubmit = jest.fn();

    render(<SettingsForm onSubmit={handleSubmit} />);

    await userEvent.type(screen.getByLabelText(/topic/i), 'ab');
    await userEvent.click(screen.getByRole('button', { name: /generate ideas/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent(TOPIC_ERRORS.minLength);
    expect(screen.getByLabelText(/topic/i)).toHaveAttribute('aria-invalid', 'true');
    expect(handleSubmit).not.toHaveBeenCalled();
  });

  it('submits valid settings with linked labels and defaults', async () => {
    const handleSubmit = jest.fn();

    render(<SettingsForm onSubmit={handleSubmit} />);

    await userEvent.type(screen.getByLabelText(/topic/i), 'remote work tips');
    await userEvent.selectOptions(screen.getByLabelText(/tone/i), 'formal');
    await userEvent.selectOptions(screen.getByLabelText(/length/i), 'long');
    await userEvent.click(screen.getByRole('button', { name: /generate ideas/i }));

    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledWith(
        {
          topic: 'remote work tips',
          tone: 'formal',
          length: 'long',
        },
        expect.anything()
      );
    });
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});
