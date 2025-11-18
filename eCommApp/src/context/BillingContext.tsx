import { createContext, useState, ReactNode } from 'react';
import { BillingInfo } from '../types';

interface BillingContextType {
    billingInfo: BillingInfo | null;
    saveBillingInfo: (info: BillingInfo) => void;
}

export const BillingContext = createContext<BillingContextType | undefined>(undefined);

export const BillingProvider = ({ children }: { children: ReactNode }) => {
    const [billingInfo, setBillingInfo] = useState<BillingInfo | null>(null);

    const saveBillingInfo = (info: BillingInfo) => {
        setBillingInfo(info);
    };

    return (
        <BillingContext.Provider value={{ billingInfo, saveBillingInfo }}>
            {children}
        </BillingContext.Provider>
    );
};
