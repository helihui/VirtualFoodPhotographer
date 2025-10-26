import React from 'react';
import { Dish } from '../types';
import Spinner from './Spinner';

interface ImageGalleryProps {
    dishes: Dish[];
    onImageClick: (dish: Dish) => void;
}

const ImageGallery: React.FC<ImageGalleryProps> = ({ dishes, onImageClick }) => {
    if (dishes.length === 0) {
        return (
            <div className="text-center py-10">
                <p className="text-gray-400">您生成的照片将显示在此处。</p>
            </div>
        );
    }

    return (
        <div className="w-full">
            <h2 className="text-2xl font-bold text-gray-200 mb-6">您的美食画廊</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {dishes.map((dish) => (
                    <div
                        key={dish.id}
                        className="bg-gray-800 rounded-lg overflow-hidden shadow-lg group relative"
                    >
                        <div className="aspect-w-4 aspect-h-3 bg-gray-900 flex items-center justify-center">
                            {dish.isGenerating ? (
                                <Spinner message="创作杰作中..." />
                            ) : dish.imageUrl ? (
                                <img
                                    src={dish.imageUrl}
                                    alt={dish.name}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="text-center p-4 text-red-400">
                                    <p>生成图片失败。</p>
                                </div>
                            )}
                        </div>
                        <div className="p-4">
                            <h3 className="font-bold text-lg text-white truncate">{dish.name}</h3>
                            <p className="text-sm text-gray-400 h-10 overflow-hidden">{dish.description}</p>
                        </div>
                        {dish.imageUrl && !dish.isGenerating && (
                             <div 
                                onClick={() => onImageClick(dish)}
                                className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex items-center justify-center cursor-pointer"
                            >
                                <p className="text-white text-lg font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">编辑照片</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ImageGallery;