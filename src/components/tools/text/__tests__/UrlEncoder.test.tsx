import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import UrlEncoder from '../UrlEncoder';
import { ToastProvider } from '../../../Toast';

const renderTool = () =>
  render(
    <ToastProvider>
      <UrlEncoder lang="en" />
    </ToastProvider>
  );

describe('UrlEncoder', () => {
  it('encodes a parameter value as you type', () => {
    renderTool();
    fireEvent.change(screen.getByLabelText('Input'), { target: { value: 'a b&c/ç' } });
    expect((screen.getByLabelText('Result') as HTMLTextAreaElement).value).toBe('a%20b%26c%2F%C3%A7');
  });

  it('keeps the URL structure in full URL mode', () => {
    renderTool();
    fireEvent.change(screen.getByLabelText('Scope'), { target: { value: 'uri' } });
    fireEvent.change(screen.getByLabelText('Input'), { target: { value: 'https://a.com/b?c=d e' } });
    expect((screen.getByLabelText('Result') as HTMLTextAreaElement).value).toBe('https://a.com/b?c=d%20e');
  });

  it('decodes percent-encoded text', () => {
    renderTool();
    fireEvent.click(screen.getByRole('button', { name: 'Decode' }));
    fireEvent.change(screen.getByLabelText('Input'), { target: { value: 'caf%C3%A9%20com%20leite' } });
    expect((screen.getByLabelText('Result') as HTMLTextAreaElement).value).toBe('café com leite');
  });

  it('shows an error for an invalid escape sequence', () => {
    renderTool();
    fireEvent.click(screen.getByRole('button', { name: 'Decode' }));
    fireEvent.change(screen.getByLabelText('Input'), { target: { value: '%E0%A4%A' } });
    expect(screen.getByText('Invalid escape sequence - check the text.')).toBeInTheDocument();
  });
});
