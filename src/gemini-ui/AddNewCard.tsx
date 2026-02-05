import { Plus } from 'lucide-react';

interface AddNewCardProps {
  onClick: () => void;
}

export const AddNewCard = ({ onClick }: AddNewCardProps) => (
  <button onClick={onClick} className="relative group rounded-[24px] h-full min-h-[180px] w-full cursor-pointer outline-none hover:z-20">
    <div className="absolute inset-0 rounded-[24px] border-2 border-dashed border-teal-200 group-hover:border-teal-400 transition-colors duration-300"></div>
    
    <div className="absolute inset-0 rounded-[24px] bg-teal-50/30 group-hover:bg-teal-50/60 transition-colors duration-300 flex flex-col items-center justify-center gap-4">
      <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-teal-200 transition-all duration-300 relative z-10">
        <Plus size={28} className="text-teal-500 group-hover:rotate-90 transition-transform duration-500" strokeWidth={3} />
      </div>
      
      <div className="text-center relative z-10">
        <span className="font-bold text-teal-700 text-sm tracking-wide block group-hover:-translate-y-1 transition-transform">新建项目</span>
        <span className="text-[10px] text-teal-500/70 font-medium opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0 block mt-1">
          点击添加新密码
        </span>
      </div>
    </div>

    <div className="absolute inset-0 bg-gradient-to-t from-teal-100/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[24px]"></div>
  </button>
);
