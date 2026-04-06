"use client";

import { ShoppingBag, X, Minus, Plus, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Cart({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]"
          />
          
          {/* Cart Drawer */}
          <motion.div 
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-[101] shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-primary/10 flex items-center justify-between">
              <h2 className="font-serif text-2xl">Dein Warenkorb</h2>
              <button onClick={onClose} className="p-2 hover:bg-background rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-6 space-y-6">
              {/* Mock Cart Item */}
              <div className="flex gap-4 group">
                <div className="w-24 h-24 bg-background rounded-xl overflow-hidden flex-shrink-0">
                  <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1610970881699-44a558dc9cc0?q=80&w=200')] bg-cover bg-center" />
                </div>
                <div className="flex-grow space-y-1">
                  <div className="flex justify-between">
                    <h3 className="font-bold">BOOST Starter Kit</h3>
                    <button className="text-foreground/20 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
                  </div>
                  <p className="text-sm text-foreground/40">Erdbeere & Hanf</p>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center border border-primary/10 rounded-full px-2 py-1">
                      <button className="p-1 hover:text-primary"><Minus size={14} /></button>
                      <span className="w-8 text-center text-sm font-bold">1</span>
                      <button className="p-1 hover:text-primary"><Plus size={14} /></button>
                    </div>
                    <span className="font-bold">24,95€</span>
                  </div>
                </div>
              </div>

              {/* Empty state placeholder if needed */}
              {/* <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-40">
                <ShoppingBag size={64} strokeWidth={1} />
                <p className="font-serif text-xl">Dein Warenkorb ist noch leer.</p>
                <button onClick={onClose} className="text-primary font-bold hover:underline">Jetzt shoppen &rarr;</button>
              </div> */}
            </div>

            <div className="p-6 border-t border-primary/10 bg-background/50 space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-foreground/60">Zwischensumme</span>
                  <span className="font-bold">24,95€</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-foreground/60">Versand</span>
                  <span className="font-bold text-secondary">KOSTENLOS</span>
                </div>
                <div className="pt-2 border-t border-primary/5 flex justify-between text-lg font-bold">
                  <span>Gesamt</span>
                  <span>24,95€</span>
                </div>
              </div>
              
              <div className="bg-secondary/10 p-4 rounded-xl text-xs text-center border border-secondary/20">
                🎉 Du hast **kostenlosen Versand** erreicht!
              </div>

              <button className="w-full bg-primary text-white py-4 rounded-full font-bold text-lg hover:bg-opacity-90 transition-all shadow-lg">
                Zur Kasse &rarr;
              </button>
              <button onClick={onClose} className="w-full text-sm font-bold text-foreground/40 hover:text-primary transition-colors py-2">
                Weiter einkaufen
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
