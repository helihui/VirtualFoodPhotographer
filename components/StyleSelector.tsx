import React from 'react';
import { Style } from '../types';

interface StyleSelectorProps {
    selectedStyle: Style;
    setSelectedStyle: (style: Style) => void;
    disabled: boolean;
}

const styles: { name: Style; description: string }[] = [
    { name: '乡村/深色', description: '忧郁、戏剧性的灯光，带有木质和亚麻纹理。' },
    { name: '明亮/现代', description: '干净、简约的美学，光线明亮均匀。' },
    { name: '社交媒体', description: '充满活力、自上而下的平铺拍摄，非常适合分享。' },
];

const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyle, setSelectedStyle, disabled }) => {
    return (
        <div className="w-full">
            <label className="block text-lg font-medium text-gray-300 mb-2">
                2. 选择一种风格
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {styles.map((style) => (
                    <button
                        key={style.name}
                        onClick={() => setSelectedStyle(style.name)}
                        disabled={disabled}
                        className={`p-4 border-2 rounded-lg text-left transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${
                            selectedStyle === style.name
                                ? 'bg-brand-secondary border-brand-secondary text-brand-dark'
                                : 'bg-gray-800 border-gray-600 hover:border-brand-secondary'
                        }`}
                    >
                        <h3 className="font-bold text-md">{style.name}</h3>
                        <p className="text-sm opacity-80">{style.description}</p>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default StyleSelector;