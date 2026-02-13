
import React, { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, Globe, MessageSquare, ArrowRight, CheckCircle2, Send, MapPin, Mail, Phone, Sparkles, Star, ShieldCheck, Factory, Sprout, Globe2, Truck, Heart, User, ClipboardList, Settings, LogOut, CreditCard, FileText, Printer, PackageSearch } from 'lucide-react';
import { translations } from './translations';
import { Page, Language, CartItem, Product, Order, Inquiry } from './types';
import { PRODUCTS } from './constants';
import { askSpiceExpert } from './services/gemini';
import { DatabaseService } from './services/db';
import { NotificationService } from './services/notification';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAiOpen, setIsAiOpen] = useState(false);
  
  // Database States
  const [orders, setOrders] = useState<Order[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  
  const [aiMessage, setAiMessage] = useState('');
  const [aiHistory, setAiHistory] = useState<{role: 'user' | 'bot', text: string}[]>([]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [isProcessingInquiry, setIsProcessingInquiry] = useState(false);
  const [lastOrder, setLastOrder] = useState<Order | null>(null);
  const [viewingInvoice, setViewingInvoice] = useState<string | null>(null);

  // Form States
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [checkoutName, setCheckoutName] = useState('');
  const [checkoutEmail, setCheckoutEmail] = useState('');

  const t = translations[lang];
  const isRtl = lang === 'ar';

  useEffect(() => {
    setOrders(DatabaseService.getOrders());
    setInquiries(DatabaseService.getInquiries());
  }, [currentPage]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const toggleWishlist = (id: number) => {
    setWishlist(prev => 
      prev.includes(id) ? prev.filter(wishId => wishId !== id) : [...prev, id]
    );
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    DatabaseService.saveInquiry({
      name: contactName,
      email: contactEmail,
      message: contactMsg
    });
    setContactName('');
    setContactEmail('');
    setContactMsg('');
    alert(t.successOrder);
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessingInquiry(true);
    
    const orderId = DatabaseService.generateId('ORD');
    
    // We pass 0 as total since pricing is hidden in this model
    const tempOrder: any = {
      customerName: checkoutName,
      items: cart,
      total: 0,
      id: orderId
    };

    // 1. Generate Quote/Inquiry Confirmation Document
    const invoiceHtml = await NotificationService.generateInvoice(tempOrder, lang);
    
    // 2. Save everything to DB
    const savedOrder = DatabaseService.saveOrder({
      customerName: checkoutName,
      items: cart,
      total: 0
    }, orderId, invoiceHtml);

    // 3. Notify
    await NotificationService.sendEmail(checkoutEmail, `Your Export Inquiry - ${savedOrder.id}`, invoiceHtml);
    await NotificationService.sendEmail('neemsaigloabal@gmail.com', `New Export Inquiry: ${savedOrder.id}`, `Inquiry for ${cart.length} items.`);

    setIsProcessingInquiry(false);
    setCart([]);
    setLastOrder(savedOrder);
  };

  const handleAiAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiMessage.trim()) return;
    const userMsg = aiMessage;
    setAiMessage('');
    setAiHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsAiLoading(true);
    const response = await askSpiceExpert(userMsg, lang);
    setAiHistory(prev => [...prev, { role: 'bot', text: response || '' }]);
    setIsAiLoading(false);
  };

  const InvoiceModal = ({ html, onClose }: { html: string, onClose: () => void }) => (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-stone-900/60 backdrop-blur-md" onClick={onClose} />
      <div className="relative w-full max-w-4xl bg-white h-[90vh] flex flex-col shadow-2xl overflow-hidden rounded-lg">
        <div className="flex justify-between items-center p-6 border-b bg-stone-50">
          <div className="flex items-center gap-3">
            <FileText className="gold-accent" />
            <h2 className="text-xl font-serif text-stone-900">Inquiry Document</h2>
          </div>
          <div className="flex gap-4">
            <button onClick={() => window.print()} className="p-2 text-stone-400 hover:text-stone-900 transition-colors"><Printer size={20} /></button>
            <button onClick={onClose} className="p-2 text-stone-400 hover:text-stone-900 transition-colors"><X size={24} /></button>
          </div>
        </div>
        <div className="flex-grow overflow-y-auto p-4 md:p-10 bg-stone-100">
          <div 
            className="bg-white mx-auto shadow-sm p-8 md:p-12 min-h-full font-serif text-stone-900"
            dangerouslySetInnerHTML={{ __html: html }} 
          />
        </div>
      </div>
    </div>
  );

  const SuccessScreen = () => (
    <div className="fixed inset-0 z-[105] bg-stone-900/80 backdrop-blur-xl flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white p-12 text-center shadow-2xl border-t-4 border-[#C5A059]">
        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-8">
          <CheckCircle2 size={40} className="text-green-500" />
        </div>
        <h2 className="text-3xl font-serif mb-4 text-stone-900">Inquiry Submitted</h2>
        <p className="text-stone-500 mb-10 font-serif italic text-sm leading-relaxed">Your export request #{lastOrder?.id} has been recorded. Our botanical specialists will provide a custom quote shortly.</p>
        <div className="space-y-4">
          <button 
            onClick={() => setViewingInvoice(lastOrder?.invoiceHtml || 'No content available.')}
            className="w-full bg-[#4A0404] text-white py-4 text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-3"
          >
            <FileText size={16} /> View Inquiry Summary
          </button>
          <button 
            onClick={() => { setLastOrder(null); setCurrentPage('home'); }}
            className="w-full border border-stone-200 text-stone-500 py-4 text-[10px] font-bold uppercase tracking-widest hover:bg-stone-50"
          >
            Return to Home
          </button>
        </div>
      </div>
    </div>
  );

  const Navbar = () => (
    <nav className={`fixed top-0 w-full z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-stone-100 ${isRtl ? 'rtl' : ''}`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="cursor-pointer group flex items-center gap-2" onClick={() => setCurrentPage('home')}>
          <img src="https://i.ibb.co/ynYytPnm/img1-removebg-preview.png" alt="NSG Logo" className="h-12 w-auto" />
          <span className="hidden md:block text-[10px] font-brand font-bold tracking-[0.2em] text-stone-900 uppercase">Neem Sai Global</span>
        </div>
        <div className="hidden md:flex items-center gap-10 text-stone-500 font-medium uppercase text-[10px] tracking-[0.2em]">
          <button onClick={() => setCurrentPage('home')} className={`hover:text-[#4A0404] transition-colors ${currentPage === 'home' ? 'text-[#4A0404]' : ''}`}>{t.navHome}</button>
          <button onClick={() => setCurrentPage('shop')} className={`hover:text-[#4A0404] transition-colors ${currentPage === 'shop' ? 'text-[#4A0404]' : ''}`}>{t.navShop}</button>
          <button onClick={() => setCurrentPage('about')} className={`hover:text-[#4A0404] transition-colors ${currentPage === 'about' ? 'text-[#4A0404]' : ''}`}>{t.navAbout}</button>
          <button onClick={() => setCurrentPage('contact')} className={`hover:text-[#4A0404] transition-colors ${currentPage === 'contact' ? 'text-[#4A0404]' : ''}`}>{t.navContact}</button>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} className="text-stone-400 hover:text-stone-900 transition-colors text-[10px] font-bold tracking-widest uppercase px-2">{lang === 'en' ? 'العربية' : 'English'}</button>
          <button onClick={() => setIsCartOpen(true)} className="relative p-2 text-stone-800 hover:scale-110 transition-transform">
            <PackageSearch size={22} />
            {cart.length > 0 && <span className="absolute top-0 right-0 bg-[#4A0404] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-sm">{cart.length}</span>}
          </button>
        </div>
      </div>
    </nav>
  );

  return (
    <div className={`min-h-screen flex flex-col selection:bg-stone-200 selection:text-stone-900 ${isRtl ? 'rtl' : ''}`}>
      <Navbar />

      {/* Global Overlays */}
      {viewingInvoice && <InvoiceModal html={viewingInvoice} onClose={() => setViewingInvoice(null)} />}
      {lastOrder && <SuccessScreen />}
      
      {isProcessingInquiry && (
        <div className="fixed inset-0 z-[100] bg-white/80 backdrop-blur-md flex flex-col items-center justify-center">
          <div className="w-16 h-16 border-4 border-[#C5A059] border-t-[#4A0404] rounded-full animate-spin mb-6" />
          <h2 className="text-xl font-serif text-stone-900 animate-pulse">Recording Export Request...</h2>
        </div>
      )}

      <main className="flex-grow">
        {currentPage === 'home' && (
          <div>
            <section className="relative h-screen flex items-center">
              <div className="absolute inset-0">
                <img src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1920&q=80" className="w-full h-full object-cover grayscale-[0.3]" />
                <div className="absolute inset-0 bg-stone-900/50 backdrop-blur-[1px]" />
              </div>
              <div className="relative max-w-7xl mx-auto px-6 w-full text-white text-center">
                <div className="inline-block mb-10 transform scale-150 filter drop-shadow-2xl"><img src="https://i.ibb.co/ynYytPnm/img1-removebg-preview.png" className="h-24 w-auto mx-auto" /></div>
                <h1 className="text-6xl md:text-8xl font-serif mb-8 leading-tight">{t.heroTitle}</h1>
                <p className="text-lg md:text-xl mb-12 font-serif italic text-white/80 max-w-2xl mx-auto">{t.heroSubtitle}</p>
                <button onClick={() => setCurrentPage('shop')} className="btn-premium px-10 py-4 text-[11px] font-bold uppercase tracking-[0.3em] flex items-center gap-3 mx-auto shadow-xl">{t.heroCTA} <ArrowRight size={16} /></button>
              </div>
            </section>
            
            <section className="py-24 bg-[#FAF9F6]">
              <div className="max-w-7xl mx-auto px-6">
                <div className="flex justify-between items-end mb-16">
                  <div>
                    <span className="gold-accent text-[10px] uppercase tracking-[0.4em] font-bold mb-2 block">Premium Exports</span>
                    <h2 className="text-4xl font-serif text-stone-900">{t.featuredTitle}</h2>
                  </div>
                  <button onClick={() => setCurrentPage('shop')} className="text-stone-400 hover:text-stone-900 text-[10px] uppercase tracking-widest font-bold pb-1 border-b border-stone-200">Browse Full Boutique</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {PRODUCTS.slice(0, 6).map(product => (
                    <div key={product.id} className="group cursor-pointer">
                      <div className="aspect-[4/5] overflow-hidden mb-6 relative bg-stone-100">
                        <img src={product.image} className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                        <button onClick={(e) => { e.stopPropagation(); addToCart(product); }} className="absolute bottom-6 right-6 w-12 h-12 bg-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 shadow-xl"><MessageSquare size={18} className="gold-accent" /></button>
                      </div>
                      <h3 className="text-xl font-serif text-stone-900 mb-1">{product.name[lang]}</h3>
                      <p className="text-[10px] text-stone-400 uppercase tracking-widest">{product.category}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {currentPage === 'shop' && (
          <div className="pt-40 pb-32 bg-[#FAF9F6]">
            <div className="max-w-7xl mx-auto px-6">
              <header className="mb-20">
                <span className="gold-accent text-[10px] uppercase tracking-[0.5em] font-bold mb-4 block">International Grade</span>
                <h1 className="text-5xl font-serif text-stone-900">{t.navShop}</h1>
              </header>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
                {PRODUCTS.map(product => (
                  <div key={product.id} className="group flex flex-col h-full">
                    <div className="aspect-[4/5] overflow-hidden relative mb-6 bg-stone-100 shadow-sm border border-stone-200">
                      <img src={product.image} className="w-full h-full object-cover transition-all duration-700 grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-105" />
                      <div className="absolute bottom-4 left-4 right-4 flex gap-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                        <button onClick={() => addToCart(product)} className="flex-grow bg-[#4A0404] text-white py-3 text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-2"><Plus size={14} /> {t.addToCart}</button>
                      </div>
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-lg font-serif text-stone-900">{product.name[lang]}</h3>
                      <p className="text-[10px] text-stone-400 uppercase tracking-widest mb-1">{product.category}</p>
                      <p className="text-xs text-stone-500 font-serif italic mb-2 line-clamp-2">{product.description[lang]}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {currentPage === 'about' && (
          <div className="pt-40 pb-32 bg-white">
            <div className="max-w-6xl mx-auto px-6 text-center">
              <span className="gold-accent text-[10px] uppercase tracking-[0.5em] font-bold mb-4 block">Our Commitment</span>
              <h1 className="text-6xl font-serif text-stone-900 mb-16">{t.navAbout}</h1>
              <div className="grid md:grid-cols-2 gap-16 mb-32 text-left">
                <div className="bg-stone-50 p-12 border border-stone-100">
                  <h3 className="text-2xl font-serif mb-6 text-[#4A0404]">{t.missionTitle}</h3>
                  <p className="text-stone-600 font-serif italic text-lg leading-relaxed">{t.missionText}</p>
                </div>
                <div className="bg-[#1A1A1A] text-white p-12 shadow-xl">
                  <h3 className="text-2xl font-serif mb-6 gold-accent">{t.visionTitle}</h3>
                  <p className="text-stone-400 font-serif italic text-lg leading-relaxed">{t.visionText}</p>
                </div>
              </div>
              <div className="text-left py-20 border-t border-stone-100">
                <h3 className="text-3xl font-serif mb-12 text-center text-stone-900">{t.whyUsTitle}</h3>
                <div className="grid md:grid-cols-3 gap-12">
                  {t.whyPoints.map((point, idx) => (
                    <div key={idx} className="group">
                      <div className="w-10 h-10 bg-stone-50 rounded-full flex items-center justify-center mb-6 gold-accent font-serif font-bold border border-stone-100 group-hover:bg-[#4A0404] group-hover:text-white transition-all">0{idx + 1}</div>
                      <h4 className="text-lg font-serif mb-3 text-stone-900">{point.title}</h4>
                      <p className="text-stone-500 text-sm leading-relaxed">{point.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {currentPage === 'contact' && (
          <div className="pt-40 pb-32 bg-[#FAF9F6]">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20">
              <div>
                <h1 className="text-5xl font-serif text-stone-900 mb-10">{t.contactTitle}</h1>
                <p className="text-stone-500 font-serif italic text-lg leading-relaxed mb-8">Have questions about bulk exports or specific terroir requirements? Our specialists are at your disposal.</p>
                <div className="space-y-6">
                  <div className="flex items-center gap-4 text-stone-700">
                    <Mail className="gold-accent" size={20} />
                    <span className="text-sm tracking-wider">neemsaigloabal@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-4 text-stone-700">
                    <Phone className="gold-accent" size={20} />
                    <span className="text-sm tracking-wider">+91 9833613591 / 9833591913</span>
                  </div>
                </div>
              </div>
              <form onSubmit={handleContactSubmit} className="bg-white p-12 border border-stone-100 shadow-sm space-y-6">
                <input type="text" placeholder={t.nameLabel} value={contactName} onChange={(e) => setContactName(e.target.value)} className="w-full bg-stone-50 p-4 font-serif text-sm border-none focus:ring-1 focus:ring-[#C5A059]" required />
                <input type="email" placeholder={t.emailLabel} value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} className="w-full bg-stone-50 p-4 font-serif text-sm border-none focus:ring-1 focus:ring-[#C5A059]" required />
                <textarea rows={4} placeholder={t.messageLabel} value={contactMsg} onChange={(e) => setContactMsg(e.target.value)} className="w-full bg-stone-50 p-4 font-serif text-sm border-none focus:ring-1 focus:ring-[#C5A059]" required />
                <button type="submit" className="btn-premium w-full py-4 uppercase font-bold tracking-widest text-[10px]">{t.sendBtn}</button>
              </form>
            </div>
          </div>
        )}

        {currentPage === 'supplier' && (
          <div className="pt-32 pb-20 bg-stone-50 min-h-screen">
            <div className="max-w-7xl mx-auto px-6">
              <div className="flex justify-between items-center mb-12">
                <h1 className="text-4xl font-serif text-stone-900 flex items-center gap-4"><ClipboardList className="gold-accent" /> Management Console</h1>
                <button onClick={() => setCurrentPage('home')} className="flex items-center gap-2 text-stone-500 hover:text-stone-900 uppercase text-[10px] font-bold tracking-widest"><LogOut size={16} /> Exit</button>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div className="bg-white p-8 rounded-lg shadow-sm border border-stone-200">
                  <h2 className="text-xl font-bold uppercase tracking-widest mb-6 border-b pb-4">Global Inquiries</h2>
                  <div className="space-y-6">
                    {orders.length === 0 ? <p className="text-stone-400 italic">No export requests recorded.</p> : orders.map(order => (
                      <div key={order.id} className="p-6 border border-stone-100 rounded bg-[#FAF9F6]">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <p className="font-bold text-stone-900">{order.customerName}</p>
                            <p className="text-[10px] text-stone-400 uppercase tracking-widest">{order.id} • {new Date(order.timestamp).toLocaleString()}</p>
                          </div>
                          <div className="flex gap-2">
                             {order.invoiceHtml && (
                               <button 
                                onClick={() => setViewingInvoice(order.invoiceHtml!)}
                                className="p-2 bg-white border border-stone-200 text-stone-500 hover:text-[#C5A059] transition-colors rounded shadow-sm"
                               >
                                 <FileText size={18} />
                               </button>
                             )}
                          </div>
                        </div>
                        <ul className="text-xs space-y-1 mb-4 border-t pt-4">
                          {order.items.map((item, idx) => (
                            <li key={idx} className="flex justify-between text-stone-600"><span>{item.name.en} x{item.quantity}</span></li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white p-8 rounded-lg shadow-sm border border-stone-200">
                  <h2 className="text-xl font-bold uppercase tracking-widest mb-6 border-b pb-4">Direct Messages</h2>
                  <div className="space-y-6">
                    {inquiries.length === 0 ? <p className="text-stone-400 italic">No direct messages found.</p> : inquiries.map(inq => (
                      <div key={inq.id} className="p-5 border border-stone-100 rounded bg-white">
                        <div className="flex justify-between items-start mb-3">
                          <div><p className="font-bold text-stone-900">{inq.name}</p><p className="text-xs text-[#C5A059]">{inq.email}</p></div>
                        </div>
                        <p className="text-sm font-serif italic text-stone-600 leading-relaxed bg-white/50 p-3 border rounded">"{inq.message}"</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentPage === 'checkout' && (
          <div className="pt-40 pb-32 bg-[#FAF9F6]">
            <div className="max-w-xl mx-auto px-6 bg-white p-16 shadow-lg border border-stone-100 text-center">
              <h2 className="text-3xl font-serif text-stone-900 mb-6">Inquiry Summary</h2>
              <div className="border-y border-stone-100 py-8 mb-8 text-left space-y-4">
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between items-center"><span className="font-serif italic text-stone-600">{item.name[lang]} x{item.quantity}</span></div>
                ))}
                <div className="pt-6 border-t text-xl font-serif text-[#4A0404] flex justify-between"><span>{t.total}</span><span>{cart.length} Products</span></div>
              </div>
              <form onSubmit={handleInquirySubmit} className="space-y-6">
                <input type="text" placeholder="Your Full Name" value={checkoutName} onChange={(e) => setCheckoutName(e.target.value)} className="w-full bg-stone-50 p-4 border border-stone-100 font-serif" required />
                <input type="email" placeholder="Business Email" value={checkoutEmail} onChange={(e) => setCheckoutEmail(e.target.value)} className="w-full bg-stone-50 p-4 border border-stone-100 font-serif" required />
                <button type="submit" className="btn-premium w-full py-5 text-[11px] font-bold uppercase tracking-[0.3em] flex items-center justify-center gap-3">Send Export Request <Send size={16} /></button>
              </form>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-[#1A1A1A] text-stone-300 py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="col-span-1 md:col-span-2">
            <div className="mb-6 filter invert brightness-200"><img src="https://i.ibb.co/ynYytPnm/img1-removebg-preview.png" className="h-16 w-auto" /></div>
            <p className="text-stone-500 mb-8 max-w-md text-sm leading-relaxed">{t.missionText}</p>
            <button onClick={() => setCurrentPage('supplier')} className="text-[10px] uppercase tracking-widest text-stone-600 hover:text-stone-300 underline underline-offset-4">Portal Access</button>
          </div>
          <div>
            <h3 className="text-[10px] font-bold mb-6 uppercase tracking-[0.3em] text-white">Contacts</h3>
            <ul className="space-y-3 text-stone-500 text-xs tracking-wider">
              <li>Sales Head</li>
              <li>Karishma Sanyal</li>
            </ul>
          </div>
        </div>
      </footer>

      {/* Inquiry List Sidebar */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[60] flex justify-end">
          <div className="absolute inset-0 bg-stone-900/30 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl p-10 flex flex-col animate-in slide-in-from-right">
            <div className="flex justify-between items-center mb-10"><h2 className="text-2xl font-serif text-stone-900">{t.cartTitle}</h2><button onClick={() => setIsCartOpen(false)}><X size={24} /></button></div>
            <div className="flex-grow overflow-y-auto space-y-8 pr-2">
              {cart.length === 0 ? <p className="text-center py-20 text-stone-300 italic font-serif">{t.emptyCart}</p> : cart.map(item => (
                <div key={item.id} className="flex gap-6 items-center border-b border-stone-100 pb-6">
                  <img src={item.image} className="w-20 h-20 object-cover bg-stone-100 border" />
                  <div className="flex-grow">
                    <h4 className="font-serif text-stone-900">{item.name[lang]}</h4>
                    <p className="text-xs text-stone-400 uppercase tracking-widest">Quantity: {item.quantity}</p>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} className="text-stone-300 hover:text-red-500"><X size={16} /></button>
                </div>
              ))}
            </div>
            {cart.length > 0 && (
              <div className="mt-8 pt-8 border-t border-stone-100">
                <button onClick={() => { setIsCartOpen(false); setCurrentPage('checkout'); }} className="btn-premium w-full py-5 text-[11px] font-bold uppercase tracking-[0.3em]">{t.checkout}</button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* AI Assistant */}
      <button onClick={() => setIsAiOpen(!isAiOpen)} className="fixed bottom-10 right-10 z-50 w-14 h-14 bg-white border border-stone-200 text-stone-800 rounded-full shadow-lg flex items-center justify-center hover:scale-105 transition-all"><Sparkles size={20} className="gold-accent" /></button>
      {isAiOpen && (
        <div className="fixed bottom-28 right-10 z-50 w-[380px] max-w-[calc(100vw-40px)] bg-white shadow-2xl flex flex-col border border-stone-100 animate-in zoom-in slide-in-from-bottom-4">
          <div className="p-5 border-b border-stone-100 flex justify-between items-center bg-stone-50"><span className="text-[10px] font-bold uppercase tracking-widest text-stone-900">{t.aiTitle}</span><button onClick={() => setIsAiOpen(false)}><X size={18} /></button></div>
          <div className="h-96 overflow-y-auto p-6 space-y-6 bg-white">
            {aiHistory.map((msg, i) => (<div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}><div className={`max-w-[85%] p-4 text-xs leading-relaxed font-serif italic ${msg.role === 'user' ? 'bg-stone-100 text-stone-800' : 'bg-[#FAF9F6] text-stone-700 border-l-2 border-[#C5A059]'}`}>{msg.text}</div></div>))}
            {isAiLoading && <div className="text-[9px] uppercase tracking-[0.3em] font-bold text-stone-300 animate-pulse">Consulting expert...</div>}
          </div>
          <form onSubmit={handleAiAsk} className="p-4 bg-white border-t border-stone-100 flex gap-2"><input type="text" value={aiMessage} onChange={(e) => setAiMessage(e.target.value)} placeholder={t.aiPlaceholder} className="flex-grow px-4 py-3 bg-stone-50 text-xs italic font-serif focus:outline-none" /><button type="submit" disabled={isAiLoading} className="p-3 bg-stone-900 text-white hover:bg-black disabled:opacity-50"><Send size={16} /></button></form>
        </div>
      )}
    </div>
  );
};

export default App;

const Plus = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
);
