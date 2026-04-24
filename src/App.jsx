import React from 'react';
import { Sun, Waves, Smile, Droplets, Umbrella, Palmtree } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen relative flex flex-col items-center py-12 px-4 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-10 left-10 text-pool-blue opacity-20 animate-float">
        <Waves size={120} strokeWidth={1.5} />
      </div>
      <div className="absolute top-40 right-10 text-flamingo-pink opacity-20 animate-float-reverse">
        <Palmtree size={100} strokeWidth={1.5} />
      </div>
      <div className="absolute bottom-40 left-1/4 text-yellow-400 opacity-30 animate-float">
        <Sun size={150} strokeWidth={1.5} />
      </div>
      
      {/* Hero Section */}
      <div className="text-center space-y-6 z-10 relative mt-8 mb-16 max-w-4xl mx-auto">
        <div className="absolute -top-12 -right-8 text-yellow-500 animate-float drop-shadow-md">
           <Sun size={56} fill="currentColor" />
        </div>
        <div className="absolute -bottom-8 -left-8 text-pool-blue animate-float-reverse drop-shadow-md">
           <Umbrella size={48} fill="currentColor" />
        </div>
        
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-pool-blue drop-shadow-sm leading-tight">
          בריכת ויטורי
          <span className="block text-2xl sm:text-3xl md:text-5xl text-flamingo-pink mt-3 md:mt-4">פתיחת עונת הרחצה הרשמית!</span>
        </h1>
        <p className="text-xl md:text-2xl font-medium text-slate-700 mt-6">
          קיץ. חברים. בריכה. מה צריך יותר? 😎
        </p>
      </div>

      {/* The Ticket Section */}
      <div className="relative w-full max-w-xl mx-auto z-10 mb-20 hover:-translate-y-1 transition-transform duration-300">
        <div className="bg-white rounded-3xl shadow-2xl border-[6px] border-flamingo-pink-light overflow-hidden ticket-edge flex flex-col md:flex-row">
          {/* Main Ticket */}
          <div className="flex-1 p-8 md:p-10 border-b-4 md:border-b-0 md:border-l-4 border-dashed border-slate-300 relative bg-white flex flex-col justify-center items-center">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2 text-center w-full">כרטיס כניסה VIP</h2>
            <div className="text-5xl md:text-6xl font-black text-pool-blue my-3 md:my-4 drop-shadow-sm">50 ₪</div>
            <p className="text-lg md:text-xl text-slate-500 font-bold">מחיר לאדם לכניסה</p>
            
            {/* Stamp */}
            <div className="absolute top-4 left-4 md:top-auto md:bottom-6 md:left-6 border-4 border-red-500 text-red-500 rounded-lg px-3 py-1 font-black text-sm md:text-base -rotate-12 opacity-90 shadow-sm">
              אושר ע״י ועדת הבריכה 🤓
            </div>
          </div>
          
          {/* Ticket Stub */}
          <div className="bg-pool-blue-light/30 p-6 md:p-8 flex items-center justify-center min-w-[160px]">
            <p className="text-center text-slate-700 font-black text-lg md:text-xl leading-tight md:-rotate-90 whitespace-nowrap">
              זה לא מלון,<br/>זה הבית שלנו!
            </p>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 z-10 mb-20">
        <div className="bg-white rounded-[2rem] p-8 shadow-lg text-center flex flex-col items-center space-y-5 border-4 border-pool-blue-light hover:-translate-y-2 transition-all duration-300">
          <div className="bg-pool-blue-light/30 p-5 rounded-full text-pool-blue">
            <Waves size={48} strokeWidth={2.5} />
          </div>
          <h3 className="font-bold text-2xl text-slate-800">כולל כניסה לבריכה</h3>
        </div>
        
        <div className="bg-white rounded-[2rem] p-8 shadow-lg text-center flex flex-col items-center space-y-5 border-4 border-yellow-300 hover:-translate-y-2 transition-all duration-300">
          <div className="bg-yellow-100 p-5 rounded-full text-yellow-500">
            <Smile size={48} strokeWidth={2.5} />
          </div>
          <h3 className="font-bold text-2xl text-slate-800">צחוקים ללא הגבלה</h3>
        </div>
        
        <div className="bg-white rounded-[2rem] p-8 shadow-lg text-center flex flex-col items-center space-y-5 border-4 border-flamingo-pink-light hover:-translate-y-2 transition-all duration-300">
          <div className="bg-flamingo-pink-light/30 p-5 rounded-full text-flamingo-pink">
            <Droplets size={48} strokeWidth={2.5} />
          </div>
          <h3 className="font-bold text-2xl text-slate-800">השפרצות על אחריותכם בלבד</h3>
        </div>
      </div>

      {/* Call To Action */}
      <div className="z-10 mt-4 mb-16 text-center w-full px-4">
        <a 
          href="https://wa.me/972533903940?text=%D7%94%D7%99%D7%99%21%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%94%D7%96%D7%9E%D7%99%D7%9F%20%D7%9B%D7%A8%D7%98%D7%99%D7%A1%20VIP%20%D7%9C%D7%91%D7%A8%D7%99%D7%9B%D7%AA%20%D7%95%D7%99%D7%98%D7%95%D7%A8%D7%99%20%F0%9F%A6%A9"
          target="_blank"
          rel="noopener noreferrer"
          className="animate-pulse-ring inline-flex items-center justify-center gap-3 bg-whatsapp-green hover:bg-whatsapp-green-dark text-white font-bold text-lg md:text-2xl px-6 md:px-10 py-5 md:py-6 rounded-full transition-all shadow-xl hover:shadow-2xl w-full md:w-auto"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor" stroke="none">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
          </svg>
          <span className="text-right leading-tight">לפרטים, הזמנות ופרוטקציות<br className="block md:hidden"/> מההנהלה לחצו כאן</span>
        </a>
      </div>

      {/* Footer Warning */}
      <div className="z-10 mt-auto pt-8 pb-4 text-center w-full">
        <p className="text-slate-500 font-bold text-sm md:text-base">
          ⚠️ אי תשלום עלול לגרור ישיבה ליד המנגל בלבד 🤣
        </p>
      </div>
    </div>
  );
}

export default App;
