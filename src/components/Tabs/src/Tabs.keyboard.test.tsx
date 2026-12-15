import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './Tabs';

describe('Tabs keyboard navigation past a disabled tab', () => {
  it.each(['manual', 'automatic'] as const)(
    'keeps focus moving without activating the disabled tab in %s mode',
    async activationMode => {
      const onValueChange = vi.fn();
      render(
        <Tabs activationMode={activationMode} defaultValue="first" onValueChange={onValueChange}>
          <TabsList aria-label="Example">
            <TabsTrigger value="first">First</TabsTrigger>
            <TabsTrigger isDisabled value="unavailable">
              Unavailable
            </TabsTrigger>
            <TabsTrigger value="last">Last</TabsTrigger>
          </TabsList>
          <TabsContent value="first">First panel</TabsContent>
          <TabsContent value="unavailable">Unavailable panel</TabsContent>
          <TabsContent value="last">Last panel</TabsContent>
        </Tabs>,
      );
      const first = screen.getByRole('tab', { name: 'First' });
      const unavailable = screen.getByRole('tab', { name: 'Unavailable' });
      const last = screen.getByRole('tab', { name: 'Last' });

      act(() => first.focus());
      fireEvent.keyDown(first, { key: 'ArrowRight' });
      await waitFor(() => expect(unavailable).toHaveFocus());
      expect(unavailable).toHaveAttribute('aria-disabled', 'true');
      expect(unavailable).toHaveAttribute('aria-selected', 'false');
      fireEvent.keyDown(unavailable, { key: ' ' });
      fireEvent.keyDown(unavailable, { key: 'Enter' });
      expect(first).toHaveAttribute('aria-selected', 'true');
      expect(onValueChange).not.toHaveBeenCalled();

      fireEvent.keyDown(unavailable, { key: 'ArrowRight' });
      await waitFor(() => expect(last).toHaveFocus());
      if (activationMode === 'manual') {
        expect(first).toHaveAttribute('aria-selected', 'true');
        fireEvent.keyDown(last, { key: 'Enter' });
      }
      expect(last).toHaveAttribute('aria-selected', 'true');
      expect(onValueChange.mock.calls).toEqual([['last']]);
    },
  );
});
