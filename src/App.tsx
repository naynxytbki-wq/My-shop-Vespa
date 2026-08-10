import React, { useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { SearchModal } from './components/SearchModal';
import { TestRideModal } from './components/TestRideModal';
import { INITIAL_CART, VESPA_MODELS } from './data/models';
import { CartItem, VespaModel } from './types';
import { AboutView } from './views/AboutView';
import { CartView } from './views/CartView';
import { HomeView } from './views/HomeView';
import { ModelsView } from './views/ModelsView';
import { ProductDetailView } from './views/ProductDetailView';
import { StudioView } from './views/StudioView';

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'models' | 'detail' | 'cart' | 'studio' | 'about'>('home');
  const [selectedModel, setSelectedModel] = useState<VespaModel>(VESPA_MODELS[0]);
  const [studioColorHex, setStudioColorHex] = useState('#002147');

  // Modals
  const [searchOpen, setSearchOpen] = useState(false);
  const [testRideOpen, setTestRideOpen] = useState(false);
  const [testRidePreselectedModel, setTestRidePreselectedModel] = useState<VespaModel | null>(null);

  // Cart State initialized with initial items
  const [cart, setCart] = useState<CartItem[]>(() => {
    return INITIAL_CART.map((item) => {
      const model = VESPA_MODELS.find((m) => m.id === item.modelId) || VESPA_MODELS[0];
      return {
        model,
        selectedColor: item.selectedColor,
        quantity: item.quantity
      };
    });
  });

  // Cart Handlers
  const handleAddToCart = (model: VespaModel, selectedColor: string = model.colorName, quantity: number = 1) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (c) => c.model.id === model.id && c.selectedColor === selectedColor
      );
      if (existingIdx >= 0) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        return updated;
      }
      return [...prev, { model, selectedColor, quantity }];
    });
  };

  const handleUpdateCartQuantity = (index: number, newQty: number) => {
    setCart((prev) => {
      const updated = [...prev];
      updated[index].quantity = newQty;
      return updated;
    });
  };

  const handleRemoveCartItem = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Model detail view trigger
  const handleSelectModel = (model: VespaModel) => {
    setSelectedModel(model);
    setCurrentView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Open test ride with model option
  const handleOpenTestRide = (model?: VespaModel) => {
    setTestRidePreselectedModel(model || null);
    setTestRideOpen(true);
  };

  // Open 3D Studio Configurator
  const handleOpenStudio = (colorHex: string = '#002147') => {
    setStudioColorHex(colorHex);
    setCurrentView('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f9f9f9] text-[#1a1c1c] font-body selection:bg-[#002147] selection:text-white">
      
      {/* Global Navigation Bar */}
      <Navbar
        currentView={currentView}
        setCurrentView={(view) => setCurrentView(view as any)}
        cart={cart}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenTestRide={() => handleOpenTestRide()}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomeView
            setCurrentView={(view) => setCurrentView(view as any)}
            onSelectModel={handleSelectModel}
            onOpenTestRide={handleOpenTestRide}
          />
        )}

        {currentView === 'models' && (
          <ModelsView
            onSelectModel={handleSelectModel}
            onAddToCart={(model) => handleAddToCart(model)}
            onOpenTestRide={handleOpenTestRide}
          />
        )}

        {currentView === 'detail' && (
          <ProductDetailView
            model={selectedModel}
            onAddToCart={handleAddToCart}
            onOpenTestRide={handleOpenTestRide}
            onSelectModel={handleSelectModel}
            onOpenStudio={handleOpenStudio}
            onBack={() => setCurrentView('models')}
          />
        )}

        {currentView === 'studio' && (
          <StudioView
            initialColorHex={studioColorHex}
            onAddToCart={handleAddToCart}
            onOpenTestRide={handleOpenTestRide}
          />
        )}

        {currentView === 'cart' && (
          <CartView
            cart={cart}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveCartItem}
            onClearCart={handleClearCart}
            onContinueShopping={() => setCurrentView('models')}
          />
        )}

        {currentView === 'about' && (
          <AboutView
            onOpenTestRide={() => handleOpenTestRide()}
            setCurrentView={(view) => setCurrentView(view as any)}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        setCurrentView={(view) => setCurrentView(view as any)}
        onOpenTestRide={() => handleOpenTestRide()}
      />

      {/* Global Modals */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectModel={handleSelectModel}
      />

      <TestRideModal
        isOpen={testRideOpen}
        onClose={() => setTestRideOpen(false)}
        preselectedModel={testRidePreselectedModel}
      />

    </div>
  );
}
