"use client";

import { useRouter } from "next/navigation";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  back?: boolean;
  action?: {
    label: string | React.ReactNode;
    href?: string;
    onClick?: () => void;
  };
}

export default function PageHeader({ title, subtitle, back, action }: PageHeaderProps) {
  const router = useRouter();

  return (
    <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          {back && (
            <button onClick={() => router.back()} className="p-1 -ml-1 mr-1 active:bg-gray-100 rounded-lg">
              <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>
          )}
          <div>
            <h1 className="text-xl font-bold text-gray-900">{title}</h1>
            {subtitle && <p className="text-xs text-gray-500 mt-0.5">{subtitle}</p>}
          </div>
        </div>
        {action && (
          <button
            onClick={action.onClick}
            className={`${typeof action.label === 'string' 
              ? 'bg-emerald-600 text-white text-sm font-semibold px-4 py-2 rounded-full' 
              : 'bg-white text-gray-600 p-2 rounded-xl border border-gray-200'
            } active:opacity-70 transition-all`}
          >
            {action.label}
          </button>
        )}
      </div>
    </div>
  );
}
