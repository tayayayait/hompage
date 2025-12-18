import React from 'react';

const banners = [
    { label: '그린중기 경매', href: '/auction_exhibit.html' },
    { label: '중고 트럭몰', href: 'http://www.024396200.com' },
    { label: '네이버 카페', href: 'https://cafe.naver.com/4396200' },
    { label: 'VIP 리스팅', href: '/vip_v.html' },
    { label: '도난 장비 수배', href: '/sub5_4.html' },
    { label: '견적/요청', href: '/sub18_1.html' }
];

export const FooterBannerStrip: React.FC = () => {
    return (
        <section className="border-t border-slate-200 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <div className="flex items-center justify-between mb-3 text-xs font-semibold text-slate-500 uppercase tracking-widest">
                    <span>제휴 / 파트너</span>
                    <span>scroll</span>
                </div>
                <div className="flex gap-3 overflow-x-auto no-scrollbar py-2">
                    {banners.map(banner => (
                        <a
                            key={banner.label}
                            href={banner.href}
                            className="min-w-[150px] rounded-2xl border border-slate-200 px-4 py-2 text-center text-sm font-semibold text-slate-700 transition hover:border-yellow-400 hover:text-slate-900"
                        >
                            {banner.label}
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FooterBannerStrip;
