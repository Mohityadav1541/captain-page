import React from 'react';
import { useNavigate } from 'react-router-dom';
import clsx from 'clsx';
import type { Table } from '../types';

// Mock tables data
const MOCK_TABLES: Table[] = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    status: i % 4 === 1 ? 'running' : i % 4 === 2 ? 'billed' : 'empty',
}));

const TableGrid: React.FC = () => {
    const navigate = useNavigate();

    const getStatusColor = (status: Table['status']) => {
        switch (status) {
            case 'empty':
                return 'bg-green-100 text-green-800 border-green-300 hover:bg-green-200';
            case 'running':
                return 'bg-yellow-100 text-yellow-800 border-yellow-300 hover:bg-yellow-200';
            case 'billed':
                return 'bg-red-100 text-red-800 border-red-300 cursor-not-allowed';
            default:
                return 'bg-slate-100 text-slate-800 border-slate-300';
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 p-6 pb-24">
            <h1 className="text-3xl font-bold text-slate-900 mb-6">Select Table</h1>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {MOCK_TABLES.map((table) => (
                    <button
                        key={table.id}
                        disabled={table.status === 'billed'}
                        onClick={() => navigate(`/captain/order/${table.id}`)}
                        className={clsx(
                            'h-32 rounded-2xl border-2 flex flex-col items-center justify-center transition-all shadow-sm active:scale-95',
                            getStatusColor(table.status)
                        )}
                    >
                        <span className="text-4xl font-bold">T-{table.id}</span>
                        <span className="text-sm font-medium uppercase mt-2 tracking-wider">
                            {table.status}
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default TableGrid;
