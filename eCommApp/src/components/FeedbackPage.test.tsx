import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import FeedbackPage from './FeedbackPage';

// Mock components
vi.mock('./Header', () => ({
    default: () => <div data-testid="header">Header</div>
}));

vi.mock('./Footer', () => ({
    default: () => <div data-testid="footer">Footer</div>
}));

const renderFeedbackPage = () => {
    return render(
        <BrowserRouter>
            <FeedbackPage />
        </BrowserRouter>
    );
};

describe('FeedbackPage', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('renders feedback form with all required fields', () => {
        renderFeedbackPage();
        
        expect(screen.getByText('Feedback & Comments')).toBeInTheDocument();
        expect(screen.getByLabelText(/Name/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Rating/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Comment/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Submit Feedback/i })).toBeInTheDocument();
    });

    it('submits feedback and displays success message', async () => {
        renderFeedbackPage();
        
        const nameInput = screen.getByLabelText(/Name/i);
        const emailInput = screen.getByLabelText(/Email/i);
        const commentInput = screen.getByLabelText(/Comment/i);
        const submitButton = screen.getByRole('button', { name: /Submit Feedback/i });

        fireEvent.change(nameInput, { target: { value: 'John Doe' } });
        fireEvent.change(emailInput, { target: { value: 'john@example.com' } });
        fireEvent.change(commentInput, { target: { value: 'Great service!' } });

        fireEvent.click(submitButton);

        await waitFor(() => {
            expect(screen.getByText(/Thank you for your feedback/i)).toBeInTheDocument();
        });
    });

    it('displays submitted feedback in recent feedback list', async () => {
        renderFeedbackPage();
        
        const nameInput = screen.getByLabelText(/Name/i);
        const emailInput = screen.getByLabelText(/Email/i);
        const commentInput = screen.getByLabelText(/Comment/i);
        const submitButton = screen.getByRole('button', { name: /Submit Feedback/i });

        fireEvent.change(nameInput, { target: { value: 'Jane Smith' } });
        fireEvent.change(emailInput, { target: { value: 'jane@example.com' } });
        fireEvent.change(commentInput, { target: { value: 'Excellent products!' } });

        fireEvent.click(submitButton);

        await waitFor(() => {
            expect(screen.getByText('Jane Smith')).toBeInTheDocument();
            expect(screen.getByText('Excellent products!')).toBeInTheDocument();
        });
    });

    it('clears form after submission', async () => {
        renderFeedbackPage();
        
        const nameInput = screen.getByLabelText(/Name/i) as HTMLInputElement;
        const emailInput = screen.getByLabelText(/Email/i) as HTMLInputElement;
        const commentInput = screen.getByLabelText(/Comment/i) as HTMLTextAreaElement;
        const submitButton = screen.getByRole('button', { name: /Submit Feedback/i });

        fireEvent.change(nameInput, { target: { value: 'Test User' } });
        fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
        fireEvent.change(commentInput, { target: { value: 'Test comment' } });

        fireEvent.click(submitButton);

        await waitFor(() => {
            expect(nameInput.value).toBe('');
            expect(emailInput.value).toBe('');
            expect(commentInput.value).toBe('');
        });
    });
});
