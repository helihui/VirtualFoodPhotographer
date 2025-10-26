import React, { useState } from 'react';
import { Dish } from '../types';
import Spinner from './Spinner';

interface ImageEditorModalProps {
    dish: Dish | null;
    onClose: () => void;
    onEdit: (dish: Dish, prompt: string) => void;
    onReset: (dish: Dish) => void;
}

const ImageEditorModal: React.FC<ImageEditorModalProps> = ({ dish, onClose, onEdit, onReset }) => {
    const [prompt, setPrompt] = useState('');

    if (!dish) return null;

    const handleEdit = () => {
        if (prompt.trim()) {
            onEdit(dish, prompt);
        }
    };
    
    const handleReset = () => {
        setPrompt('');
        onReset(dish);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-gray-800 rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                <div className="p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-2xl font-bold text-white">{dish.name}</h2>
                        <button onClick={onClose} className="text-gray-400 hover:text-white">&times;</button>
                    </div>

                    <div className="relative aspect-w-16 aspect-h-9 bg-black rounded-lg mb-4 flex items-center justify-center">
                        <img src={dish.imageUrl} alt={dish.name} className="max-h-[60vh] object-contain" />
                        {dish.isEditing && (
                            <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
                                <Spinner message="应用编辑中..." size="lg" />
                            </div>
                        )}
                    </div>

                    <div className="space-y-4">
                        <div className="flex flex-col md:flex-row gap-2">
                            <input
                                type="text"
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="例如：'在上面加一小枝迷迭香'或'让背景变暗'"
                                className="flex-grow p-3 bg-gray-700 border-2 border-gray-600 rounded-lg text-gray-200 focus:ring-2 focus:ring-brand-secondary focus:border-brand-secondary transition"
                                disabled={dish.isEditing}
                            />
                            <button
                                onClick={handleEdit}
                                disabled={!prompt.trim() || dish.isEditing}
                                className="px-6 py-3 bg-brand-secondary text-brand-dark font-bold rounded-lg hover:bg-yellow-400 transition disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                重新生成
                            </button>
                        </div>
                        <div className="flex justify-end">
                            <button
                                onClick={handleReset}
                                disabled={dish.imageUrl === dish.originalImageUrl || dish.isEditing}
                                className="text-sm text-gray-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                重置为原始图片
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ImageEditorModal;