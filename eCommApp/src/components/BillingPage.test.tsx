import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import BillingPage from './BillingPage';
import { BillingContext } from '../context/BillingContext';
import { BillingInfo } from '../types';

// Mock components
vi.mock('./Header', () => ({
    default: () => <div data-testid="header">Header</div>
}));

vi.mock('./Footer', () => ({
    default: () => <div data-testid="footer">Footer</div>
}));

const mockSaveBillingInfo = vi.fn();

const mockBillingContext = {
    billingInfo: null,
    saveBillingInfo: mockSaveBillingInfo
};

const renderWithBillingContext = (context = mockBillingContext) => {
    return render(
        <BillingContext.Provider value={context}>
            <BillingPage />
        </BillingContext.Provider>
    );
};

describe('BillingPage', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('renders billing form with all required fields', () => {
        renderWithBillingContext();
        
        expect(screen.getByText('Billing Information')).toBeInTheDocument();
        expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Street Address/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/City/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/State\/Province/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/ZIP\/Postal Code/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Country/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Payment Method/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Card Number/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Expiration Date/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/CVV\/Security Code/i)).toBeInTheDocument();
    });

    it('validates required fields on form submission', async () => {
        renderWithBillingContext();
        
        const saveButton = screen.getByText('Save Billing Information');
        fireEvent.click(saveButton);

        await waitFor(() => {
            expect(screen.getByText('Full name is required')).toBeInTheDocument();
            expect(screen.getByText('Street address is required')).toBeInTheDocument();
            expect(screen.getByText('City is required')).toBeInTheDocument();
        });

        expect(mockSaveBillingInfo).not.toHaveBeenCalled();
    });

    it('saves valid billing information', async () => {
        renderWithBillingContext();
        
        fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'John Doe' } });
        fireEvent.change(screen.getByLabelText(/Street Address/i), { target: { value: '123 Main St' } });
        fireEvent.change(screen.getByLabelText(/City/i), { target: { value: 'New York' } });
        fireEvent.change(screen.getByLabelText(/State\/Province/i), { target: { value: 'NY' } });
        fireEvent.change(screen.getByLabelText(/ZIP\/Postal Code/i), { target: { value: '10001' } });
        fireEvent.change(screen.getByLabelText(/Country/i), { target: { value: 'USA' } });
        fireEvent.change(screen.getByLabelText(/Card Number/i), { target: { value: '1234567812345678' } });
        fireEvent.change(screen.getByLabelText(/Expiration Date/i), { target: { value: '12/25' } });
        fireEvent.change(screen.getByLabelText(/CVV\/Security Code/i), { target: { value: '123' } });

        const saveButton = screen.getByText('Save Billing Information');
        fireEvent.click(saveButton);

        await waitFor(() => {
            expect(mockSaveBillingInfo).toHaveBeenCalledWith({
                fullName: 'John Doe',
                street: '123 Main St',
                city: 'New York',
                state: 'NY',
                zipCode: '10001',
                country: 'USA',
                paymentMethod: 'credit-card',
                cardNumber: '1234567812345678',
                expirationDate: '12/25',
                cvv: '123'
            });
        });

        expect(screen.getByText('✓ Billing information saved successfully!')).toBeInTheDocument();
    });

    it('displays existing billing information when available', () => {
        const existingBillingInfo: BillingInfo = {
            fullName: 'Jane Smith',
            street: '456 Oak Ave',
            city: 'Los Angeles',
            state: 'CA',
            zipCode: '90001',
            country: 'USA',
            paymentMethod: 'debit-card',
            cardNumber: '9876543210987654',
            expirationDate: '06/26',
            cvv: '456'
        };

        const contextWithBillingInfo = {
            billingInfo: existingBillingInfo,
            saveBillingInfo: mockSaveBillingInfo
        };

        renderWithBillingContext(contextWithBillingInfo);

        expect(screen.getByDisplayValue('Jane Smith')).toBeInTheDocument();
        expect(screen.getByDisplayValue('456 Oak Ave')).toBeInTheDocument();
        expect(screen.getByDisplayValue('Los Angeles')).toBeInTheDocument();
    });

    it('masks card number when not editing', () => {
        const existingBillingInfo: BillingInfo = {
            fullName: 'Jane Smith',
            street: '456 Oak Ave',
            city: 'Los Angeles',
            state: 'CA',
            zipCode: '90001',
            country: 'USA',
            paymentMethod: 'credit-card',
            cardNumber: '1234567812345678',
            expirationDate: '06/26',
            cvv: '456'
        };

        const contextWithBillingInfo = {
            billingInfo: existingBillingInfo,
            saveBillingInfo: mockSaveBillingInfo
        };

        renderWithBillingContext(contextWithBillingInfo);

        const cardNumberInput = screen.getByLabelText(/Card Number/i) as HTMLInputElement;
        expect(cardNumberInput.value).toBe('**** **** **** 5678');
    });

    it('allows editing when edit button is clicked', async () => {
        const existingBillingInfo: BillingInfo = {
            fullName: 'Jane Smith',
            street: '456 Oak Ave',
            city: 'Los Angeles',
            state: 'CA',
            zipCode: '90001',
            country: 'USA',
            paymentMethod: 'credit-card',
            cardNumber: '1234567812345678',
            expirationDate: '06/26',
            cvv: '456'
        };

        const contextWithBillingInfo = {
            billingInfo: existingBillingInfo,
            saveBillingInfo: mockSaveBillingInfo
        };

        renderWithBillingContext(contextWithBillingInfo);

        const editButton = screen.getByText('Edit Billing Information');
        fireEvent.click(editButton);

        await waitFor(() => {
            expect(screen.getByText('Save Billing Information')).toBeInTheDocument();
        });

        const fullNameInput = screen.getByLabelText(/Full Name/i) as HTMLInputElement;
        expect(fullNameInput.disabled).toBe(false);
    });
});
