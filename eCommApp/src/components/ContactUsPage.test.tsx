import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import ContactUsPage from './ContactUsPage';

// Mock components
vi.mock('./Header', () => ({
    default: () => <div data-testid="header">Header</div>
}));

vi.mock('./Footer', () => ({
    default: () => <div data-testid="footer">Footer</div>
}));

describe('ContactUsPage', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('renders the contact form with all fields', () => {
        render(<ContactUsPage />);
        
        expect(screen.getByText('Contact Us')).toBeInTheDocument();
        expect(screen.getByLabelText('Name:')).toBeInTheDocument();
        expect(screen.getByLabelText('Email:')).toBeInTheDocument();
        expect(screen.getByLabelText('Request:')).toBeInTheDocument();
        expect(screen.getByText('Submit')).toBeInTheDocument();
    });

    it('allows user to fill in the form', () => {
        render(<ContactUsPage />);
        
        const nameInput = screen.getByLabelText('Name:') as HTMLInputElement;
        const emailInput = screen.getByLabelText('Email:') as HTMLInputElement;
        const requestInput = screen.getByLabelText('Request:') as HTMLTextAreaElement;

        fireEvent.change(nameInput, { target: { value: 'John Doe' } });
        fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
        fireEvent.change(requestInput, { target: { value: 'I need help with my order' } });

        expect(nameInput.value).toBe('John Doe');
        expect(emailInput.value).toBe('john@example.com');
        expect(requestInput.value).toBe('I need help with my order');
    });

    it('shows thank you modal when form is submitted', async () => {
        render(<ContactUsPage />);
        
        const nameInput = screen.getByLabelText('Name:');
        const emailInput = screen.getByLabelText('Email:');
        const requestInput = screen.getByLabelText('Request:');
        const submitButton = screen.getByText('Submit');

        fireEvent.change(nameInput, { target: { value: 'John Doe' } });
        fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
        fireEvent.change(requestInput, { target: { value: 'I need help' } });
        fireEvent.click(submitButton);

        await waitFor(() => {
            expect(screen.getByText('Thank you for your message.')).toBeInTheDocument();
            expect(screen.getByText('Continue')).toBeInTheDocument();
        });
    });

    it('clears form fields when Continue button is clicked', async () => {
        render(<ContactUsPage />);
        
        const nameInput = screen.getByLabelText('Name:') as HTMLInputElement;
        const emailInput = screen.getByLabelText('Email:') as HTMLInputElement;
        const requestInput = screen.getByLabelText('Request:') as HTMLTextAreaElement;
        const submitButton = screen.getByText('Submit');

        fireEvent.change(nameInput, { target: { value: 'John Doe' } });
        fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
        fireEvent.change(requestInput, { target: { value: 'I need help' } });
        fireEvent.click(submitButton);

        await waitFor(() => {
            expect(screen.getByText('Thank you for your message.')).toBeInTheDocument();
        });

        const continueButton = screen.getByText('Continue');
        fireEvent.click(continueButton);

        await waitFor(() => {
            expect(screen.queryByText('Thank you for your message.')).not.toBeInTheDocument();
        });

        expect(nameInput.value).toBe('');
        expect(emailInput.value).toBe('');
        expect(requestInput.value).toBe('');
    });
});
