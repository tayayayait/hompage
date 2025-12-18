import React from 'react';
import { Category } from '../data/categories';
import { FilterState, MANUFACTURES } from '../types';

interface SearchPanelProps {
    filters: FilterState;
    setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
    categories: Category[];
    onReset: () => void;
}

const targetLabels: Record<keyof FilterState['searchTargets'], string> = {
    model: '모델명',
    company: '상호',
    location: '지역'
};

export const SearchPanel: React.FC<SearchPanelProps> = ({
    filters,
    setFilters,
    categories,
    onReset
}) => {
    const selectedCategory = categories.find(cat => cat.id === filters.categoryPrimary);
    const secondaryOptions = selectedCategory?.children ?? [];

    const updatePartial = (payload: Partial<FilterState>) => {
        setFilters(prev => ({ ...prev, ...payload }));
    };

    const toggleTarget = (target: keyof FilterState['searchTargets']) => {
        setFilters(prev => ({
            ...prev,
            searchTargets: {
                ...prev.searchTargets,
                [target]: !prev.searchTargets[target]
            }
        }));
    };

    return (
        <form
            onSubmit={(event) => event.preventDefault()}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-5"
        >
            <div className="space-y-1">
                <label className="text-sm font-semibold text-slate-700">검색어</label>
                <input
                    type="text"
                    value={filters.searchTerm}
                    onChange={(event) => updatePartial({ searchTerm: event.target.value })}
                    placeholder="예) HX60, 스카니아, 부산"
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/40"
                />
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-1">
                    <label className="text-sm font-semibold text-slate-700">대분류</label>
                    <select
                        value={filters.categoryPrimary}
                        onChange={(event) => updatePartial({
                            categoryPrimary: event.target.value,
                            categorySecondary: ''
                        })}
                        className="w-full rounded-2xl border border-slate-200 px-3 py-3 text-sm outline-none transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/40"
                    >
                        <option value="">전체</option>
                        {categories.map(category => (
                            <option key={category.id} value={category.id}>
                                {category.name}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="space-y-1">
                    <label className="text-sm font-semibold text-slate-700">소분류</label>
                    <select
                        value={filters.categorySecondary}
                        onChange={(event) => updatePartial({ categorySecondary: event.target.value })}
                        disabled={!filters.categoryPrimary}
                        className="w-full rounded-2xl border border-slate-200 px-3 py-3 text-sm outline-none transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/40 disabled:bg-slate-50"
                    >
                        <option value="">전체</option>
                        {secondaryOptions.map(option => (
                            <option key={option.id} value={option.id}>
                                {option.name}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="space-y-1">
                    <label className="text-sm font-semibold text-slate-700">제조사</label>
                    <select
                        value={filters.manufacturer}
                        onChange={(event) => updatePartial({ manufacturer: event.target.value })}
                        className="w-full rounded-2xl border border-slate-200 px-3 py-3 text-sm outline-none transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/40"
                    >
                        {MANUFACTURES.map(manufacturer => (
                            <option key={manufacturer} value={manufacturer}>
                                {manufacturer}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-1">
                    <label className="text-sm font-semibold text-slate-700">연식(시작)</label>
                    <input
                        type="number"
                        value={filters.minYear}
                        onChange={(event) => updatePartial({ minYear: event.target.value })}
                        placeholder="1995"
                        className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/40"
                    />
                </div>
                <div className="space-y-1">
                    <label className="text-sm font-semibold text-slate-700">연식(종료)</label>
                    <input
                        type="number"
                        value={filters.maxYear}
                        onChange={(event) => updatePartial({ maxYear: event.target.value })}
                        placeholder="2025"
                        className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/40"
                    />
                </div>
            </div>

            <div>
                <p className="text-sm font-semibold text-slate-700 mb-2">검색 대상</p>
                <div className="flex flex-wrap gap-3">
                    {(Object.keys(targetLabels) as Array<keyof typeof targetLabels>).map(target => (
                        <label
                            key={target}
                            className="flex items-center gap-2 rounded-2xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:border-slate-400 transition"
                        >
                            <input
                                type="checkbox"
                                className="h-4 w-4 accent-yellow-500"
                                checked={filters.searchTargets[target]}
                                onChange={() => toggleTarget(target)}
                            />
                            {targetLabels[target]}
                        </label>
                    ))}
                </div>
            </div>

            <div className="flex flex-wrap gap-3">
                <button
                    type="submit"
                    className="flex-1 rounded-2xl bg-slate-900 px-6 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-slate-900/30 transition hover:bg-slate-800"
                >
                    검색
                </button>
                <button
                    type="button"
                    onClick={onReset}
                    className="flex-1 rounded-2xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-500"
                >
                    초기화
                </button>
            </div>
        </form>
    );
};

export default SearchPanel;
