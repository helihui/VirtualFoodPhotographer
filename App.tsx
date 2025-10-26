import React, { useState, useCallback } from 'react';
import { Dish, Style } from './types';
import { parseMenu, generateFoodImage, editImage } from './services/geminiService';
import Header from './components/Header';
import MenuInput from './components/MenuInput';
import StyleSelector from './components/StyleSelector';
import ImageGallery from './components/ImageGallery';
import ImageEditorModal from './components/ImageEditorModal';
import Spinner from './components/Spinner';

const App: React.FC = () => {
    const [menuText, setMenuText] = useState('');
    const [selectedStyle, setSelectedStyle] = useState<Style>('明亮/现代');
    const [dishes, setDishes] = useState<Dish[]>([]);
    const [isProcessing, setIsProcessing] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [editingDish, setEditingDish] = useState<Dish | null>(null);

    const handleGeneratePhotos = useCallback(async () => {
        if (!menuText.trim()) {
            setError('请先粘贴您的菜单。');
            return;
        }
        setIsProcessing(true);
        setError(null);
        setDishes([]);

        try {
            const parsedDishes = await parseMenu(menuText);
            const initialDishes: Dish[] = parsedDishes.map(d => ({
                ...d,
                id: crypto.randomUUID(),
                isGenerating: true,
                isEditing: false,
            }));
            setDishes(initialDishes);

            await Promise.all(
                initialDishes.map(async (dish) => {
                    try {
                        const imageUrl = await generateFoodImage(dish.name, dish.description, selectedStyle);
                        setDishes(prev => prev.map(d => 
                            d.id === dish.id ? { ...d, imageUrl, originalImageUrl: imageUrl, isGenerating: false } : d
                        ));
                    } catch (e) {
                         console.error(`Failed to generate image for ${dish.name}`, e);
                         setDishes(prev => prev.map(d => 
                            d.id === dish.id ? { ...d, isGenerating: false } : d
                        ));
                    }
                })
            );

        } catch (err: any) {
            setError(err.message || '发生意外错误。');
            setDishes([]);
        } finally {
            setIsProcessing(false);
        }
    }, [menuText, selectedStyle]);
    
    const handleEditImage = async (dish: Dish, prompt: string) => {
        if (!dish.originalImageUrl) return;

        setDishes(prev => prev.map(d => d.id === dish.id ? { ...d, isEditing: true } : d));
        setEditingDish(prev => prev ? { ...prev, isEditing: true } : null);

        try {
            const [header, base64Data] = dish.originalImageUrl.split(',');
            const mimeType = header.match(/:(.*?);/)?.[1] || 'image/jpeg';

            const newImageUrl = await editImage(base64Data, mimeType, prompt);
            
            const update = (d: Dish) => d.id === dish.id ? { ...d, imageUrl: newImageUrl, isEditing: false } : d;
            setDishes(prev => prev.map(update));
            setEditingDish(prev => prev ? update(prev) : null);

        } catch (err: any) {
            setError(err.message || "编辑图片失败。");
            const update = (d: Dish) => d.id === dish.id ? { ...d, isEditing: false } : d;
            setDishes(prev => prev.map(update));
            setEditingDish(prev => prev ? update(prev) : null);
        }
    };
    
    const handleResetImage = (dishToReset: Dish) => {
        const update = (d: Dish) => d.id === dishToReset.id ? { ...d, imageUrl: d.originalImageUrl } : d;
        setDishes(prev => prev.map(update));
        setEditingDish(prev => prev ? update(prev) : null);
    };

    return (
        <div className="min-h-screen bg-brand-dark font-sans">
            <Header />
            <main className="container mx-auto p-4 md:p-8">
                <div className="bg-gray-900 p-6 rounded-lg shadow-xl space-y-8">
                    <div className="max-w-3xl mx-auto text-center">
                         <h2 className="text-3xl font-bold text-white mb-2">秒速生成令人惊叹的美食照片</h2>
                         <p className="text-gray-400">将您的菜单变成杰作。我们的 AI 会根据您的品牌美学生成专业品质的照片。</p>
                    </div>
                    <MenuInput menuText={menuText} setMenuText={setMenuText} disabled={isProcessing} />
                    <StyleSelector selectedStyle={selectedStyle} setSelectedStyle={setSelectedStyle} disabled={isProcessing} />
                    
                    {error && <div className="text-red-400 bg-red-900/50 p-3 rounded-lg text-center">{error}</div>}

                    <div className="text-center">
                        <button
                            onClick={handleGeneratePhotos}
                            disabled={isProcessing || dishes.some(d => d.isGenerating)}
                            className="bg-brand-secondary text-brand-dark font-bold py-3 px-8 rounded-lg text-lg hover:bg-yellow-400 transition transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isProcessing ? '处理菜单中...' : '生成照片'}
                        </button>
                    </div>
                </div>

                <div className="mt-12">
                     {dishes.some(d => d.isGenerating) && !isProcessing && (
                         <div className="flex justify-center items-center gap-4 mb-6">
                            <Spinner />
                            <p className="text-lg text-gray-300">正在生成您的照片，请稍候...</p>
                         </div>
                     )}
                    <ImageGallery dishes={dishes} onImageClick={setEditingDish} />
                </div>
            </main>
            <ImageEditorModal 
                dish={editingDish}
                onClose={() => setEditingDish(null)}
                onEdit={handleEditImage}
                onReset={handleResetImage}
            />
        </div>
    );
};

export default App;