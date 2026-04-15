import { useState } from 'react';
import { ShoppingCart, Plus, Minus, X, MessageCircle, Phone, Clock, MapPin } from 'lucide-react';

const MENU_DATA = {
  "restaurante": "Lidia",
  "subtitulo": "Anticucheria Artesanal",
  "telefono_pedidos_reservas": ["926 685 846", "972 615 646"],
  "horario": "Lun - Dom: 5:00 PM - 11:00 PM",
  "direccion": "Ventanilla, Callao",
  "menu": {
    "Combinados": [
      { "nombre": "Combinado 1", "descripcion": "2 anticuchos + rachi + pancita + papa + choclo + ensalada", "precio": "S/ 20.00" },
      { "nombre": "Combinado 2", "descripcion": "3 anticuchos + pancita + rachi + papa + choclo + ensalada", "precio": "S/ 25.00" },
      { "nombre": "Combinado Especial", "descripcion": "1 pechuga + 1 anticucho + pancita + rachi + papa + choclo + ensalada", "precio": "S/ 30.00" },
      { "nombre": "Triple", "descripcion": "1 alita + 1 anticucho + rachi + pancita + papa + choclo + ensalada", "precio": "S/ 20.00" },
      { "nombre": "Alita + Anticucho", "descripcion": "papa + choclo + ensalada", "precio": "S/ 14.00" },
      { "nombre": "Porción de Rachi", "descripcion": "papa + choclo + ensalada", "precio": "S/ 22.00" }
    ],
    "Especiales": [
      { "nombre": "Porción de Anticucho", "descripcion": "3 palitos de anticuchos + papa + choclo + ensalada", "precio": "S/ 17.00" },
      { "nombre": "Pechuga", "descripcion": "papa + choclo + ensalada", "precio": "S/ 20.00" },
      { "nombre": "Entrepierna", "descripcion": "papa + choclo + ensalada", "precio": "S/ 17.00" },
      { "nombre": "Mollejitas", "descripcion": "papa + choclo + ensalada", "precio": "S/ 20.00" },
      { "nombre": "Porción de Chorizo", "descripcion": "a las finas hierbas (2 unidades)", "precio": "S/ 12.00" },
      { "nombre": "Guarniciones", "descripcion": "Arroz blanco graneadito, Porción de papas, Porción de ensaladas", "precio": "S/ 2.00 (c/u)" }
    ],
    "Bebidas": [
      { "nombre": "Gelatina", "descripcion": "Vaso refrescante", "precio": "S/ 2.00" },
      { "nombre": "Gaseosas Litro y 1/2", "descripcion": "Inca Kola / Coca Cola", "precio": "S/ 8.00" },
      { "nombre": "Gaseosas Litro", "descripcion": "Inca Kola / Coca Cola", "precio": "S/ 6.00" },
      { "nombre": "Gaseosas Gordita", "descripcion": "Inca Kola / Coca Cola", "precio": "S/ 4.00" },
      { "nombre": "Gaseosas Personal", "descripcion": "Inca Kola / Coca Cola", "precio": "S/ 2.00" },
      { "nombre": "Cerveza Pilsen", "descripcion": "Pilsen Callao 630ml", "precio": "S/ 8.00" },
      { "nombre": "Cerveza Cuzqueña Trigo", "descripcion": "Cuzqueña Trigo 310ml", "precio": "S/ 9.00" },
      { "nombre": "Cerveza Cuzqueña Negra", "descripcion": "Cuzqueña Negra 310ml", "precio": "S/ 9.00" },
      { "nombre": "Vino Semiseco Magdalena", "descripcion": "Santiago Queirolo", "precio": "S/ 25.00" },
      { "nombre": "Vino Tinto Seco Malbec", "descripcion": "Santiago Queirolo", "precio": "S/ 28.00" },
      { "nombre": "Limonada 1 Lt.", "descripcion": "Helada o sin helar natural", "precio": "S/ 10.00" },
      { "nombre": "Maracuya 1 Lt.", "descripcion": "Helada o sin helar natural", "precio": "S/ 12.00" },
      { "nombre": "Chicha Morada 1 Lt.", "descripcion": "Helada o sin helar maíz morado", "precio": "S/ 10.00" },
      { "nombre": "Infusiones", "descripcion": "Té, Anis, Manzanilla", "precio": "S/ 2.00" },
      { "nombre": "Café", "descripcion": "Filtrado premium", "precio": "S/ 3.00" }
    ]
  }
};

interface MenuItem {
  nombre: string;
  descripcion: string;
  precio: string;
}

interface CartItem extends MenuItem {
  cantidad: number;
  precioNumerico: number;
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const parsePrice = (priceStr: string) => {
    const match = priceStr.match(/[\d.]+/);
    return match ? parseFloat(match[0]) : 0;
  };

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.nombre === item.nombre);
      if (existing) {
        return prev.map(i => i.nombre === item.nombre ? { ...i, cantidad: i.cantidad + 1 } : i);
      }
      return [...prev, { ...item, cantidad: 1, precioNumerico: parsePrice(item.precio) }];
    });
  };

  const removeFromCart = (nombre: string) => {
    setCart(prev => {
      const existing = prev.find(i => i.nombre === nombre);
      if (existing && existing.cantidad > 1) {
        return prev.map(i => i.nombre === nombre ? { ...i, cantidad: i.cantidad - 1 } : i);
      }
      return prev.filter(i => i.nombre !== nombre);
    });
  };

  const totalItems = cart.reduce((sum, item) => sum + item.cantidad, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.precioNumerico * item.cantidad), 0);

  const generateWhatsAppLink = () => {
    const phone = "51" + MENU_DATA.telefono_pedidos_reservas[0].replace(/\s/g, '');
    let text = `Hola *Anticuchería Lidia*, me gustaría hacer el siguiente pedido:\n\n`;
    
    cart.forEach(item => {
      const subtotal = item.precioNumerico * item.cantidad;
      text += `▪️ ${item.cantidad}x ${item.nombre} (S/ ${subtotal.toFixed(2)})\n`;
    });
    
    text += `\n*Total a pagar: S/ ${totalPrice.toFixed(2)}*`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="min-h-screen bg-[#0c0a09] text-stone-100 font-sans pb-32 flex flex-col selection:bg-brand-yellow selection:text-black">
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center p-6 text-center overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center animate-subtle-zoom opacity-10"></div>
        <div className="absolute inset-0 hero-gradient"></div>

        <div className="relative z-10 animate-fade-in flex flex-col items-center max-w-4xl mx-auto">
          <div className="mb-12 w-40 h-40 md:w-56 md:h-56 rounded-full border border-brand-yellow/30 p-2 shadow-[0_0_80px_rgba(245,158,11,0.15)] animate-float">
            <div className="w-full h-full rounded-full border border-brand-yellow/50 p-1">
              <img 
                src="/logo.jpeg" 
                alt="Lidia Logo" 
                className="w-full h-full object-cover rounded-full shadow-2xl"
              />
            </div>
          </div>
          
          <span className="text-brand-yellow uppercase tracking-[0.4em] text-sm font-bold mb-4 opacity-80 font-sans">Bienvenidos a</span>
          <h1 className="text-8xl md:text-[10rem] font-serif font-black text-gold uppercase tracking-tighter leading-[0.8]">
            {MENU_DATA.restaurante}
          </h1>
          <p className="text-3xl md:text-5xl font-script text-white/90 -mt-2 md:-mt-4 ml-12 md:ml-32 transform -rotate-2">
            {MENU_DATA.subtitulo}
          </p>
          
          <div className="mt-16 flex flex-wrap justify-center gap-8 text-xs md:text-sm tracking-widest uppercase font-bold opacity-60">
            <div className="flex items-center gap-2 group transition-opacity hover:opacity-100">
              <Clock size={16} className="text-brand-yellow" />
              <span>{MENU_DATA.horario}</span>
            </div>
            <div className="flex items-center gap-2 group transition-opacity hover:opacity-100">
              <MapPin size={16} className="text-brand-yellow" />
              <span>{MENU_DATA.direccion}</span>
            </div>
          </div>

          <button 
            onClick={() => {
              document.getElementById('menu-content')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="mt-16 group relative"
          >
            <div className="absolute inset-0 bg-brand-yellow blur-xl opacity-20 group-hover:opacity-40 transition-opacity rounded-full"></div>
            <div className="relative bg-white text-black px-12 py-5 rounded-full font-black uppercase tracking-widest hover:bg-brand-yellow transition-all duration-500 transform hover:scale-105 active:scale-95 shadow-2xl">
              Explorar Carta
            </div>
          </button>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-30">
          <div className="w-px h-12 bg-gradient-to-b from-transparent via-stone-400 to-transparent"></div>
        </div>
      </section>

      {/* Main Menu content */}
      <main id="menu-content" className="max-w-7xl mx-auto w-full p-6 md:p-12 space-y-32">
        {Object.entries(MENU_DATA.menu).map(([category, items], catIdx) => (
          <section key={category} className="animate-fade-in" style={{ animationDelay: `${catIdx * 0.2}s` }}>
            <div className="flex flex-col items-center mb-16 space-y-4">
              <h2 className="text-5xl md:text-8xl font-serif font-black uppercase text-gold tracking-tighter text-center">
                {category}
              </h2>
              <div className="h-0.5 w-24 bg-brand-yellow/30"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {items.map((item, idx) => (
                <div 
                  key={idx} 
                  className="group relative glass p-8 rounded-3xl card-hover flex flex-col justify-between min-h-[220px]"
                >
                  <div>
                    <div className="flex justify-between items-start gap-4 mb-4">
                      <h3 className="text-2xl font-black group-hover:text-brand-yellow transition-colors leading-tight font-serif uppercase tracking-tight">
                        {item.nombre}
                      </h3>
                      <div className="text-brand-yellow font-black text-xl whitespace-nowrap font-serif">
                        {item.precio}
                      </div>
                    </div>
                    
                    <p className="text-stone-400 text-sm leading-relaxed mb-8 opacity-80 group-hover:opacity-100 transition-opacity">
                      {item.descripcion}
                    </p>
                  </div>
                  
                  <div className="flex justify-end mt-4">
                    <button 
                      onClick={() => addToCart(item)}
                      className="w-12 h-12 bg-stone-900 border border-stone-800 rounded-full flex items-center justify-center hover:bg-brand-yellow hover:text-black hover:border-brand-yellow transition-all group-hover:scale-110 shadow-lg"
                      aria-label={`Añadir ${item.nombre}`}
                    >
                      <Plus size={24} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>

      {/* Footer Info */}
      <footer className="max-w-7xl mx-auto w-full p-12 mt-20 border-t border-stone-900 text-center space-y-4">
        <p className="font-serif text-2xl text-brand-yellow italic">"El sabor tradicional que te encanta"</p>
        <div className="text-stone-500 text-sm">
          &copy; {new Date().getFullYear()} Anticuchería Lidia. Todos los derechos reservados.
        </div>
      </footer>

      {/* Floating Cart Button */}
      {totalItems > 0 && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 w-[90%] max-w-lg">
          <button 
            onClick={() => setIsCartOpen(true)}
            className="w-full bg-brand-yellow text-black px-6 py-4 rounded-full font-black uppercase tracking-widest shadow-2xl flex justify-between items-center transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <span className="flex items-center gap-3">
              <ShoppingCart size={20} />
              ({totalItems}) {totalItems === 1 ? 'Producto' : 'Productos'}
            </span>
            <span className="text-sm">
              Ver Pedido • S/ {totalPrice.toFixed(2)}
            </span>
          </button>
        </div>
      )}

      {/* Cart Modal */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-3xl z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-[#0c0a09] border border-stone-800 rounded-[2rem] shadow-[0_40px_100px_rgba(0,0,0,0.8)] w-full max-w-md flex flex-col max-h-[90vh] overflow-hidden">
            
            <div className="p-8 border-b border-stone-800/50 flex justify-between items-center bg-stone-900/20">
              <div>
                <h4 className="text-brand-yellow text-[0.6rem] uppercase tracking-[0.3em] font-black mb-1 opacity-60">Tu Selección</h4>
                <p className="text-3xl font-serif font-black uppercase text-gold leading-none">Mi Pedido</p>
              </div>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="w-12 h-12 border border-stone-800 rounded-full flex items-center justify-center hover:bg-stone-800 transition-all hover:rotate-90"
                aria-label="Cerrar"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-8 overflow-y-auto flex-1 space-y-8 custom-scrollbar">
              {cart.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center gap-6 group">
                  <div className="flex-1">
                    <p className="font-serif font-black text-xl uppercase tracking-tight group-hover:text-brand-yellow transition-colors">{item.nombre}</p>
                    <p className="text-stone-500 text-sm font-medium tracking-wide">S/ {item.precioNumerico.toFixed(2)} c/u</p>
                  </div>
                  <div className="flex items-center gap-5 bg-stone-900/50 rounded-full px-3 py-1.5 border border-stone-800">
                    <button onClick={() => removeFromCart(item.nombre)} className="w-8 h-8 flex items-center justify-center hover:bg-stone-800 rounded-full transition-colors"><Minus size={14} /></button>
                    <span className="font-black text-lg min-w-[24px] text-center font-serif">{item.cantidad}</span>
                    <button onClick={() => addToCart(item)} className="w-8 h-8 flex items-center justify-center hover:bg-stone-800 rounded-full text-brand-yellow transition-colors"><Plus size={14} /></button>
                  </div>
                </div>
              ))}
              {cart.length === 0 && (
                <div className="text-center py-20 opacity-30">
                  <ShoppingCart size={48} className="mx-auto mb-4" />
                  <p className="font-serif italic text-xl">Tu carrito está vacío</p>
                </div>
              )}
            </div>

            <div className="p-10 border-t border-stone-800/50 space-y-8 bg-stone-900/10">
              <div className="flex justify-between items-end">
                <span className="text-stone-500 uppercase tracking-[0.2em] text-[0.7rem] font-black">Total estimado</span>
                <span className="text-5xl font-serif font-black text-gold leading-none">S/ {totalPrice.toFixed(2)}</span>
              </div>
              <a 
                href={generateWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-6 rounded-2xl font-black text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-4 transition-all shadow-[0_10px_30px_rgba(37,211,102,0.2)] hover:shadow-[0_15px_40px_rgba(37,211,102,0.4)] hover:-translate-y-1"
              >
                <MessageCircle size={22} className="group-hover:scale-110 transition-transform" />
                Confirmar Pedido
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
