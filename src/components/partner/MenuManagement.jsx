import React, { useState, useEffect } from 'react';
import CategoryManager from './CategoryManager';
import MenuItem from './MenuItem';
import AddItemModal from './AddItemModal';
import { usePartnerAuth } from '../../hooks/usePartnerAuth';
import './MenuManagement.css';

const MenuManagement = () => {
  const { partner, checkApprovalStatus } = usePartnerAuth();
  const [approvalChecked, setApprovalChecked] = useState(false);

  // Check approval status on component mount
  useEffect(() => {
    const checkStatus = async () => {
      if (partner?.status === 'pending') {
        await checkApprovalStatus();
      }
      setApprovalChecked(true);
    };
    
    checkStatus();
  }, [partner, checkApprovalStatus]);

  const [categories, setCategories] = useState([
    { id: 1, name: 'Starters', items: [] },
    { id: 2, name: 'Main Course', items: [] },
    { id: 3, name: 'Desserts', items: [] },
    { id: 4, name: 'Beverages', items: [] }
  ]);

  const [activeCategory, setActiveCategory] = useState(1);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const mockItems = {
    1: [
      { id: 101, name: 'Spring Rolls', price: 5.99, description: 'Crispy vegetable spring rolls', image: '', isAvailable: true },
      { id: 102, name: 'Chicken Wings', price: 7.99, description: 'Spicy chicken wings', image: '', isAvailable: true }
    ],
    2: [
      { id: 201, name: 'Butter Chicken', price: 12.99, description: 'Creamy butter chicken', image: '', isAvailable: true }
    ],
    3: [
      { id: 301, name: 'Chocolate Cake', price: 6.99, description: 'Rich chocolate cake', image: '', isAvailable: true }
    ],
    4: [
      { id: 401, name: 'Mango Lassi', price: 3.99, description: 'Refreshing yogurt drink', image: '', isAvailable: true }
    ]
  };

  const [menuItems, setMenuItems] = useState(mockItems);

  const addMenuItem = (newItem) => {
    setMenuItems(prev => ({
      ...prev,
      [activeCategory]: [...(prev[activeCategory] || []), { ...newItem, id: Date.now() }]
    }));
  };

  const updateMenuItem = (itemId, updates) => {
    setMenuItems(prev => ({
      ...prev,
      [activeCategory]: prev[activeCategory].map(item => 
        item.id === itemId ? { ...item, ...updates } : item
      )
    }));
  };

  const deleteMenuItem = (itemId) => {
    setMenuItems(prev => ({
      ...prev,
      [activeCategory]: prev[activeCategory].filter(item => item.id !== itemId)
    }));
  };

  // Show loading while checking approval status
  if (!approvalChecked) {
    return (
      <div className="text-center py-16">
        <div className="loader mb-4"></div>
        <p>Checking account status...</p>
      </div>
    );
  }

  // Show approval pending message
  if (!partner || partner.status !== 'active') {
    return (
      <div className="text-center py-16">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 max-w-md mx-auto">
          <div className="text-yellow-600 text-4xl mb-4">⏳</div>
          <h2 className="text-xl font-semibold text-yellow-800 mb-2">
            Account Pending Approval
          </h2>
          <p className="text-yellow-700 mb-4">
            Your restaurant account is waiting for admin approval. You'll be able to manage your menu once your account is approved.
          </p>
          <div className="text-sm text-yellow-600">
            <p>Restaurant: <strong>{partner?.name}</strong></p>
            <p>Status: <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded">Pending Approval</span></p>
          </div>
          <button 
            onClick={() => window.location.reload()}
            className="mt-4 bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
          >
            Check Approval Status
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="menu-management bg-white p-4 rounded-lg shadow">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold">Menu Management</h2>
          <p className="text-green-600 text-sm">✓ Your account is approved and active</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Add New Item
        </button>
      </div>

      <CategoryManager 
        categories={categories} 
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        setCategories={setCategories}
      />

      <div className="menu-items mt-6">
        <h3 className="text-lg font-medium mb-4">
          {categories.find(cat => cat.id === activeCategory)?.name} Items
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {menuItems[activeCategory]?.length > 0 ? (
            menuItems[activeCategory].map(item => (
              <MenuItem 
                key={item.id} 
                item={item} 
                onUpdate={updateMenuItem}
                onDelete={deleteMenuItem}
              />
            ))
          ) : (
            <p className="text-gray-500 col-span-full text-center py-8">
              No items in this category. Add your first item!
            </p>
          )}
        </div>
      </div>

      {isAddModalOpen && (
        <AddItemModal 
          onClose={() => setIsAddModalOpen(false)}
          onSave={addMenuItem}
          categoryId={activeCategory}
        />
      )}
    </div>
  );
};

export default MenuManagement;