import React from 'react';
import { FilterState, MANUFACTURES, WEIGHT_CLASSES, TYPES } from '../types';
import { Filter, X, RotateCcw } from 'lucide-react';

interface Props {
    filters: FilterState;
    setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
    isOpen: boolean;
    onClose: () => void;
    matchCount: number;
    onReset: () => void;
}

export const FilterSidebar: React.FC<Props> = ({ filters, setFilters, isOpen, onClose, matchCount, onReset }) => {
    const handleChange = (key: keyof FilterState, value: any) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div 
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
                    onClick={onClose}
                />
            )}

            {/* Sidebar Container */}
            <aside className={`
                fixed lg:sticky lg:top-24 top-0 left-0 h-full lg:h-[calc(100vh-8rem)] 
                w-80 bg-white shadow-2xl lg:shadow-none lg:border lg:border-slate-200 lg:rounded-2xl
                z-50 transform transition-transform duration-300 ease-in-out overflow-y-auto no-scrollbar
                ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            `}>
                <div className="p-5 border-b border-slate-100 flex items-center justify-between lg:hidden">
                    <h2 className="font-bold text-lg flex items-center gap-2 text-slate-900">
                        <Filter className="w-5 h-5" /> 검색 필터
                    </h2>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="p-6 space-y-8">
                    {/* Type Filter */}
                    <div>
                        <label className="block text-sm font-bold text-slate-900 mb-4">장비 종류</label>
                        <div className="space-y-3">
                            {TYPES.map(type => (
                                <label key={type} className="flex items-center gap-3 cursor-pointer group p-2 hover:bg-slate-50 rounded-lg -mx-2 transition-colors">
                                    <input 
                                        type="radio" 
                                        name="type" 
                                        className="w-4 h-4 text-yellow-500 focus:ring-yellow-500 border-gray-300 accent-yellow-500"
                                        checked={filters.type === type}
                                        onChange={() => handleChange('type', type)}
                                    />
                                    <span className={`text-sm group-hover:text-slate-900 font-medium ${filters.type === type ? 'text-slate-900' : 'text-slate-600'}`}>{type}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Manufacturer Filter */}
                    <div>
                        <label className="block text-sm font-bold text-slate-900 mb-3">제조사</label>
                        <select 
                            className="w-full p-3 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-yellow-400 focus:border-transparent outline-none bg-slate-50 text-slate-700 font-medium cursor-pointer hover:border-slate-300 transition-colors"
                            value={filters.manufacturer}
                            onChange={(e) => handleChange('manufacturer', e.target.value)}
                        >
                            {MANUFACTURES.map(m => (
                                <option key={m} value={m}>{m}</option>
                            ))}
                        </select>
                    </div>

                    {/* Price Range */}
                    <div>
                        <label className="block text-sm font-bold text-slate-900 mb-3">가격 범위 (만원)</label>
                        <div className="flex items-center gap-2">
                            <input 
                                type="number" 
                                placeholder="최소" 
                                className="p-3 border border-slate-200 rounded-xl text-sm w-full outline-none focus:ring-2 focus:ring-yellow-400 bg-slate-50 focus:bg-white transition-all text-center"
                                value={filters.minPrice}
                                onChange={(e) => handleChange('minPrice', e.target.value ? Number(e.target.value) : '')}
                            />
                            <span className="text-slate-400">-</span>
                            <input 
                                type="number" 
                                placeholder="최대" 
                                className="p-3 border border-slate-200 rounded-xl text-sm w-full outline-none focus:ring-2 focus:ring-yellow-400 bg-slate-50 focus:bg-white transition-all text-center"
                                value={filters.maxPrice}
                                onChange={(e) => handleChange('maxPrice', e.target.value ? Number(e.target.value) : '')}
                            />
                        </div>
                    </div>

                    {/* Action Buttons (Mobile) */}
                    <div className="lg:hidden pt-4 flex gap-3">
                        <button 
                            onClick={onReset}
                            className="flex-1 bg-white border border-slate-300 text-slate-700 font-bold py-3.5 rounded-xl shadow-sm active:scale-95 transition-transform flex justify-center items-center gap-2"
                        >
                            <RotateCcw className="w-4 h-4" /> 초기화
                        </button>
                        <button 
                            onClick={onClose}
                            className="flex-[2] bg-slate-900 text-white font-bold py-3.5 rounded-xl shadow-lg active:scale-95 transition-transform"
                        >
                            {matchCount}개 매물 보기
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
};
