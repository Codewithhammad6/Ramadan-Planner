// import React, { useState, useEffect } from "react";
// import { useRamadan } from "@/contexts/RamadanContext";

// interface NightChecklist {
//   surahMulk: boolean;
//   lastTwoAyahBaqarah: boolean;
//   threeQuls: boolean;
//   duaBeforeSleep: boolean;
//   sleepOnRightSide: boolean;
// }

// // Arabic texts for each item
// const arabicTexts = {
//   surahMulk: "تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",
//   lastTwoAyahBaqarah: "آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ لَا نُفَرِّقُ بَيْنَ أَحَدٍ مِّن رُّسُلِهِ ۚ وَقَالُوا سَمِعْنَا وَأَطَعْنَا ۖ غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ",
//   threeQuls: "قُلْ هُوَ اللَّهُ أَحَدٌ • اللَّهُ الصَّمَدُ • لَمْ يَلِدْ وَلَمْ يُولَدْ • وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ",
//   duaBeforeSleep: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
//   sleepOnRightSide: "كَانَ النَّبِيُّ ﷺ إِذَا أَوَى إِلَى فِرَاشِهِ اضْطَجَعَ عَلَى شِقِّهِ الْأَيْمَنِ"
// };

// const NightPage = () => {
//   const { dayData, updateDayData, isToday } = useRamadan();
//   const [checklist, setChecklist] = useState<NightChecklist>(() => {
//     // Initialize from context if available
//     return dayData.nightChecklist || {
//       surahMulk: false,
//       lastTwoAyahBaqarah: false,
//       threeQuls: false,
//       duaBeforeSleep: false,
//       sleepOnRightSide: false
//     };
//   });

//   // Update context when checklist changes
//   useEffect(() => {
//     if (isToday) {
//       updateDayData(prev => ({
//         ...prev,
//         nightChecklist: checklist
//       }));
//     }
//   }, [checklist, isToday, updateDayData]);

//   const toggleItem = (item: keyof NightChecklist) => {
//     if (!isToday) return;
//     setChecklist(prev => ({
//       ...prev,
//       [item]: !prev[item]
//     }));
//   };

//   const items = [
//     { 
//       key: 'surahMulk' as const, 
//       label: 'Surah Al-Mulk',
//       arabic: arabicTexts.surahMulk,
//       description: 'Read Surah Al-Mulk before sleeping'
//     },
//     { 
//       key: 'lastTwoAyahBaqarah' as const, 
//       label: 'Last 2 Ayat of Surah Al-Baqarah',
//       arabic: arabicTexts.lastTwoAyahBaqarah,
//       description: 'Recite the last two verses of Surah Al-Baqarah'
//     },
//     { 
//       key: 'threeQuls' as const, 
//       label: 'Three Quls',
//       arabic: arabicTexts.threeQuls,
//       description: 'Recite Surah Al-Ikhlas, Al-Falaq, An-Nas'
//     },
//     { 
//       key: 'duaBeforeSleep' as const, 
//       label: 'Dua Before Sleeping',
//       arabic: arabicTexts.duaBeforeSleep,
//       description: 'Recite the dua before going to sleep'
//     },
//     { 
//       key: 'sleepOnRightSide' as const, 
//       label: 'Sleep on Right Side',
//       arabic: arabicTexts.sleepOnRightSide,
//       description: 'Follow the Sunnah of sleeping on the right side'
//     }
//   ];

//   const completedCount = Object.values(checklist).filter(Boolean).length;
//   const totalItems = items.length;
//   const progress = (completedCount / totalItems) * 100;

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div>
//         <h1 className="font-serif text-2xl font-bold text-foreground">Night Routine</h1>
//         <p className="text-sm text-muted-foreground mt-1">
//           {completedCount}/{totalItems} completed for tonight
//           {!isToday && <span className="ml-2 text-xs text-primary">(View only)</span>}
//         </p>
//       </div>

//       {/* Progress Bar */}
//       <div className="space-y-2">
//         <div className="flex justify-between text-xs">
//           <span className="text-muted-foreground">Tonight's Progress</span>
//           <span className="font-semibold text-primary">{Math.round(progress)}%</span>
//         </div>
//         <div className="progress-bar-container">
//           <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
//         </div>
//       </div>

//       {/* Quote */}
//       <div className="card-islamic animate-fade-in-up">
//         <div className="flex gap-3">
//           <span className="gold-accent text-3xl font-serif leading-none">"</span>
//           <blockquote className="text-sm md:text-base text-foreground/80 italic leading-relaxed">
//             The night is a blessing - use it to connect with Allah and recharge your soul.
//           </blockquote>
//         </div>
//       </div>

//       {/* Night Checklist Items */}
//       <div className="grid gap-4">
//         {items.map((item, index) => (
//           <div
//             key={item.key}
//             className={`card-islamic animate-fade-in-up animate-delay-${index + 1} ${
//               !isToday ? "opacity-80" : "cursor-pointer hover:bg-primary/5 transition-colors"
//             }`}
//             onClick={() => toggleItem(item.key)}
//           >
//             <div className="flex items-start gap-4">
//               {/* Checkbox */}
//               <div className="flex items-center justify-center w-5 h-5 mt-1" onClick={(e) => e.stopPropagation()}>
//                 <input
//                   type="checkbox"
//                   checked={checklist[item.key]}
//                   onChange={() => toggleItem(item.key)}
//                   className="checkbox-islamic"
//                   disabled={!isToday}
//                 />
//               </div>

//               {/* Content */}
//               <div className="flex-1 space-y-3" onClick={(e) => e.stopPropagation()}>
//                 <div>
//                   <p className={`font-medium ${checklist[item.key] ? "text-primary" : "text-foreground"}`}>
//                     {item.label}
//                   </p>
//                   <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
//                 </div>

//                 {/* Arabic Text Card - Click to expand/collapse */}
//                 <div className="bg-primary/5 rounded-lg p-3 border border-primary/10">
//                   <p className="text-right text-lg font-arabic leading-loose text-foreground">
//                     {item.arabic}
//                   </p>
//                 </div>
//               </div>

//               {/* Checkmark indicator */}
//               {checklist[item.key] && (
//                 <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-sm flex-shrink-0 mt-1">
//                   ✓
//                 </div>
//               )}
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Motivational Message */}
//       {completedCount === totalItems && isToday && (
//         <div className="card-islamic bg-primary/5 border-primary/20 animate-fade-in-up">
//           <p className="text-center text-foreground">
//             🌙 Masha'Allah! You've completed your night routine. May Allah accept your worship and grant you a peaceful sleep. Ameen.
//           </p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default NightPage;








import React, { useState, useEffect } from "react";
import { useRamadan } from "@/contexts/RamadanContext";
import { NightChecklist } from "@/hooks/useRamadanData";

// Arabic texts for each item
const arabicTexts = {
  surahMulk: "تَبٰرَكَ الَّذِیْ بِیَدِهِ الْمُلْكُ٘- وَ هُوَ عَلٰى كُلِّ شَیْءٍ قَدِیْرُﰳۙ        (1) الَّذِیْ خَلَقَ الْمَوْتَ وَ الْحَیٰوةَ لِیَبْلُوَكُمْ اَیُّكُمْ اَحْسَنُ عَمَلًاؕ-وَ هُوَ الْعَزِیْزُ الْغَفُوْرُۙ    (2) الَّذِیْ خَلَقَ سَبْعَ سَمٰوٰتٍ طِبَاقًاؕ-مَا تَرٰى فِیْ خَلْقِ الرَّحْمٰنِ مِنْ تَفٰوُتٍؕ-فَارْجِـعِ الْبَصَرَۙ-هَلْ تَرٰى مِنْ فُطُوْرٍ(3) ثُمَّ ارْجِـعِ الْبَصَرَ كَرَّتَیْنِ یَنْقَلِبْ اِلَیْكَ الْبَصَرُ خَاسِئًا وَّ هُوَ حَسِیْرٌ(4) وَ لَقَدْ زَیَّنَّا السَّمَآءَ الدُّنْیَا بِمَصَابِیْحَ وَ جَعَلْنٰهَا رُجُوْمًا لِّلشَّیٰطِیْنِ وَ اَعْتَدْنَا لَهُمْ عَذَابَ السَّعِیْرِ(5) وَ لِلَّذِیْنَ كَفَرُوْا بِرَبِّهِمْ عَذَابُ جَهَنَّمَؕ-وَ بِئْسَ الْمَصِیْرُ(6) اِذَاۤ اُلْقُوْا فِیْهَا سَمِعُوْا لَهَا شَهِیْقًا وَّ هِیَ تَفُوْرُۙ    (7) تَكَادُ تَمَیَّزُ مِنَ الْغَیْظِؕ-كُلَّمَاۤ اُلْقِیَ فِیْهَا فَوْجٌ سَاَلَهُمْ خَزَنَتُهَاۤ اَلَمْ یَاْتِكُمْ نَذِیْرٌ(8) قَالُوْا بَلٰى قَدْ جَآءَنَا نَذِیْرٌ ﳔ فَكَذَّبْنَا وَ قُلْنَا مَا نَزَّلَ اللّٰهُ مِنْ شَیْءٍ ۚۖ-اِنْ اَنْتُمْ اِلَّا فِیْ ضَلٰلٍ كَبِیْرٍ(9) وَ قَالُوْا لَوْ كُنَّا نَسْمَعُ اَوْ نَعْقِلُ مَا كُنَّا فِیْۤ اَصْحٰبِ السَّعِیْرِ(10) فَاعْتَرَفُوْا بِذَنْۢبِهِمْۚ-فَسُحْقًا لِّاَصْحٰبِ السَّعِیْرِ(11) اِنَّ الَّذِیْنَ یَخْشَوْنَ رَبَّهُمْ بِالْغَیْبِ لَهُمْ مَّغْفِرَةٌ وَّ اَجْرٌ كَبِیْرٌ(12) وَ اَسِرُّوْا قَوْلَكُمْ اَوِ اجْهَرُوْا بِهٖؕ-اِنَّهٗ عَلِیْمٌۢ بِذَاتِ الصُّدُوْرِ(13) اَلَا یَعْلَمُ مَنْ خَلَقَؕ-وَ هُوَ اللَّطِیْفُ الْخَبِیْرُ۠    (14) هُوَ الَّذِیْ جَعَلَ لَكُمُ الْاَرْضَ ذَلُوْلًا فَامْشُوْا فِیْ مَنَاكِبِهَا وَ كُلُوْا مِنْ رِّزْقِهٖؕ-وَ اِلَیْهِ النُّشُوْرُ(15) ءَاَمِنْتُمْ مَّنْ فِی السَّمَآءِ اَنْ یَّخْسِفَ بِكُمُ الْاَرْضَ فَاِذَا هِیَ تَمُوْرُۙ    (16) اَمْ اَمِنْتُمْ مَّنْ فِی السَّمَآءِ اَنْ یُّرْسِلَ عَلَیْكُمْ حَاصِبًاؕ-فَسَتَعْلَمُوْنَ كَیْفَ نَذِیْرِ(17) وَ لَقَدْ كَذَّبَ الَّذِیْنَ مِنْ قَبْلِهِمْ فَكَیْفَ كَانَ نَكِیْرِ(18) اَوَ لَمْ یَرَوْا اِلَى الطَّیْرِ فَوْقَهُمْ صٰٓفّٰتٍ وَّ یَقْبِضْنَﰉ مَا یُمْسِكُهُنَّ اِلَّا الرَّحْمٰنُؕ-اِنَّهٗ بِكُلِّ شَیْءٍۭ بَصِیْرٌ(19) اَمَّنْ هٰذَا الَّذِیْ هُوَ جُنْدٌ لَّكُمْ یَنْصُرُكُمْ مِّنْ دُوْنِ الرَّحْمٰنِؕ-اِنِ الْكٰفِرُوْنَ اِلَّا فِیْ غُرُوْرٍۚ    (20) اَمَّنْ هٰذَا الَّذِیْ یَرْزُقُكُمْ اِنْ اَمْسَكَ رِزْقَهٗۚ-بَلْ لَّجُّوْا فِیْ عُتُوٍّ وَّ نُفُوْرٍ(21) اَفَمَنْ یَّمْشِیْ مُكِبًّا عَلٰى وَجْهِهٖۤ اَهْدٰۤى اَمَّنْ یَّمْشِیْ سَوِیًّا عَلٰى صِرَاطٍ مُّسْتَقِیْمٍ(22) قُلْ هُوَ الَّذِیْۤ اَنْشَاَ     كُمْ وَ جَعَلَ لَكُمُ السَّمْعَ وَ الْاَبْصَارَ وَ الْاَفْـٕدَةَؕ-قَلِیْلًا مَّا تَشْكُرُوْنَ(23) قُلْ هُوَ الَّذِیْ ذَرَاَكُمْ فِی الْاَرْضِ وَ اِلَیْهِ تُحْشَرُوْنَ(24) وَ یَقُوْلُوْنَ مَتٰى هٰذَا الْوَعْدُ اِنْ كُنْتُمْ صٰدِقِیْنَ(25) قُلْ اِنَّمَا الْعِلْمُ عِنْدَ اللّٰهِ۪-وَ اِنَّمَاۤ اَنَا نَذِیْرٌ مُّبِیْنٌ(26) فَلَمَّا رَاَوْهُ زُلْفَةً سِیْٓــٴَـتْ وُجُوْهُ الَّذِیْنَ كَفَرُوْا وَ قِیْلَ هٰذَا الَّذِیْ كُنْتُمْ بِهٖ تَدَّعُوْنَ(27) قُلْ اَرَءَیْتُمْ اِنْ اَهْلَكَنِیَ اللّٰهُ وَ مَنْ مَّعِیَ اَوْ رَحِمَنَاۙ-فَمَنْ یُّجِیْرُ الْكٰفِرِیْنَ مِنْ عَذَابٍ اَلِیْمٍ(28) قُلْ هُوَ الرَّحْمٰنُ اٰمَنَّا بِهٖ وَ عَلَیْهِ تَوَكَّلْنَاۚ-فَسَتَعْلَمُوْنَ مَنْ هُوَ فِیْ ضَلٰلٍ مُّبِیْنٍ(29) قُلْ اَرَءَیْتُمْ اِنْ اَصْبَحَ مَآؤُكُمْ غَوْرًا فَمَنْ یَّاْتِیْكُمْ بِمَآءٍ مَّعِیْنٍ۠    (30)",
  lastTwoAyahBaqarah: "اٰمَنَ الرَّسُوْلُ بِمَاۤ اُنْزِلَ اِلَیْهِ مِنْ رَّبِّهٖ وَ الْمُؤْمِنُوْنَؕ-كُلٌّ اٰمَنَ بِاللّٰهِ وَ مَلٰٓىٕكَتِهٖ وَ كُتُبِهٖ وَ رُسُلِهٖ۫-لَا نُفَرِّقُ بَیْنَ اَحَدٍ مِّنْ رُّسُلِهٖ۫-وَ قَالُوْا سَمِعْنَا وَ اَطَعْنَا ﱪ غُفْرَانَكَ رَبَّنَا وَ اِلَیْكَ الْمَصِیْرُ(285) لَا یُكَلِّفُ اللّٰهُ نَفْسًا اِلَّا وُسْعَهَاؕ-لَهَا مَا كَسَبَتْ وَ عَلَیْهَا مَا اكْتَسَبَتْؕ-رَبَّنَا لَا تُؤَاخِذْنَاۤ اِنْ نَّسِیْنَاۤ اَوْ اَخْطَاْنَاۚ-رَبَّنَا وَ لَا تَحْمِلْ عَلَیْنَاۤ اِصْرًا كَمَا حَمَلْتَهٗ عَلَى الَّذِیْنَ مِنْ قَبْلِنَاۚ-رَبَّنَا وَ لَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهٖۚ-وَ اعْفُ عَنَّاٙ-وَ اغْفِرْ لَنَاٙ-وَ ارْحَمْنَاٙ-اَنْتَ مَوْلٰىنَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكٰفِرِیْنَ۠    (286)",
  threeQuls:"قُلْ هُوَ اللّٰهُ اَحَدٌ(1) اللّٰهُ الصَّمَدُ(2) لَمْ یَلِدْ وَلَمْ یُولَدْ(3) وَلَمْ یَكُن لَّهُ كُفُوًا اَحَدٌ(4)      ||        قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ(1) مِنْ شَرِّ مَا خَلَقَ(2) وَ مِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ(3) وَ مِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ(4) وَ مِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ(5)      ||                   قُلْ أَعُوذُ بِرَبِّ النَّاسِ(1) مَلِكِ النَّاسِ(2) إِلَٰهِ النَّاسِ(3) مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ(4) الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ(5) مِنَ الْجِنَّةِ وَ النَّاسِ(6)",
  duaBeforeSleep: "اللَّهُمَّ بِاسْمِكَ أَمُوتُ وَأَحْيَا",
  sleepOnRightSide: ""

};

const NightPage = () => {
  const { dayData, updateDayData, isToday } = useRamadan();
  const [checklist, setChecklist] = useState<NightChecklist>(() => {
    // Initialize from context if available
    return dayData.nightChecklist || {
      surahMulk: false,
      lastTwoAyahBaqarah: false,
      threeQuls: false,
      duaBeforeSleep: false,
      sleepOnRightSide: false
    };
  });

  // Update context when checklist changes
  useEffect(() => {
    if (isToday) {
      updateDayData(prev => ({
        ...prev,
        nightChecklist: checklist
      }));
    }
  }, [checklist, isToday, updateDayData]);

  const toggleItem = (item: keyof NightChecklist) => {
    if (!isToday) return;
    setChecklist(prev => ({
      ...prev,
      [item]: !prev[item]
    }));
  };

  const items = [
    { 
      key: 'surahMulk' as const, 
      label: 'Surah Al-Mulk',
      arabic: arabicTexts.surahMulk,
      description: 'Read Surah Al-Mulk before sleeping'
    },
    { 
      key: 'lastTwoAyahBaqarah' as const, 
      label: 'Last 2 Ayat of Surah Al-Baqarah',
      arabic: arabicTexts.lastTwoAyahBaqarah,
      description: 'Recite the last two verses of Surah Al-Baqarah'
    },
    { 
      key: 'threeQuls' as const, 
      label: 'Three Quls',
      arabic: arabicTexts.threeQuls,
      description: 'Recite Surah Al-Ikhlas, Al-Falaq, An-Nas'
    },
    { 
      key: 'duaBeforeSleep' as const, 
      label: 'Dua Before Sleeping',
      arabic: arabicTexts.duaBeforeSleep,
      description: 'Recite the dua before going to sleep'
    },
    { 
      key: 'sleepOnRightSide' as const, 
      label: 'Sleep on Right Side',
      arabic: arabicTexts.sleepOnRightSide,
      description: 'Follow the Sunnah of sleeping on the right side'
    }
  ];

  const completedCount = Object.values(checklist).filter(Boolean).length;
  const totalItems = items.length;
  const progress = (completedCount / totalItems) * 100;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="font-serif text-2xl font-bold text-foreground">Night Routine</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {completedCount}/{totalItems} completed for tonight
          {!isToday && <span className="ml-2 text-xs text-primary">(View only)</span>}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs">
          <span className="text-muted-foreground">Tonight's Progress</span>
          <span className="font-semibold text-primary">{Math.round(progress)}%</span>
        </div>
        <div className="progress-bar-container">
          <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Quote */}
      <div className="card-islamic animate-fade-in-up">
        <div className="flex gap-3">
          <span className="gold-accent text-3xl font-serif leading-none">"</span>
          <blockquote className="text-sm md:text-base text-foreground/80 italic leading-relaxed">
            The night is a blessing - use it to connect with Allah and recharge your soul.
          </blockquote>
        </div>
      </div>

      {/* Night Checklist Items */}
      <div className="grid gap-4">
        {items.map((item, index) => (
          <div
            key={item.key}
            className={`card-islamic animate-fade-in-up ${
              !isToday ? "opacity-80" : "cursor-pointer hover:bg-primary/5 transition-colors"
            }`}
            onClick={() => toggleItem(item.key)}
          >
            <div className="flex items-start gap-4">
              {/* Checkbox */}
              <div className="flex items-center justify-center w-5 h-5 mt-1" onClick={(e) => e.stopPropagation()}>
                <input
                  type="checkbox"
                  checked={checklist[item.key]}
                  onChange={() => toggleItem(item.key)}
                  className="checkbox-islamic"
                  disabled={!isToday}
                />
              </div>

              {/* Content */}
              <div className="flex-1 space-y-3" onClick={(e) => e.stopPropagation()}>
                <div>
                  <p className={`font-medium ${checklist[item.key] ? "text-primary" : "text-foreground"}`}>
                    {item.label}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
                </div>

                {/* Arabic Text Card - Click to expand/collapse */}
                <div className="bg-primary/5 rounded-lg p-3 border border-primary/10">
                  <p className="text-right text-lg font-arabic leading-loose text-foreground">
                    {item.arabic}
                  </p>
                </div>
              </div>

              {/* Checkmark indicator */}
              {checklist[item.key] && (
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-sm flex-shrink-0 mt-1">
                  ✓
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Motivational Message */}
      {completedCount === totalItems && isToday && (
        <div className="card-islamic bg-primary/5 border-primary/20 animate-fade-in-up">
          <p className="text-center text-foreground">
            🌙 Masha'Allah! You've completed your night routine. May Allah accept your worship and grant you a peaceful sleep. Ameen.
          </p>
        </div>
      )}
    </div>
  );
};

export default NightPage;