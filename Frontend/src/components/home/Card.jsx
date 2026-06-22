import React from 'react';

const Card = ({ icon, userHeading, description, index }) => {
  // 🚀 IMAGE_FD91E1.PNG HEIGHT STAGGERING: Layout blocks positioning
  // Alternating the translations to get that beautifully uneven fluid alignment
  const placementClasses = [
    "lg:translate-y-0",     // Card 1: Default
    "lg:-translate-y-6",    // Card 2: Shifted up
    "lg:translate-y-12",    // Card 3: Shifted down
    "lg:-translate-y-2"     // Card 4: Slightly up
  ];

  // Custom organic fluid blob shape configurations matching the image accents precisely
  const blobThemes = [
    {
      // Card 1: Blue Blob
      blobShape: "rounded-[40%_60%_70%_30%_/_40%_50%_60%_5%]",
      blobBg: "bg-blue-500/90 text-white shadow-blue-500/20",
    },
    {
      // Card 2: Teal/Mint Cyan Blob
      blobShape: "rounded-[50%_50%_30%_70%_/_50%_60%_40%_60%]",
      blobBg: "bg-cyan-400 text-white shadow-cyan-400/20",
    },
    {
      // Card 3: Orange/Yellow Blob
      blobShape: "rounded-[60%_40%_50%_50%_/_40%_40%_60%_60%]",
      blobBg: "bg-amber-400 text-white shadow-amber-400/20",
    },
    {
      // Card 4: Coral Pink Blob
      blobShape: "rounded-[40%_60%_30%_70%_/_60%_40%_60%_40%]",
      blobBg: "bg-rose-400 text-white shadow-rose-400/20",
    }
  ];

  const currentTheme = blobThemes[index] || blobThemes[0];
  const verticalShift = placementClasses[index] || placementClasses[0];

  return (
    <div 
      className={`group flex flex-col items-center text-center bg-white rounded-3xl p-8 border border-slate-100 dark:border-slate-800 transition-all duration-300 flex-grow cursor-pointer select-none ${verticalShift} hover:border-slate-200 hover:-translate-y-4 active:scale-95`}
      style={{
        // 💎 ALWAYS-ON PERMANENT SHADOW: Clean, soft, default floating shadow look
        boxShadow: "0px 20px 50px rgba(15, 23, 42, 0.06), 0px 4px 12px rgba(15, 23, 42, 0.02)"
      }}
    >
      
      {/* 🔮 THE FLUID ORGANIC BLOB BADGE BLOCK (From image_fd91e1.png) */}
      <div className="mb-6 relative">
        {/* Background duplicate reflection glow */}
        <div className={`absolute inset-0 scale-110 blur-md opacity-20 ${currentTheme.blobBg} ${currentTheme.blobShape}`} />
        
        {/* Main Fluid Blob with your exact icon element */}
        <div className={`w-16 h-14 flex items-center justify-center text-2xl relative z-10 font-bold transition-transform duration-300 group-hover:scale-110 ${currentTheme.blobBg} ${currentTheme.blobShape}`}>
          {icon}
        </div>
      </div>

      {/* Solid Enterprise High-Contrast Title Header */}
      <h3 className="text-base font-black text-slate-900 tracking-tight mb-3 transition-colors group-hover:text-slate-800">
        {userHeading}
      </h3>

      {/* Description Text: 100% untouched and pure */}
      <p className="text-sm text-slate-500 leading-relaxed font-medium">
        {description}
      </p>
      
    </div>
  );
};

export default Card;