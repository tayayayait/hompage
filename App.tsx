import React, { useState } from 'react';
import { HashRouter, Routes, Route, useParams, Link } from 'react-router-dom';
import { Layout } from './components/Layout';
import MainPage from './pages/MainPage';
import { MOCK_EQUIPMENT, formatKoreanCurrency } from './constants';
import { EquipmentStatus } from './types';
import { ChevronRight, Phone, Share2, ShieldCheck, MapPin, Calendar, Clock, Scale, Info } from 'lucide-react';

/* --- Detail Page Component --- */
const DetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const item = MOCK_EQUIPMENT.find(e => e.id === id);
    const [activeImage, setActiveImage] = useState(0);

    if (!item) {
        return <div className="p-8 text-center text-slate-500">존재하지 않는 매물입니다.</div>;
    }

    return (
        <div className="animate-in fade-in duration-500">
            {/* Breadcrumb */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Link to="/" className="hover:text-slate-900 transition-colors">홈</Link>
                    <ChevronRight className="w-4 h-4 text-slate-300" />
                    <span className="text-slate-900 font-bold truncate">{item.title}</span>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column: Images */}
                    <div className="lg:col-span-2 space-y-4">
                        <div className="aspect-[4/3] w-full bg-slate-100 rounded-3xl overflow-hidden relative shadow-sm border border-slate-100">
                            <img 
                                src={item.images[activeImage]} 
                                alt={item.title} 
                                className="w-full h-full object-cover"
                            />
                            {item.status !== EquipmentStatus.Active && (
                                <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center">
                                    <span className="bg-slate-900 text-white px-8 py-3 rounded-full text-2xl font-bold uppercase tracking-wider transform -rotate-12 shadow-2xl border-2 border-white/20">
                                        {item.status}
                                    </span>
                                </div>
                            )}
                        </div>
                        <div className="grid grid-cols-4 gap-3">
                            {item.images.map((img, idx) => (
                                <button 
                                    key={idx}
                                    onClick={() => setActiveImage(idx)}
                                    className={`aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all duration-200 ${activeImage === idx ? 'border-yellow-400 ring-2 ring-yellow-100 ring-offset-2' : 'border-transparent opacity-60 hover:opacity-100 hover:border-slate-200'}`}
                                >
                                    <img src={img} alt={`상세 이미지 ${idx + 1}`} className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>

                        {/* Description */}
                        <div className="bg-white rounded-3xl p-8 border border-slate-200 mt-8 shadow-sm">
                            <div className="flex items-center gap-2 mb-4 text-slate-900">
                                <Info className="w-5 h-5 text-yellow-500" />
                                <h3 className="text-xl font-bold">판매자 코멘트</h3>
                            </div>
                            <p className="text-slate-600 leading-8 whitespace-pre-line text-base">
                                {item.description}
                            </p>
                            <div className="mt-8 flex flex-wrap gap-2">
                                {item.tags.map(tag => (
                                    <span key={tag} className="px-4 py-1.5 bg-slate-100 text-slate-600 text-sm rounded-full font-semibold border border-slate-200">
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Specs & Contact */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm sticky top-24">
                            <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-sm font-bold mb-3">
                                {item.type}
                            </span>
                            <h1 className="text-2xl font-bold text-slate-900 mb-2 leading-tight">{item.title}</h1>
                            <div className="text-3xl font-bold text-slate-900 mb-8 flex items-baseline gap-1.5 mt-4">
                                {formatKoreanCurrency(item.price)} <span className="text-lg text-slate-400 font-medium">원</span>
                            </div>

                            <div className="space-y-5 border-t border-slate-100 pt-6">
                                <SpecRow icon={<Scale />} label="규격/중량" value={item.weightClass} />
                                <SpecRow icon={<Calendar />} label="연식" value={`${item.year}년`} />
                                <SpecRow icon={<Clock />} label="가동시간" value={`${item.hourMeter.toLocaleString()}시간`} />
                                <SpecRow icon={<MapPin />} label="지역" value={item.location} />
                                <SpecRow icon={<ShieldCheck />} label="제조사" value={item.manufacturer} />
                            </div>

                            <div className="hidden lg:block mt-8 space-y-3">
                                <button className="w-full bg-yellow-400 hover:bg-yellow-500 text-slate-900 font-bold py-4 rounded-2xl shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2 text-lg">
                                    <Phone className="w-6 h-6" />
                                    {item.sellerContact}
                                </button>
                                <button className="w-full bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold py-3.5 rounded-2xl transition-all flex items-center justify-center gap-2">
                                    <Share2 className="w-5 h-5" />
                                    공유하기
                                </button>
                            </div>
                        </div>

                        <div className="bg-slate-900 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-400/10 rounded-full blur-2xl transform translate-x-8 -translate-y-8"></div>
                            <h3 className="font-bold text-lg mb-2 relative z-10">판매자 정보</h3>
                            <p className="text-slate-400 text-sm mb-6 relative z-10">2020년부터 활동 중</p>
                            <div className="flex items-center gap-4 relative z-10">
                                <div className="w-14 h-14 bg-slate-700 rounded-full flex items-center justify-center text-2xl font-bold border-2 border-slate-600">
                                    {item.sellerName.charAt(0)}
                                </div>
                                <div>
                                    <p className="font-bold text-lg">{item.sellerName}</p>
                                    <p className="text-sm text-green-400 flex items-center gap-1 font-medium mt-0.5">
                                        <ShieldCheck className="w-4 h-4" /> 인증된 딜러
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Sticky Action Bar */}
            <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-slate-200 p-4 lg:hidden z-50 flex gap-3 shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.1)] pb-safe">
                <button className="flex-1 bg-white border border-slate-200 text-slate-700 font-bold py-3.5 rounded-2xl flex items-center justify-center hover:bg-slate-50 transition-colors">
                    <Share2 className="w-5 h-5" />
                </button>
                <a href={`tel:${item.sellerContact}`} className="flex-[4] bg-yellow-400 text-slate-900 font-bold py-3.5 rounded-2xl flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform">
                    <Phone className="w-5 h-5" />
                    전화걸기
                </a>
            </div>
            <style>{`
                .pb-safe {
                    padding-bottom: max(1rem, env(safe-area-inset-bottom));
                }
            `}</style>
        </div>
    );
};

const SpecRow: React.FC<{ icon: React.ReactNode, label: string, value: string }> = ({ icon, label, value }) => (
    <div className="flex items-center justify-between py-1">
        <div className="flex items-center gap-2.5 text-slate-500">
            {React.cloneElement(icon as React.ReactElement, { className: "w-5 h-5 text-slate-400" })}
            <span className="text-sm font-semibold">{label}</span>
        </div>
        <span className="font-bold text-slate-900">{value}</span>
    </div>
);


/* --- App Router --- */
const App: React.FC = () => {
    return (
        <HashRouter>
            <Layout>
                <Routes>
                    <Route path="/" element={<MainPage />} />
                    <Route path="/product/:id" element={<DetailPage />} />
                </Routes>
            </Layout>
        </HashRouter>
    );
};

export default App;
