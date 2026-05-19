import React from 'react';
import { Check, Truck, Home } from 'lucide-react';

const OrderTracker = ({ status }) => {
  const steps = [
    { name: 'Placed', icon: Check, status: 'Placed' },
    { name: 'Shipped', icon: Truck, status: 'Shipped' },
    { name: 'Delivered', icon: Home, status: 'Delivered' },
  ];

  const getStepIndex = (s) => {
    if (s === 'Placed') return 0;
    if (s === 'Shipped') return 1;
    if (s === 'Delivered') return 2;
    return 0;
  };

  const currentIndex = getStepIndex(status);

  return (
    <div className="relative mt-8 mb-4">
      <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-100 -translate-y-1/2"></div>
      <div 
        className="absolute top-1/2 left-0 h-1 bg-emerald-500 -translate-y-1/2 transition-all duration-500" 
        style={{ width: `${(currentIndex / (steps.length - 1)) * 100}%` }}
      ></div>
      <div className="flex justify-between relative z-10">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isCompleted = idx <= currentIndex;
          return (
            <div key={idx} className="flex flex-col items-center">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors shadow-sm ${
                isCompleted ? 'bg-emerald-600 text-white ring-4 ring-emerald-100' : 'bg-slate-200 text-slate-400'
              }`}>
                <Icon size={12} />
              </div>
              <span className={`text-[10px] font-black uppercase tracking-widest mt-3 ${isCompleted ? 'text-slate-600' : 'text-slate-400'}`}>
                {step.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrderTracker;
