import React from 'react';
import { Category } from '../data/categories';

interface Props {
    categories: Category[];
    selectedCategory?: string;
    onSelect?: (categoryId: string) => void;
    isMobileOpen: boolean;
    onClose: () => void;
}

const SidebarContent: React.FC<Pick<Props, 'categories' | 'selectedCategory' | 'onSelect'>> = ({
    categories,
    selectedCategory,
    onSelect
}) => (
    <div className="space-y-4">
        <div>
            <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-slate-900">카테고리</h3>
                <span className="text-xs text-slate-500">{categories.length}종</span>
            </div>
            <div className="space-y-2">
                {categories.map(category => {
                    const isActive = selectedCategory === category.id;
                    return (
                        <div key={category.id}>
                            <button
                                type="button"
                                onClick={() => onSelect?.(category.id)}
                                className={`w-full text-left rounded-2xl px-3 py-2 text-sm font-medium transition-colors
                                    ${isActive ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
                            >
                                {category.name}
                            </button>
                            {category.children && (
                                <div className="mt-2 ml-4 space-y-1">
                                    {category.children.map(child => (
                                        <a
                                            key={child.id}
                                            href={`#${child.id}`}
                                            className={`block rounded-lg px-2 py-1 text-xs font-medium transition-colors
                                                ${selectedCategory === child.id ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:bg-slate-50'}`}
                                            onClick={(event) => {
                                                event.preventDefault();
                                                onSelect?.(child.id);
                                            }}
                                        >
                                            {child.name}
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
            <p className="font-semibold text-slate-900 mb-2">공지 & 안내</p>
            <p>VIP 리스팅, 경매 자료, 도난장비 공지까지 빠르게 확인하세요.</p>
        </div>
    </div>
);

export const CategorySidebar: React.FC<Props> = ({
    categories,
    selectedCategory,
    onSelect,
    isMobileOpen,
    onClose
}) => {
    const active = selectedCategory ?? categories[0]?.id;

    return (
        <>
            <aside className="hidden lg:block">
                <div className="sticky top-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                    <SidebarContent
                        categories={categories}
                        selectedCategory={active}
                        onSelect={onSelect}
                    />
                </div>
            </aside>

            <div
                className={`lg:hidden fixed inset-0 z-40 transition-opacity duration-200 ${isMobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
            >
                <div
                    className="fixed inset-0 bg-black/40"
                    onClick={onClose}
                    aria-hidden="true"
                />
                <div className={`fixed inset-y-0 left-0 w-3/4 max-w-xs bg-white p-6 shadow-xl transition-transform duration-200 ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                    <div className="mb-4 flex items-center justify-between">
                        <h3 className="text-lg font-bold text-slate-900">카테고리</h3>
                        <button
                            type="button"
                            className="text-sm font-semibold text-slate-500 hover:text-slate-900"
                            onClick={onClose}
                        >
                            닫기
                        </button>
                    </div>
                    <SidebarContent
                        categories={categories}
                        selectedCategory={active}
                        onSelect={(id) => {
                            onSelect?.(id);
                            onClose();
                        }}
                    />
                </div>
            </div>
        </>
    );
};

export default CategorySidebar;
