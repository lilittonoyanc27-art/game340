import React from 'react';
import { motion } from 'motion/react';
import { 
  BookOpen, 
  Lightbulb, 
  CheckCircle2, 
  Info,
  ChevronRight,
  Star,
  GraduationCap,
  ScrollText,
  BadgeCheck
} from 'lucide-react';

const RuleCard = ({ title, description, examples, icon: Icon, color }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="bg-white rounded-[2rem] border border-slate-200 p-8 shadow-xl hover:shadow-2xl transition-all relative overflow-hidden group"
  >
    <div className={`absolute top-0 right-0 w-32 h-32 ${color} opacity-5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform`} />
    
    <div className="flex items-start gap-6 relative z-10">
      <div className={`w-14 h-14 ${color} bg-opacity-10 rounded-2xl flex items-center justify-center shrink-0`}>
        <Icon className={color.replace('bg-', 'text-')} size={28} />
      </div>
      <div className="space-y-4 flex-1">
        <div>
          <h3 className="text-2xl font-black tracking-tight text-slate-900 mb-2">{title}</h3>
          <p className="text-slate-500 font-medium leading-relaxed">{description}</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
          {examples.map((ex: any, i: number) => (
            <div key={i} className="bg-slate-50 rounded-2xl p-4 border border-slate-100 italic">
              <div className="flex items-center gap-2 mb-1">
                <BadgeCheck size={14} className="text-emerald-500" />
                <span className="font-bold text-slate-800">{ex.word}</span>
                <span className="text-xs text-slate-400 font-medium not-italic">({ex.translation})</span>
              </div>
              <p className="text-xs text-slate-500 leading-snug">{ex.phrase}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </motion.div>
);

export default function AdjectiveTheory() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100">
      
      {/* Header Area */}
      <header className="bg-white border-b border-slate-200 px-6 py-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
           <div className="absolute top-10 left-10 w-64 h-64 bg-indigo-500 rounded-full blur-[100px]" />
           <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500 rounded-full blur-[120px]" />
        </div>
        
        <div className="max-w-5xl mx-auto flex flex-col items-center text-center space-y-6 relative z-10">
           <motion.div 
             initial={{ scale: 0.9, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             className="w-20 h-20 bg-indigo-600 rounded-3xl flex items-center justify-center text-white shadow-2xl shadow-indigo-200"
           >
              <GraduationCap size={40} />
           </motion.div>
           <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic text-slate-900 leading-tight">
                Իսպաներենի <br /> <span className="text-indigo-600">Ածականների Սեռը</span>
              </h1>
              <p className="max-w-2xl text-slate-500 font-medium md:text-lg leading-relaxed">
                Իսպաներենում կան ածականներ, որոնք ունեն ընդհանուր ձև թե՛ արական, թե՛ իգական սեռի գոյականների համար: 
                Սա նշանակում է, որ դու կարիք չունես փոխելու վերջավորությունը <strong className="text-slate-900">-o</strong>-ի կամ <strong className="text-slate-900">-a</strong>-ի:
              </p>
           </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-16 space-y-12">
        
        <div className="flex flex-col gap-8">
          
          <RuleCard 
            title="1. -e վերջավորությամբ ածականներ"
            color="bg-blue-600"
            icon={Lightbulb}
            description="Սա ամենամեծ խումբն է: Եթե բառը վերջանում է -e-ով, այն չի փոխվում երկու սեռերի դեպքում էլ:"
            examples={[
              { word: "Inteligente", translation: "խելացի", phrase: "Un chico inteligente / Una chica inteligente" },
              { word: "Grande", translation: "մեծ", phrase: "Un bolso grande / Una casa grande" },
              { word: "Amable", translation: "քաղաքավարի/բարի", phrase: "Un hombre amable / Una mujer amable" },
              { word: "Fuerte", translation: "ուժեղ", phrase: "Un coche fuerte / Una voz fuerte" }
            ]}
          />

          <RuleCard 
            title="2. Բաղաձայնով վերջացող ածականներ"
            color="bg-purple-600"
            icon={ScrollText}
            description="Այն ածականները, որոնք վերջանում են բաղաձայնով (բացի -or վերջավորությունից), մնում են նույնը երկու սեռերի համար:"
            examples={[
              { word: "Azul", translation: "կապույտ", phrase: "El coche azul / La flor azul" },
              { word: "Difícil", translation: "դժվար", phrase: "Un examen difícil / Una clase difícil" },
              { word: "Fácil", translation: "հեշտ", phrase: "Un trabajo fácil / Una pregunta fácil" },
              { word: "Joven", translation: "երիտասարդ", phrase: "Un hombre joven / Una mujer joven" },
              { word: "Útil", translation: "օգտակար", phrase: "Un libro utile / Una herramienta útil" }
            ]}
          />

          <RuleCard 
            title="3. -ista վերջավորությամբ ածականներ"
            color="bg-amber-600"
            icon={Star}
            description="Այս ածականները հաճախ նկարագրում են մասնագիտություններ կամ նախասիրություններ: Չնայած -a վերջավորությանը, դրանք օգտագործվում են թե՛ տղամարդկանց, թե՛ կանանց համար:"
            examples={[
              { word: "Optimista", translation: "լավատես", phrase: "Un amigo optimista / Una amiga optimista" },
              { word: "Pesimista", translation: "հոռետես", phrase: "Un chico pesimista / Una chica pesimista" },
              { word: "Idealista", translation: "իդեալիստ", phrase: "Un profesor idealista / Una profesora idealista" },
              { word: "Realista", translation: "իրատես", phrase: "Un hombre realista / Una mujer realista" }
            ]}
          />

        </div>

        {/* Conclusion Info */}
        <div className="bg-slate-900 rounded-[2.5rem] p-10 md:p-16 text-white text-center space-y-8 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 opacity-20 rounded-full blur-[100px]" />
           <div className="relative z-10 space-y-6">
              <h2 className="text-3xl font-black tracking-tight uppercase italic underline decoration-indigo-500 decoration-8 underline-offset-8">Հիշի՛ր</h2>
              <p className="max-w-xl mx-auto text-slate-400 font-medium leading-relaxed">
                Եթե ածականը չի վերջանում <strong className="text-white">-o</strong>-ով, այն հաճախ մնում է անփոփոխ: Միշտ ստուգիր վերևի երեք կանոնները նոր բառեր սովորելիս:
              </p>
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 rounded-full text-xs font-black uppercase tracking-widest text-indigo-300 border border-white/10">
                 <CheckCircle2 size={16} /> Դասը ավարտված է
              </div>
           </div>
        </div>

      </main>

      <footer className="p-12 text-center border-t border-slate-200 opacity-30">
         <p className="text-[10px] font-black uppercase tracking-[1em]">Gramática Española v1.0</p>
      </footer>
    </div>
  );
}
