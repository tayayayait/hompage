import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { EquipmentCard } from '../components/EquipmentCard';
import { FilterSidebar } from '../components/FilterSidebar';
import { CategorySidebar } from '../components/CategorySidebar';
import { SearchPanel } from '../components/SearchPanel';
import { RightRail } from '../components/RightRail';
import { MOCK_EQUIPMENT } from '../constants';
import { EquipmentType, FilterState } from '../types';
import { Search, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { HeroCarousel } from '../components/HeroCarousel';

const CATEGORY_TYPE_KEYWORDS: Record<EquipmentType, string[]> = {
    [EquipmentType.Excavator]: ['굴삭기', '어태치먼트', '믹서'],
    [EquipmentType.Forklift]: ['지게차', '하이랜더', '전동지게차'],
    [EquipmentType.Loader]: ['로더', '로다', '불도저'],
    [EquipmentType.Bulldozer]: ['불도저', '그레이다']
};

const TARGET_KEYS: Array<keyof FilterState['searchTargets']> = ['model', 'company', 'location'];

const parseNumber = (value: string | null) => {
    if (value === null || value === '') return '';
    const parsed = Number(value);
    return Number.isNaN(parsed) ? '' : parsed;
};

const getDefaultFilters = (): FilterState => ({
    searchTerm: '',
    type: '전체',
    manufacturer: '전체',
    minPrice: '',
    maxPrice: '',
    minYear: '',
    maxYear: '',
    weightClass: '전체',
    categoryPrimary: '',
    categorySecondary: '',
    searchTargets: {
        model: true,
        company: true,
        location: true
    }
});

const parseFiltersFromParams = (params: URLSearchParams): FilterState => {
    const next = getDefaultFilters();
    const q = params.get('q');
    if (q) next.searchTerm = q;
    const type = params.get('type');
    if (type) next.type = type;
    const manufacturer = params.get('maker');
    if (manufacturer) next.manufacturer = manufacturer;
    const minPrice = params.get('minPrice');
    if (minPrice !== null) next.minPrice = parseNumber(minPrice);
    const maxPrice = params.get('maxPrice');
    if (maxPrice !== null) next.maxPrice = parseNumber(maxPrice);
    const minYear = params.get('minYear');
    if (minYear) next.minYear = minYear;
    const maxYear = params.get('maxYear');
    if (maxYear) next.maxYear = maxYear;
    const weight = params.get('weight');
    if (weight) next.weightClass = weight;
    const cat1 = params.get('cat1');
    if (cat1) next.categoryPrimary = cat1;
    const cat2 = params.get('cat2');
    if (cat2) next.categorySecondary = cat2;
    const targets = params.get('targets');
    if (targets !== null) {
        const active = new Set(targets.split(',').filter(Boolean));
        TARGET_KEYS.forEach(key => {
            next.searchTargets[key] = active.has(key);
        });
    }
    return next;
};

const filtersToSearchParams = (filters: FilterState): URLSearchParams => {
    const params = new URLSearchParams();
    if (filters.searchTerm) params.set('q', filters.searchTerm);
    if (filters.type && filters.type !== '전체') params.set('type', filters.type);
    if (filters.manufacturer && filters.manufacturer !== '전체') params.set('maker', filters.manufacturer);
    if (filters.minPrice !== '') params.set('minPrice', String(filters.minPrice));
    if (filters.maxPrice !== '') params.set('maxPrice', String(filters.maxPrice));
    if (filters.minYear) params.set('minYear', String(filters.minYear));
    if (filters.maxYear) params.set('maxYear', String(filters.maxYear));
    if (filters.weightClass && filters.weightClass !== '전체') params.set('weight', filters.weightClass);
    if (filters.categoryPrimary) params.set('cat1', filters.categoryPrimary);
    if (filters.categorySecondary) params.set('cat2', filters.categorySecondary);
    const activeTargets = TARGET_KEYS.filter(key => filters.searchTargets[key]);
    if (activeTargets.length !== TARGET_KEYS.length) {
        params.set('targets', activeTargets.join(','));
    }
    return params;
};

const filtersAreEqual = (a: FilterState, b: FilterState) => JSON.stringify(a) === JSON.stringify(b);

const MainPage: React.FC = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [isCategoryOpen, setIsCategoryOpen] = useState(false);
    const [filters, setFilters] = useState<FilterState>(() => parseFiltersFromParams(searchParams));
    const [selectedCategory, setSelectedCategory] = useState('');

    useEffect(() => {
        const parsed = parseFiltersFromParams(searchParams);
        setFilters(prev => (filtersAreEqual(prev, parsed) ? prev : parsed));
    }, [searchParams]);

    useEffect(() => {
        const nextParams = filtersToSearchParams(filters);
        const current = searchParams.toString();
        const next = nextParams.toString();
        if (current !== next) {
            setSearchParams(nextParams, { replace: true });
        }
    }, [filters, searchParams, setSearchParams]);

    useEffect(() => {
        setSelectedCategory(filters.categorySecondary || filters.categoryPrimary || '');
    }, [filters.categoryPrimary, filters.categorySecondary]);

    const handleResetFilters = () => {
        setFilters(getDefaultFilters());
        setIsFilterOpen(false);
        setIsCategoryOpen(false);
    };

    const handleCategorySelect = (categoryId: string) => {
        const primaryMatch = CATEGORIES.find(category => category.id === categoryId);
        if (primaryMatch) {
            setFilters(prev => ({
                ...prev,
                categoryPrimary: primaryMatch.id,
                categorySecondary: ''
            }));
            return;
        }

        const parentOfChild = CATEGORIES.find(category =>
            category.children?.some(child => child.id === categoryId)
        );
        if (parentOfChild) {
            setFilters(prev => ({
                ...prev,
                categoryPrimary: parentOfChild.id,
                categorySecondary: categoryId
            }));
        }
    };

    const filteredEquipment = useMemo(() => {
        const primaryCategory = CATEGORIES.find(category => category.id === filters.categoryPrimary);
        const secondaryCategory = primaryCategory?.children?.find(child => child.id === filters.categorySecondary);
        const categoryLabelParts = [primaryCategory?.name, secondaryCategory?.name].filter(Boolean);
        const normalizedCategoryLabel = categoryLabelParts.join(' ').toLowerCase();
        const categoryEntries = Object.entries(CATEGORY_TYPE_KEYWORDS) as [EquipmentType, string[]][];

        return MOCK_EQUIPMENT.filter(item => {
            if (filters.type !== '전체' && item.type !== filters.type) return false;
            if (filters.manufacturer !== '전체' && item.manufacturer !== filters.manufacturer) return false;
            if (filters.minPrice !== '' && item.price < filters.minPrice) return false;
            if (filters.maxPrice !== '' && item.price > filters.maxPrice) return false;

            const term = filters.searchTerm.trim().toLowerCase();
            if (term) {
                const searchTargets = filters.searchTargets;
                const hasAnyTarget = Object.values(searchTargets).some(Boolean);
                const fieldCandidates: string[] = [];
                if (hasAnyTarget) {
                    if (searchTargets.model) {
                        fieldCandidates.push(item.title.toLowerCase(), item.modelName.toLowerCase());
                    }
                    if (searchTargets.company) {
                        fieldCandidates.push(item.sellerName.toLowerCase());
                    }
                    if (searchTargets.location) {
                        fieldCandidates.push(item.location.toLowerCase());
                    }
                } else {
                    fieldCandidates.push(
                        item.title.toLowerCase(),
                        item.modelName.toLowerCase(),
                        item.sellerName.toLowerCase(),
                        item.location.toLowerCase()
                    );
                }

                const matchesTerm = fieldCandidates.some(field => field.includes(term));
                if (!matchesTerm) {
                    return false;
                }
            }

            const minYear = filters.minYear ? Number(filters.minYear) : undefined;
            if (minYear && !Number.isNaN(minYear) && item.year < minYear) {
                return false;
            }
            const maxYear = filters.maxYear ? Number(filters.maxYear) : undefined;
            if (maxYear && !Number.isNaN(maxYear) && item.year > maxYear) {
                return false;
            }

            if (normalizedCategoryLabel) {
                const matchedEntry = categoryEntries.find(([, keywords]) =>
                    keywords.some(keyword => normalizedCategoryLabel.includes(keyword))
                );
                if (matchedEntry) {
                    const [matchedType] = matchedEntry;
                    if (item.type !== matchedType) {
                        return false;
                    }
                }
            }

            return true;
        });
    }, [filters]);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)_280px]">
                <section className="order-2 lg:order-1">
                    <CategorySidebar
                        categories={CATEGORIES}
                        selectedCategory={selectedCategory}
                        onSelect={handleCategorySelect}
                        isMobileOpen={isCategoryOpen}
                        onClose={() => setIsCategoryOpen(false)}
                    />
                </section>

                <main className="order-1 lg:order-2 space-y-7">
                    <HeroCarousel />
                    <SearchPanel
                        filters={filters}
                        setFilters={setFilters}
                        categories={CATEGORIES}
                        onReset={handleResetFilters}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-3 px-2 text-sm text-slate-600">
                        <div className="flex flex-wrap gap-3">
                            <button 
                                onClick={() => setIsFilterOpen(true)}
                                className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 active:scale-[0.97]"
                            >
                                <SlidersHorizontal className="w-4 h-4" />
                                필터
                            </button>
                            <button 
                                onClick={() => setIsCategoryOpen(true)}
                                className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 active:scale-[0.97]"
                            >
                                카테고리
                            </button>
                        </div>
                        <div className="text-xs text-slate-500 lg:text-sm">
                            검색 결과 <strong className="text-slate-900 font-bold">{filteredEquipment.length}</strong>건 · 정렬: 최신순
                        </div>
                    </div>

                    {filteredEquipment.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                            {filteredEquipment.map(item => (
                                <EquipmentCard key={item.id} item={item} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-slate-200">
                            <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Search className="w-8 h-8 text-slate-400" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900">검색된 매물이 없습니다</h3>
                            <p className="text-slate-500 mt-2 text-sm">필터를 조정하거나 다른 키워드로 검색해보세요.</p>
                            <button 
                                onClick={handleResetFilters}
                                className="mt-6 text-yellow-600 font-bold hover:text-yellow-700 transition-colors bg-yellow-50 px-4 py-2 rounded-lg"
                            >
                                필터 초기화
                            </button>
                        </div>
                    )}
                </main>

                <section className="order-3 space-y-5 lg:order-3">
                    <RightRail />
                </section>
            </div>

            <FilterSidebar 
                filters={filters} 
                setFilters={setFilters} 
                isOpen={isFilterOpen} 
                onClose={() => setIsFilterOpen(false)}
                matchCount={filteredEquipment.length}
                onReset={handleResetFilters}
            />
        </div>
    );
};

export default MainPage;
