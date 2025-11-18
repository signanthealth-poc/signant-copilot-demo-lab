import { useState, useContext, useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import { BillingContext } from '../context/BillingContext';
import { BillingInfo } from '../types';

const BillingPage = () => {
    const billingContext = useContext(BillingContext);
    
    if (!billingContext) {
        throw new Error('BillingContext must be used within a BillingProvider');
    }

    const { billingInfo, saveBillingInfo } = billingContext;

    const [formData, setFormData] = useState<BillingInfo>({
        fullName: '',
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: '',
        paymentMethod: 'credit-card',
        cardNumber: '',
        expirationDate: '',
        cvv: ''
    });

    const [errors, setErrors] = useState<Partial<BillingInfo>>({});
    const [showConfirmation, setShowConfirmation] = useState(false);
    const [isEditing, setIsEditing] = useState(true);

    useEffect(() => {
        if (billingInfo) {
            setFormData(billingInfo);
            setIsEditing(false);
        }
    }, [billingInfo]);

    const validateForm = (): boolean => {
        const newErrors: Partial<BillingInfo> = {};

        if (!formData.fullName.trim()) {
            newErrors.fullName = 'Full name is required';
        }
        if (!formData.street.trim()) {
            newErrors.street = 'Street address is required';
        }
        if (!formData.city.trim()) {
            newErrors.city = 'City is required';
        }
        if (!formData.state.trim()) {
            newErrors.state = 'State/Province is required';
        }
        if (!formData.zipCode.trim()) {
            newErrors.zipCode = 'ZIP/Postal code is required';
        }
        if (!formData.country.trim()) {
            newErrors.country = 'Country is required';
        }
        if (!formData.cardNumber.trim()) {
            newErrors.cardNumber = 'Card number is required';
        } else if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ''))) {
            newErrors.cardNumber = 'Card number must be 16 digits';
        }
        if (!formData.expirationDate.trim()) {
            newErrors.expirationDate = 'Expiration date is required';
        } else if (!/^\d{2}\/\d{2}$/.test(formData.expirationDate)) {
            newErrors.expirationDate = 'Format must be MM/YY';
        }
        if (!formData.cvv.trim()) {
            newErrors.cvv = 'CVV is required';
        } else if (!/^\d{3,4}$/.test(formData.cvv)) {
            newErrors.cvv = 'CVV must be 3-4 digits';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error for this field when user starts typing
        if (errors[name as keyof BillingInfo]) {
            setErrors(prev => ({ ...prev, [name]: undefined }));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (validateForm()) {
            saveBillingInfo(formData);
            setShowConfirmation(true);
            setIsEditing(false);
            setTimeout(() => setShowConfirmation(false), 3000);
        }
    };

    const handleEdit = () => {
        setIsEditing(true);
        setShowConfirmation(false);
    };

    const maskCardNumber = (cardNumber: string): string => {
        if (cardNumber.length < 4) return cardNumber;
        return '**** **** **** ' + cardNumber.slice(-4);
    };

    return (
        <div className="app">
            <Header />
            <main className="main-content">
                <div className="billing-container">
                    <h2>Billing Information</h2>
                    
                    {showConfirmation && (
                        <div className="confirmation-message">
                            ✓ Billing information saved successfully!
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="billing-form">
                        <div className="form-section">
                            <h3>Personal Information</h3>
                            
                            <div className="form-group">
                                <label htmlFor="fullName">Full Name *</label>
                                <input
                                    type="text"
                                    id="fullName"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleInputChange}
                                    disabled={!isEditing}
                                    className={errors.fullName ? 'error' : ''}
                                />
                                {errors.fullName && <span className="error-message">{errors.fullName}</span>}
                            </div>
                        </div>

                        <div className="form-section">
                            <h3>Billing Address</h3>
                            
                            <div className="form-group">
                                <label htmlFor="street">Street Address *</label>
                                <input
                                    type="text"
                                    id="street"
                                    name="street"
                                    value={formData.street}
                                    onChange={handleInputChange}
                                    disabled={!isEditing}
                                    className={errors.street ? 'error' : ''}
                                />
                                {errors.street && <span className="error-message">{errors.street}</span>}
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="city">City *</label>
                                    <input
                                        type="text"
                                        id="city"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleInputChange}
                                        disabled={!isEditing}
                                        className={errors.city ? 'error' : ''}
                                    />
                                    {errors.city && <span className="error-message">{errors.city}</span>}
                                </div>

                                <div className="form-group">
                                    <label htmlFor="state">State/Province *</label>
                                    <input
                                        type="text"
                                        id="state"
                                        name="state"
                                        value={formData.state}
                                        onChange={handleInputChange}
                                        disabled={!isEditing}
                                        className={errors.state ? 'error' : ''}
                                    />
                                    {errors.state && <span className="error-message">{errors.state}</span>}
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="zipCode">ZIP/Postal Code *</label>
                                    <input
                                        type="text"
                                        id="zipCode"
                                        name="zipCode"
                                        value={formData.zipCode}
                                        onChange={handleInputChange}
                                        disabled={!isEditing}
                                        className={errors.zipCode ? 'error' : ''}
                                    />
                                    {errors.zipCode && <span className="error-message">{errors.zipCode}</span>}
                                </div>

                                <div className="form-group">
                                    <label htmlFor="country">Country *</label>
                                    <input
                                        type="text"
                                        id="country"
                                        name="country"
                                        value={formData.country}
                                        onChange={handleInputChange}
                                        disabled={!isEditing}
                                        className={errors.country ? 'error' : ''}
                                    />
                                    {errors.country && <span className="error-message">{errors.country}</span>}
                                </div>
                            </div>
                        </div>

                        <div className="form-section">
                            <h3>Payment Information</h3>
                            
                            <div className="form-group">
                                <label htmlFor="paymentMethod">Payment Method *</label>
                                <select
                                    id="paymentMethod"
                                    name="paymentMethod"
                                    value={formData.paymentMethod}
                                    onChange={handleInputChange}
                                    disabled={!isEditing}
                                >
                                    <option value="credit-card">Credit Card</option>
                                    <option value="debit-card">Debit Card</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="cardNumber">Card Number *</label>
                                <input
                                    type="text"
                                    id="cardNumber"
                                    name="cardNumber"
                                    value={isEditing ? formData.cardNumber : maskCardNumber(formData.cardNumber)}
                                    onChange={handleInputChange}
                                    disabled={!isEditing}
                                    className={errors.cardNumber ? 'error' : ''}
                                    placeholder="1234567812345678"
                                />
                                {errors.cardNumber && <span className="error-message">{errors.cardNumber}</span>}
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="expirationDate">Expiration Date *</label>
                                    <input
                                        type="text"
                                        id="expirationDate"
                                        name="expirationDate"
                                        value={formData.expirationDate}
                                        onChange={handleInputChange}
                                        disabled={!isEditing}
                                        className={errors.expirationDate ? 'error' : ''}
                                        placeholder="MM/YY"
                                    />
                                    {errors.expirationDate && <span className="error-message">{errors.expirationDate}</span>}
                                </div>

                                <div className="form-group">
                                    <label htmlFor="cvv">CVV/Security Code *</label>
                                    <input
                                        type="text"
                                        id="cvv"
                                        name="cvv"
                                        value={isEditing ? formData.cvv : '***'}
                                        onChange={handleInputChange}
                                        disabled={!isEditing}
                                        className={errors.cvv ? 'error' : ''}
                                        placeholder="123"
                                    />
                                    {errors.cvv && <span className="error-message">{errors.cvv}</span>}
                                </div>
                            </div>
                        </div>

                        <div className="form-actions">
                            {isEditing ? (
                                <button type="submit" className="save-btn">
                                    Save Billing Information
                                </button>
                            ) : (
                                <button type="button" onClick={handleEdit} className="edit-btn">
                                    Edit Billing Information
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default BillingPage;
