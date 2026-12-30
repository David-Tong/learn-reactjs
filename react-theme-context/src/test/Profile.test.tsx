import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ProfileConext } from '../profileContext';
import Profile from '../Profile';

describe('Profile Component', () => {
  it('should render the profile heading', () => {
    const mockProfile = { name: 'John Doe', email: 'john@example.com' };
    render(
      <ProfileConext.Provider value={mockProfile}>
        <Profile />
      </ProfileConext.Provider>
    );
    
    expect(screen.getByRole('heading', { name: /User Profile/i })).toBeInTheDocument();
  });

  it('should display the profile name from context', () => {
    const mockProfile = { name: 'Jane Smith', email: 'jane@example.com' };
    render(
      <ProfileConext.Provider value={mockProfile}>
        <Profile />
      </ProfileConext.Provider>
    );
    
    expect(screen.getByText(/Name : Jane Smith/)).toBeInTheDocument();
  });

  it('should display the profile email from context', () => {
    const mockProfile = { name: 'John Doe', email: 'john@example.com' };
    render(
      <ProfileConext.Provider value={mockProfile}>
        <Profile />
      </ProfileConext.Provider>
    );
    
    expect(screen.getByText(/Email : john@example.com/)).toBeInTheDocument();
  });

  it('should display both name and email correctly', () => {
    const mockProfile = { name: 'Test User', email: 'test@example.com' };
    render(
      <ProfileConext.Provider value={mockProfile}>
        <Profile />
      </ProfileConext.Provider>
    );
    
    const headings = screen.getAllByRole('paragraph');
    expect(headings).toHaveLength(2);
    expect(screen.getByText(/Name : Test User/)).toBeInTheDocument();
    expect(screen.getByText(/Email : test@example.com/)).toBeInTheDocument();
  });

  it('should render with empty profile values', () => {
    const emptyProfile = { name: '', email: '' };
    render(
      <ProfileConext.Provider value={emptyProfile}>
        <Profile />
      </ProfileConext.Provider>
    );
    
    expect(screen.getByText(/Name :/)).toBeInTheDocument();
    expect(screen.getByText(/Email :/)).toBeInTheDocument();
  });
});
