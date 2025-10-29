import { Construction, Lightbulb, Palmtree, MoreHorizontal } from 'lucide-react';
import { Button } from './ui/button';

interface CategorySelectorProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

const categories = [
  { id: 'sidewalk', label: 'Sidewalk', icon: Construction, bgColor: '#FFC9C9', textColor: '#DC2626' },
  { id: 'streetlight', label: 'Street Light', icon: Lightbulb, bgColor: '#FFE4B5', textColor: '#D97706' },
  { id: 'playground', label: 'Playground', icon: Palmtree, bgColor: '#B5DEFF', textColor: '#2563EB' },
  { id: 'other', label: 'Other', icon: MoreHorizontal, bgColor: '#E0CFFC', textColor: '#7C3AED' },
];

export function CategorySelector({ selectedCategory, onSelectCategory }: CategorySelectorProps) {
  return (
    <div className="space-y-3">
      <label>Issue Category</label>
      <div className="grid grid-cols-2 gap-3">
        {categories.map((category) => {
          const Icon = category.icon;
          const isSelected = selectedCategory === category.id;
          
          return (
            <Button
              key={category.id}
              onClick={() => onSelectCategory(category.id)}
              variant="outline"
              className={`
                h-auto py-4 px-4 flex flex-col items-center gap-2 transition-all duration-200
                ${isSelected 
                  ? 'border-2' 
                  : 'hover:border-muted-foreground/30'
                }
              `}
              style={isSelected ? {
                backgroundColor: category.bgColor,
                borderColor: category.textColor,
                color: category.textColor
              } : {}}
            >
              <Icon className="w-6 h-6" />
              <span>{category.label}</span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
