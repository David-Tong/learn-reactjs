import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

describe('App Component', () => {
  it('should render the Select Profile heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /Select Profile/i })).toBeInTheDocument();
  });

  it('should render the select profile label and dropdown', () => {
    render(<App />);
    expect(screen.getByText(/Select Profile :/)).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  it('should display all available profiles in the dropdown', () => {
    render(<App />);
    const select = screen.getByRole('combobox') as HTMLSelectElement;
    
    expect(select.options).toHaveLength(3); // empty option + 2 profiles
    expect(select.options[0].text).toBe('');
    expect(select.options[1].text).toBe('David Tong');
    expect(select.options[2].text).toBe('Yi Tong');
  });

  it('should not render Profile component when no profile is selected', () => {
    render(<App />);
    expect(screen.queryByRole('heading', { name: /User Profile/i })).not.toBeInTheDocument();
  });

  it('should render Profile component when a profile is selected', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    const select = screen.getByRole('combobox');
    await user.selectOptions(select, 'David Tong');
    
    expect(screen.getByRole('heading', { name: /User Profile/i })).toBeInTheDocument();
    expect(screen.getByText(/Name : David Tong/)).toBeInTheDocument();
    expect(screen.getByText(/Email : ytong82@gmail.com/)).toBeInTheDocument();
  });

  it('should update profile when a different profile is selected', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    const select = screen.getByRole('combobox');
    
    // Select first profile
    await user.selectOptions(select, 'David Tong');
    expect(screen.getByText(/Email : ytong82@gmail.com/)).toBeInTheDocument();
    
    // Switch to second profile
    await user.selectOptions(select, 'Yi Tong');
    expect(screen.getByText(/Email : ytong@ebay.com/)).toBeInTheDocument();
    expect(screen.getByText(/Name : Yi Tong/)).toBeInTheDocument();
  });

  it('should hide Profile component when selection is cleared', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    const select = screen.getByRole('combobox');
    
    // Select a profile
    await user.selectOptions(select, 'David Tong');
    expect(screen.getByRole('heading', { name: /User Profile/i })).toBeInTheDocument();
    
    // Clear selection
    await user.selectOptions(select, '');
    expect(screen.queryByRole('heading', { name: /User Profile/i })).not.toBeInTheDocument();
  });

  it('should maintain dropdown value after selection', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    const select = screen.getByRole('combobox') as HTMLSelectElement;
    await user.selectOptions(select, 'David Tong');
    
    expect(select.value).toBe('David Tong');
  });

  it('should display correct profile information for each selection', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    const select = screen.getByRole('combobox');
    
    // Test David Tong profile
    await user.selectOptions(select, 'David Tong');
    expect(screen.getByText(/Name : David Tong/)).toBeInTheDocument();
    expect(screen.getByText(/Email : ytong82@gmail.com/)).toBeInTheDocument();
    
    // Test Yi Tong profile
    await user.selectOptions(select, 'Yi Tong');
    expect(screen.getByText(/Name : Yi Tong/)).toBeInTheDocument();
    expect(screen.getByText(/Email : ytong@ebay.com/)).toBeInTheDocument();
  });
});
