import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Radio } from './Radio';

describe('Radio (default style)', () => {
  describe('Label activation', () => {
    it('selects when the label is clicked, without an id', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(
        <RadioGroupPrimitive.Root onValueChange={onValueChange}>
          <Radio label="Email" value="email" />
          <Radio label="Phone" value="phone" />
        </RadioGroupPrimitive.Root>,
      );
      await user.click(screen.getByText('Phone'));
      expect(onValueChange).toHaveBeenCalledWith('phone');
      expect(screen.getByRole('radio', { name: 'Phone' })).toHaveAttribute('aria-checked', 'true');
    });

    it('gives each radio its own id', () => {
      render(
        <RadioGroupPrimitive.Root>
          <Radio label="Email" value="email" />
          <Radio label="Phone" value="phone" />
        </RadioGroupPrimitive.Root>,
      );
      const [email, phone] = screen.getAllByRole('radio');
      expect(email.id).not.toBe('');
      expect(email.id).not.toBe(phone.id);
      expect(screen.getByText('Phone')).toHaveAttribute('for', phone.id);
    });

    it('keeps an id that is passed', () => {
      render(
        <RadioGroupPrimitive.Root>
          <Radio id="contact-email" label="Email" value="email" />
        </RadioGroupPrimitive.Root>,
      );
      expect(screen.getByRole('radio', { name: 'Email' })).toHaveAttribute('id', 'contact-email');
      expect(screen.getByText('Email')).toHaveAttribute('for', 'contact-email');
    });
  });
});
