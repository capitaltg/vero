import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Navbar, NavbarBrand, NavbarItem, NavbarNav } from '../index';

/*
 * Some apps' test setups replace React's effects with ones that run during render, such as
 * jest-react-hooks-shallow's `enableHooks(jest)`, written for Enzyme's shallow renderer. Like
 * that library, this mock runs an effect during render the first time it's seen and again
 * when its dependencies change, or on every render when it has no dependency list. An effect
 * with no dependency list that sets state then loops: "Too many re-renders".
 */
vi.mock('react', async importOriginal => {
  const react = await importOriginal<typeof import('react')>();
  const runDuringRender = () => {
    const previousDeps = new Map<string, readonly unknown[] | undefined>();
    return (effect: () => void | (() => void), deps?: readonly unknown[]) => {
      const key = effect.toString();
      const previous = previousDeps.get(key);
      const changed =
        !previousDeps.has(key) ||
        previous === undefined ||
        previous.some((dep, index) => dep !== deps?.[index]);
      if (!changed) return;
      previousDeps.set(key, deps);
      effect();
    };
  };
  const useEffect = runDuringRender();
  const useLayoutEffect = runDuringRender();
  return {
    ...react,
    default: { ...react, useEffect, useLayoutEffect },
    useEffect,
    useLayoutEffect,
  };
});

describe('Navbar with effects that run during render', () => {
  it('renders a nav without looping', () => {
    render(
      <Navbar>
        <NavbarBrand href="/">Vero</NavbarBrand>
        <NavbarNav>
          <NavbarItem active href="/">
            Dashboard
          </NavbarItem>
          <NavbarItem href="/reports">Reports</NavbarItem>
        </NavbarNav>
      </Navbar>,
    );
    expect(screen.getByRole('link', { name: 'Dashboard' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Reports' })).toBeInTheDocument();
  });

  it('renders an empty nav without looping', () => {
    render(
      <Navbar>
        <NavbarNav />
      </Navbar>,
    );
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
  });
});
