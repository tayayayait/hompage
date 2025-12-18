import React from 'react';
import { Equipment, EquipmentStatus } from '../types';
import { formatKoreanCurrency } from '../constants';
import { Link } from 'react-router-dom';

interface Props {
    item: Equipment;
}

export const EquipmentCard: React.FC<Props> = ({ item }) => {
    const statusLabel = item.status === EquipmentStatus.Active ? 'A+급' : item.status === EquipmentStatus.Sold ? '판매완료' : '예약중';
    const statusClass =
        item.status === EquipmentStatus.Active
            ? 'text-green-600 border-green-200 bg-green-50'
            : item.status === EquipmentStatus.Sold
                ? 'text-slate-500 border-slate-200 bg-slate-50'
                : 'text-orange-600 border-orange-200 bg-orange-50';

    return (
        <Link to={`/product/${item.id}`} className="group block rounded-xl border border-slate-200 bg-white shadow-sm transition hover:border-slate-300 hover:shadow-md">
            <div className="relative h-36 overflow-hidden bg-slate-100">
                <img 
                    src={item.images[0]} 
                    alt={item.title} 
                    className="h-full w-full object-cover"
                />
                <span className={`absolute top-3 left-3 inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold ${statusClass}`}>
                    {statusLabel}
                </span>
                <span className="absolute top-3 right-3 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-semibold text-white">
                    #{item.id.padStart(6, '0')}
                </span>
            </div>

            <div className="space-y-3 px-4 py-3">
                <div>
                    <h3 className="text-base font-bold text-slate-900 line-clamp-1">{item.title}</h3>
                    <p className="text-xs text-slate-500">{item.manufacturer} · {item.year}년식 · {item.weightClass}</p>
                </div>
                <div className="flex items-center justify-between text-sm">
                    <p className="text-slate-600">{item.location}</p>
                    <p className="text-xs text-slate-500">{item.hourMeter.toLocaleString()} 시간</p>
                </div>
                <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                    <span className="text-lg font-bold text-slate-900">
                        {formatKoreanCurrency(item.price)} <span className="text-xs font-medium text-slate-500">원</span>
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500">{item.type}</span>
                </div>
            </div>
        </Link>
    );
};
