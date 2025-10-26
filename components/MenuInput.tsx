import React from 'react';

interface MenuInputProps {
    menuText: string;
    setMenuText: (text: string) => void;
    disabled: boolean;
}

const MenuInput: React.FC<MenuInputProps> = ({ menuText, setMenuText, disabled }) => {
    return (
        <div className="w-full">
            <label htmlFor="menu-input" className="block text-lg font-medium text-gray-300 mb-2">
                1. 粘贴您的菜单
            </label>
            <textarea
                id="menu-input"
                value={menuText}
                onChange={(e) => setMenuText(e.target.value)}
                placeholder="例如：
玛格丽特披萨 - 经典披萨，配以番茄酱、马苏里拉奶酪和新鲜罗勒。
培根蛋酱意面 - 意大利面配鸡蛋、奶酪、意式烟肉和胡椒。"
                className="w-full h-48 p-4 bg-gray-800 border-2 border-gray-600 rounded-lg text-gray-200 focus:ring-2 focus:ring-brand-secondary focus:border-brand-secondary transition duration-200 disabled:opacity-50"
                disabled={disabled}
            />
        </div>
    );
};

export default MenuInput;