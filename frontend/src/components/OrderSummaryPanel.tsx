import React from 'react';
import { ShoppingBag, ChevronRight, Send } from 'lucide-react';


interface OrderSummaryPanelProps {
    totalItems: number;
    onViewOrder: () => void;
    onSendKitchen?: () => void;
    isViewOrderMode?: boolean;
}

const OrderSummaryPanel: React.FC<OrderSummaryPanelProps> = ({
    totalItems,
    onViewOrder,
    onSendKitchen,
    isViewOrderMode = false
}) => {
    if (totalItems === 0) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-slate-50 via-slate-50 to-transparent z-50">
            <div className="max-w-4xl mx-auto">
                {isViewOrderMode ? (
                    <button
                        onClick={onSendKitchen}
                        className="w-full bg-green-600 text-white flex items-center justify-between px-6 py-4 rounded-2xl shadow-lg shadow-green-600/30 active:scale-[0.98] transition-transform"
                    >
                        <span className="text-lg font-bold">Send to Kitchen</span>
                        <div className="flex items-center space-x-2">
                            <span className="bg-green-700 px-3 py-1 rounded-lg font-bold">{totalItems} Items</span>
                            <Send className="w-6 h-6" />
                        </div>
                    </button>
                ) : (
                    <button
                        onClick={onViewOrder}
                        className="w-full bg-slate-900 text-white flex items-center justify-between px-6 py-4 rounded-2xl shadow-lg shadow-slate-900/30 active:scale-[0.98] transition-transform"
                    >
                        <div className="flex items-center space-x-3">
                            <div className="bg-slate-800 p-2 rounded-lg">
                                <ShoppingBag className="w-6 h-6" />
                            </div>
                            <div className="flex flex-col items-start">
                                <span className="text-lg font-bold">{totalItems} Items Added</span>
                                <span className="text-sm text-slate-400">View current order</span>
                            </div>
                        </div>
                        <ChevronRight className="w-6 h-6 opacity-75" />
                    </button>
                )}
            </div>
        </div>
    );
};

export default OrderSummaryPanel;
