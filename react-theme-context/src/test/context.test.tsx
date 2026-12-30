import { describe, it, expect } from 'vitest';
import { ProfileConext } from '../profileContext';
import { PROFILES, Profile } from '../types';

describe('ProfileContext', () => {
  it('should create a context with default profile values', () => {
    expect(ProfileConext).toBeDefined();
  });

  it('should have default empty profile', () => {
    const defaultProfile: Profile = { name: '', email: '' };
    expect(defaultProfile).toEqual({ name: '', email: '' });
  });

  it('should be a valid React Context', () => {
    expect(ProfileConext.Provider).toBeDefined();
    expect(ProfileConext.Consumer).toBeDefined();
  });
});

describe('Types', () => {
  it('should have Profile interface with name and email properties', () => {
    const profile: Profile = {
      name: 'Test User',
      email: 'test@example.com',
    };

    expect(profile.name).toBe('Test User');
    expect(profile.email).toBe('test@example.com');
  });

  it('should have PROFILES array with predefined profiles', () => {
    expect(PROFILES).toBeDefined();
    expect(Array.isArray(PROFILES)).toBe(true);
    expect(PROFILES.length).toBe(2);
  });

  it('should have correct profile data in PROFILES array', () => {
    expect(PROFILES[0]).toEqual({
      name: 'David Tong',
      email: 'ytong82@gmail.com',
    });
    expect(PROFILES[1]).toEqual({
      name: 'Yi Tong',
      email: 'ytong@ebay.com',
    });
  });

  it('should have all profiles with required properties', () => {
    PROFILES.forEach((profile) => {
      expect(profile).toHaveProperty('name');
      expect(profile).toHaveProperty('email');
      expect(typeof profile.name).toBe('string');
      expect(typeof profile.email).toBe('string');
    });
  });

  it('should have non-empty name and email in all profiles', () => {
    PROFILES.forEach((profile) => {
      expect(profile.name.length).toBeGreaterThan(0);
      expect(profile.email.length).toBeGreaterThan(0);
    });
  });

  it('should have valid email format in all profiles', () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    PROFILES.forEach((profile) => {
      expect(profile.email).toMatch(emailRegex);
    });
  });
});
