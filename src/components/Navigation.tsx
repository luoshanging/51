import { TabName } from '../types';
import {
  LayoutDashboard,
  Scale,
  Ruler,
  Dumbbell,
  Trophy,
  ClipboardList
} from 'lucide-react';

interface NavigationProps {
  activeTab: TabName;
  onTabChange: (tab: TabName) => void;
}

const tabs: { id: TabName; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: '首页', icon: LayoutDashboard },
  { id: 'weight', label: '体重', icon: Scale },
  { id: 'measurements', label: '围度', icon: Ruler },
  { id: 'workouts', label: '训练', icon: ClipboardList },
  { id: 'strength', label: '力量', icon: Dumbbell },
  { id: 'skills', label: '技能', icon: Trophy },
];

export default function Navigation({ activeTab, onTabChange }: NavigationProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-bg-secondary/95 backdrop-blur-lg border-t border-white/5">
      <div className="max-w-lg mx-auto px-2 py-2">
        <div className="flex justify-around items-center">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => onTabChange(id)}
              className={activeTab === id ? 'nav-item-active' : 'nav-item-inactive'}
            >
              <Icon size={20} strokeWidth={activeTab === id ? 2.5 : 2} />
              <span className="text-[10px] font-medium">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
