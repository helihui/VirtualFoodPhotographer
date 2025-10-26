import { GoogleGenAI, Type, Modality } from "@google/genai";
import { Dish, Style } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const stylePrompts: Record<Style, string> = {
    '乡村/深色': "The style is dark and moody, with rustic elements like a distressed wooden table, dark linen, and dramatic, low-key side lighting. Shot on a high-end DSLR camera with a prime lens for a shallow depth of field. Hyperrealistic, detailed, appetizing, professional food photography.",
    '明亮/现代': "The style is bright, clean, and modern, with a minimalist white or light grey background, crisp, even lighting, and simple, elegant plating. Shot on a high-end DSLR camera. Hyperrealistic, detailed, appetizing, professional food photography.",
    '社交媒体': "A vibrant and colorful top-down flat-lay shot, perfectly arranged for social media. Includes trendy props and a clean, appealing composition. Looks delicious and shareable. Hyperrealistic, detailed, professional food photography."
};

export const parseMenu = async (menuText: string): Promise<Omit<Dish, 'id' | 'imageUrl' | 'originalImageUrl' | 'isGenerating' | 'isEditing'>[]> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `请将以下餐厅菜单文本解析为JSON对象数组。每个对象应包含'name'和'description'两个键。请忽略价格、分类和任何非菜品项目。菜单如下：\n\n${menuText}`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            name: { type: Type.STRING },
                            description: { type: Type.STRING },
                        },
                        required: ["name", "description"],
                    },
                },
            },
        });
        const jsonStr = response.text.trim();
        const parsedDishes = JSON.parse(jsonStr);
        return parsedDishes;
    } catch (error) {
        console.error("Error parsing menu:", error);
        throw new Error("解析菜单失败。请检查格式并重试。");
    }
};

export const generateFoodImage = async (dishName: string, dishDescription: string, style: Style): Promise<string> => {
    const stylePrompt = stylePrompts[style];
    const fullPrompt = `Dish: ${dishName}. Description: ${dishDescription}. ${stylePrompt}`;

    try {
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: fullPrompt,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/jpeg',
                aspectRatio: '4:3',
            },
        });
        const base64ImageBytes = response.generatedImages[0].image.imageBytes;
        return `data:image/jpeg;base64,${base64ImageBytes}`;
    } catch (error) {
        console.error("Error generating image:", error);
        throw new Error(`为 ${dishName} 生成图片失败。`);
    }
};

export const editImage = async (base64ImageData: string, mimeType: string, prompt: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [
                    {
                        inlineData: {
                            data: base64ImageData,
                            mimeType: mimeType,
                        },
                    },
                    {
                        text: prompt,
                    },
                ],
            },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });

        const part = response.candidates?.[0]?.content?.parts?.[0];
        if (part && part.inlineData) {
            const newBase64ImageBytes: string = part.inlineData.data;
            return `data:${part.inlineData.mimeType};base64,${newBase64ImageBytes}`;
        }
        throw new Error("编辑请求未返回任何图片。");
    } catch (error) {
        console.error("Error editing image:", error);
        throw new Error("编辑图片失败。");
    }
};