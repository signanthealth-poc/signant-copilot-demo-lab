import { useNavigate } from 'react-router-dom';

interface CheckoutModalProps {
    onConfirm: () => void;
    onCancel: () => void;
}

const CheckoutModal = ({ onConfirm, onCancel }: CheckoutModalProps) => {
    const navigate = useNavigate();

    const handleProceedToBilling = () => {
        navigate('/billing');
    };

    return (
        <div className="modal-backdrop">
            <div className="modal-content">
                <h2>Checkout Options</h2>
                <p>Would you like to proceed to billing or complete checkout with existing information?</p>
                <div className="checkout-modal-actions">
                    <button onClick={handleProceedToBilling} className="billing-btn">Go to Billing</button>
                    <button onClick={onConfirm}>Quick Checkout</button>
                    <button onClick={onCancel} className="cancel-btn">Return to cart</button>
                </div>
            </div>
        </div>
    );
};

export default CheckoutModal;
