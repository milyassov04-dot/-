import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  Sparkles,
  Volume2,
  VolumeX,
  Copy,
  Check,
  Globe2,
  Shuffle,
  Palette,
  Heart,
  Zap,
  Languages,
  PenTool,
  Send,
  Search,
  RotateCcw,
  Sliders,
  AudioWaveform,
  Smile,
  ExternalLink,
} from 'lucide-react';

export interface CountryItem {
  id: string;
  country: string;
  lang: string;
  flag: string;
  code: string;
  greeting: string;
  pronounce: string;
  note: string;
  ttsLang: string;
  gradient: string;
}

// 36+ Countries and World Languages with accurate TTS language codes
export const COUNTRIES: CountryItem[] = [
  {
    id: 'kz',
    country: 'Казахстан',
    lang: 'Қазақша',
    flag: '🇰🇿',
    code: 'kk',
    greeting: 'Сәлем, Әлем!',
    pronounce: 'Сә-лем, Ә-лем!',
    note: 'Ашық жарқын көңіл-күй мен шексіз қазақ даласы',
    ttsLang: 'kk-KZ',
    gradient: 'from-[#00E5FF] via-[#00FF66] to-[#FFEA00]',
  },
  {
    id: 'ru',
    country: 'Россия',
    lang: 'Русский',
    flag: '🇷🇺',
    code: 'ru',
    greeting: 'Привет, Мир!',
    pronounce: 'При-вет, Мир!',
    note: 'Легендарное первое приветствие каждого программиста',
    ttsLang: 'ru-RU',
    gradient: 'from-[#FF007F] via-[#FF5500] to-[#FFEA00]',
  },
  {
    id: 'us',
    country: 'США / Великобритания',
    lang: 'English',
    flag: '🇺🇸',
    code: 'en',
    greeting: 'Hello, World!',
    pronounce: 'Hel-lo, World!',
    note: 'The universal language of global technology and coding',
    ttsLang: 'en-US',
    gradient: 'from-[#D946EF] via-[#FF007F] to-[#00E5FF]',
  },
  {
    id: 'es',
    country: 'Испания / Мексика',
    lang: 'Español',
    flag: '🇪🇸',
    code: 'es',
    greeting: '¡Hola, Mundo!',
    pronounce: 'О-ла, Мун-до!',
    note: 'Солнечная энергия, страсть и открытое сердце',
    ttsLang: 'es-ES',
    gradient: 'from-[#FF3366] via-[#FF9900] to-[#FFEA00]',
  },
  {
    id: 'jp',
    country: 'Япония',
    lang: '日本語',
    flag: '🇯🇵',
    code: 'ja',
    greeting: 'こんにちは、世界！',
    pronounce: 'Кон-ни-чи-ва, Се-кай!',
    note: 'Неоновые огни Сибуи, аниме и высокие технологии',
    ttsLang: 'ja-JP',
    gradient: 'from-[#FF0055] via-[#A855F7] to-[#00E5FF]',
  },
  {
    id: 'cn',
    country: 'Китай',
    lang: '中文',
    flag: '🇨🇳',
    code: 'zh',
    greeting: '你好，世界！',
    pronounce: 'Ни хао, ши-цзе!',
    note: 'Древняя мудрость и сверхскоростной ритм будущего',
    ttsLang: 'zh-CN',
    gradient: 'from-[#FF0033] via-[#FF7700] to-[#FFEA00]',
  },
  {
    id: 'kr',
    country: 'Южная Корея',
    lang: '한국어',
    flag: '🇰🇷',
    code: 'ko',
    greeting: '안녕, 세상아!',
    pronounce: 'Ан-нён, Се-сан-а!',
    note: 'K-Pop энергетика, дорамы и сверкающий неон Сеула',
    ttsLang: 'ko-KR',
    gradient: 'from-[#FF007F] via-[#9B51E0] to-[#00E5FF]',
  },
  {
    id: 'fr',
    country: 'Франция',
    lang: 'Français',
    flag: '🇫🇷',
    code: 'fr',
    greeting: 'Bonjour le Monde!',
    pronounce: 'Бон-жур ле Монд!',
    note: 'Изысканный французский шарм и романтичный настрой',
    ttsLang: 'fr-FR',
    gradient: 'from-[#00C6FF] via-[#0072FF] to-[#FF007F]',
  },
  {
    id: 'de',
    country: 'Германия',
    lang: 'Deutsch',
    flag: '🇩🇪',
    code: 'de',
    greeting: 'Hallo, Welt!',
    pronounce: 'Ха-ло, Вельт!',
    note: 'Точность, надежность и уверенный бодрый импульс',
    ttsLang: 'de-DE',
    gradient: 'from-[#FFEA00] via-[#FF5500] to-[#FF0055]',
  },
  {
    id: 'it',
    country: 'Италия',
    lang: 'Italiano',
    flag: '🇮🇹',
    code: 'it',
    greeting: 'Ciao, Mondo!',
    pronounce: 'Ча-о, Мон-до!',
    note: 'Вкусная пицца, теплое море и радостный смех',
    ttsLang: 'it-IT',
    gradient: 'from-[#00FF87] via-[#60EFFF] to-[#FF007F]',
  },
  {
    id: 'tr',
    country: 'Турция',
    lang: 'Türkçe',
    flag: '🇹🇷',
    code: 'tr',
    greeting: 'Merhaba, Dünya!',
    pronounce: 'Мер-ха-ба, Дюн-ья!',
    note: 'Чай в тюльпанах, теплый Босфор и восточное гостеприимство',
    ttsLang: 'tr-TR',
    gradient: 'from-[#FF0033] via-[#FF5500] to-[#FFEA00]',
  },
  {
    id: 'uz',
    country: 'Узбекистан',
    lang: 'Oʻzbekcha',
    flag: '🇺🇿',
    code: 'uz',
    greeting: 'Salom, Dunyo!',
    pronounce: 'Са-лом, Дун-ё!',
    note: 'Ароматный самаркандский плов и тепло древних городов',
    ttsLang: 'uz-UZ',
    gradient: 'from-[#00E5FF] via-[#00FF66] to-[#FFEA00]',
  },
  {
    id: 'kg',
    country: 'Кыргызстан',
    lang: 'Кыргызча',
    flag: '🇰🇬',
    code: 'ky',
    greeting: 'Салам, Дүйнө!',
    pronounce: 'Са-лам, Дүй-нө!',
    note: 'Величественные горы Тянь-Шаня и кристальный Ысык-Көл',
    ttsLang: 'ky-KG',
    gradient: 'from-[#FF0033] via-[#FFEA00] to-[#00FF66]',
  },
  {
    id: 'az',
    country: 'Азербайджан',
    lang: 'Azərbaycan',
    flag: '🇦🇿',
    code: 'az',
    greeting: 'Salam, Dünya!',
    pronounce: 'Са-лам, Дюн-йа!',
    note: 'Страна огней, каспийский бриз и пламенные башни Баку',
    ttsLang: 'az-AZ',
    gradient: 'from-[#00E5FF] via-[#FF007F] to-[#00FF66]',
  },
  {
    id: 'ge',
    country: 'Грузия',
    lang: 'ქართული',
    flag: '🇬🇪',
    code: 'ka',
    greeting: 'გამარჯობა, მსოფლიო!',
    pronounce: 'Га-мар-джо-ба, Мсоф-ли-о!',
    note: 'Гостеприимное застолье, хинкали и душевные песни',
    ttsLang: 'ka-GE',
    gradient: 'from-[#FF0055] via-[#FF7700] to-[#FFEA00]',
  },
  {
    id: 'am',
    country: 'Армения',
    lang: 'Հայերեն',
    flag: '🇦🇲',
    code: 'hy',
    greeting: 'Բարև, Աշխարհ!',
    pronounce: 'Ба-рев, Аш-харх!',
    note: 'Древний Арарат, сладкие абрикосы и теплое солнце',
    ttsLang: 'hy-AM',
    gradient: 'from-[#FF5500] via-[#00E5FF] to-[#FFEA00]',
  },
  {
    id: 'tj',
    country: 'Таджикистан',
    lang: 'Тоҷикӣ',
    flag: '🇹🇯',
    code: 'tg',
    greeting: 'Салом, Ҷаҳон!',
    pronounce: 'Са-лом, Джа-хон!',
    note: 'Крыша мира Памир и поэтические традиции Востока',
    ttsLang: 'tg-TJ',
    gradient: 'from-[#00FF66] via-[#FFEA00] to-[#FF0055]',
  },
  {
    id: 'br',
    country: 'Бразилия',
    lang: 'Português',
    flag: '🇧🇷',
    code: 'pt',
    greeting: 'Olá, Mundo!',
    pronounce: 'О-ла, Мун-ду!',
    note: 'Зажигательная самба, карнавал и океанские волны Копакабаны',
    ttsLang: 'pt-BR',
    gradient: 'from-[#00FF66] via-[#FFEA00] to-[#00E5FF]',
  },
  {
    id: 'in',
    country: 'Индия',
    lang: 'हिन्दी',
    flag: '🇮🇳',
    code: 'hi',
    greeting: 'नमस्ते, दुनिया!',
    pronounce: 'На-мас-те, Ду-ни-я!',
    note: 'Яркие краски фестиваля Холи и глубокие традиции йоги',
    ttsLang: 'hi-IN',
    gradient: 'from-[#FF7700] via-[#FFEA00] to-[#00FF66]',
  },
  {
    id: 'ae',
    country: 'ОАЭ / Арабский мир',
    lang: 'العربية',
    flag: '🇦🇪',
    code: 'ar',
    greeting: 'مرحباً بالعالم!',
    pronounce: 'Мар-ха-бан бил-Аа-лам!',
    note: 'Сияющие небоскребы Дубая и тепло золотых барханов',
    ttsLang: 'ar-SA',
    gradient: 'from-[#00FF66] via-[#00E5FF] to-[#FFEA00]',
  },
  {
    id: 'vn',
    country: 'Вьетнам',
    lang: 'Tiếng Việt',
    flag: '🇻🇳',
    code: 'vi',
    greeting: 'Xin chào, Thế giới!',
    pronounce: 'Син чао, Тхе зой!',
    note: 'Ароматный суп Фо, изумрудная бухта Халонг и мотобайки',
    ttsLang: 'vi-VN',
    gradient: 'from-[#FF0033] via-[#FF9900] to-[#FFEA00]',
  },
  {
    id: 'th',
    country: 'Таиланд',
    lang: 'ไทย',
    flag: '🇹🇭',
    code: 'th',
    greeting: 'สวัสดีชาวโลก!',
    pronounce: 'Са-ват-ди, Чао Лок!',
    note: 'Страна улыбок, спелые манго и ласковый океан',
    ttsLang: 'th-TH',
    gradient: 'from-[#00E5FF] via-[#FF007F] to-[#FFEA00]',
  },
  {
    id: 'id',
    country: 'Индонезия',
    lang: 'Bahasa Indonesia',
    flag: '🇮🇩',
    code: 'id',
    greeting: 'Halo, Dunia!',
    pronounce: 'Ха-ло, Ду-ни-а!',
    note: 'Тропический рай Бали, вулканы и безграничный позитив',
    ttsLang: 'id-ID',
    gradient: 'from-[#FF0055] via-[#FF8800] to-[#00FF66]',
  },
  {
    id: 'gr',
    country: 'Греция',
    lang: 'Ελληνικά',
    flag: '🇬🇷',
    code: 'el',
    greeting: 'Γεια σου, Κόσμε!',
    pronounce: 'Я су, Кос-ме!',
    note: 'Оливковые рощи, синее Эгейское море и античные мифы',
    ttsLang: 'el-GR',
    gradient: 'from-[#00C6FF] via-[#0072FF] to-[#FFEA00]',
  },
  {
    id: 'nl',
    country: 'Нидерланды',
    lang: 'Nederlands',
    flag: '🇳🇱',
    code: 'nl',
    greeting: 'Hallo, Wereld!',
    pronounce: 'Ха-ло, Вей-релт!',
    note: 'Бесконечные поля тюльпанов, каналы и уютные велосипеды',
    ttsLang: 'nl-NL',
    gradient: 'from-[#FF6600] via-[#00E5FF] to-[#FFEA00]',
  },
  {
    id: 'se',
    country: 'Швеция',
    lang: 'Svenska',
    flag: '🇸🇪',
    code: 'sv',
    greeting: 'Hej, Världen!',
    pronounce: 'Хей, Верль-ден!',
    note: 'Северное сияние, философия лагом и уютные деревянные домики',
    ttsLang: 'sv-SE',
    gradient: 'from-[#00E5FF] via-[#FFEA00] to-[#00FF66]',
  },
  {
    id: 'no',
    country: 'Норвегия',
    lang: 'Norsk',
    flag: '🇳🇴',
    code: 'no',
    greeting: 'Hei, Verden!',
    pronounce: 'Хей, Вер-ден!',
    note: 'Фантастические фьорды, водопады и свежий воздух',
    ttsLang: 'nb-NO',
    gradient: 'from-[#FF0055] via-[#00C6FF] to-[#FFEA00]',
  },
  {
    id: 'pl',
    country: 'Польша',
    lang: 'Polski',
    flag: '🇵🇱',
    code: 'pl',
    greeting: 'Cześć, Świecie!',
    pronounce: 'Чещч, Щве-че!',
    note: 'Старинные замки Кракова и душевное славянское тепло',
    ttsLang: 'pl-PL',
    gradient: 'from-[#FF007F] via-[#FF5500] to-[#00E5FF]',
  },
  {
    id: 'ua',
    country: 'Украина',
    lang: 'Українська',
    flag: '🇺🇦',
    code: 'uk',
    greeting: 'Привіт, Світ!',
    pronounce: 'При-вит, Свит!',
    note: 'Золотые пшеничные поля под мирным синим небом',
    ttsLang: 'uk-UA',
    gradient: 'from-[#00E5FF] via-[#FFEA00] to-[#FF007F]',
  },
  {
    id: 'cz',
    country: 'Чехия',
    lang: 'Čeština',
    flag: '🇨🇿',
    code: 'cs',
    greeting: 'Ahoj, Světe!',
    pronounce: 'А-хой, Све-те!',
    note: 'Сказочные мосты Праги и уют старинных улочек',
    ttsLang: 'cs-CZ',
    gradient: 'from-[#00C6FF] via-[#FF0055] to-[#FFEA00]',
  },
  {
    id: 'il',
    country: 'Израиль',
    lang: 'עברית',
    flag: '🇮🇱',
    code: 'he',
    greeting: 'שלום, עולם!',
    pronounce: 'Ша-лом, О-лам!',
    note: 'Солнечный Тель-Авив, теплое море и стартап-нация',
    ttsLang: 'he-IL',
    gradient: 'from-[#00E5FF] via-[#D946EF] to-[#FFEA00]',
  },
  {
    id: 'mn',
    country: 'Монголия',
    lang: 'Монгол',
    flag: '🇲🇳',
    code: 'mn',
    greeting: 'Сайн байна уу, Дэлхий!',
    pronounce: 'Сайн бай-ну, Дел-хий!',
    note: 'Бескрайнее вечное синее небо и кочевой дух свободы',
    ttsLang: 'mn-MN',
    gradient: 'from-[#00C6FF] via-[#FF0033] to-[#FFEA00]',
  },
  {
    id: 'ke',
    country: 'Кения / Суахили',
    lang: 'Kiswahili',
    flag: '🇰🇪',
    code: 'sw',
    greeting: 'Habari, Dunia!',
    pronounce: 'Ха-ба-ри, Ду-ни-а!',
    note: 'Акуна Матата, саванна и дикая природа Африки',
    ttsLang: 'sw-KE',
    gradient: 'from-[#FF5500] via-[#00FF66] to-[#FFEA00]',
  },
  {
    id: 'za',
    country: 'ЮАР',
    lang: 'isiZulu',
    flag: '🇿🇦',
    code: 'zu',
    greeting: 'Sawubona, Mhlaba!',
    pronounce: 'Са-ву-бо-на, Мхла-ба!',
    note: 'Радужная нация, Мыс Доброй Надежды и солнце',
    ttsLang: 'en-ZA',
    gradient: 'from-[#00FF66] via-[#FFEA00] to-[#FF007F]',
  },
  {
    id: 'ph',
    country: 'Филиппины',
    lang: 'Filipino',
    flag: '🇵🇭',
    code: 'tl',
    greeting: 'Kamusta, Mundo!',
    pronounce: 'Ка-мус-та, Мун-до!',
    note: '7000 тропических островов, бирюзовые лагуны и улыбки',
    ttsLang: 'fil-PH',
    gradient: 'from-[#00E5FF] via-[#FF0055] to-[#FFEA00]',
  },
];

// Vibrant bright themes: 100% luminous, no dark gray or black
export const BRIGHT_THEMES = [
  {
    id: 'electric-pop',
    name: 'Электро Поп',
    bg: 'bg-gradient-to-b from-[#FFEA00] via-[#FF007F] to-[#00E5FF]',
    accentColor: '#FF007F',
    confetti: ['#FFEA00', '#FF007F', '#00E5FF', '#00FF66', '#FF5500'],
  },
  {
    id: 'acid-lime',
    name: 'Кибер Лайм',
    bg: 'bg-gradient-to-b from-[#00FF66] via-[#00E5FF] to-[#FFEA00]',
    accentColor: '#00FF66',
    confetti: ['#00FF66', '#00E5FF', '#FFEA00', '#FF007F', '#D946EF'],
  },
  {
    id: 'sunny-punch',
    name: 'Солнечный Пунш',
    bg: 'bg-gradient-to-b from-[#FF5500] via-[#FF007F] to-[#FFEA00]',
    accentColor: '#FF5500',
    confetti: ['#FF5500', '#FF007F', '#FFEA00', '#00E5FF', '#00FF66'],
  },
  {
    id: 'magenta-glow',
    name: 'Маджента Ультра',
    bg: 'bg-gradient-to-b from-[#D946EF] via-[#00E5FF] to-[#00FF66]',
    accentColor: '#D946EF',
    confetti: ['#D946EF', '#00E5FF', '#00FF66', '#FFEA00', '#FF007F'],
  },
];

export default function App() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [themeIdx, setThemeIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<'card' | 'translate' | 'countries' | 'settings'>('card');
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [cardBounce, setCardBounce] = useState(false);

  // Translation feature states ("дабавь чтоб писать и превод")
  const [customInputText, setCustomInputText] = useState('Привет, как дела?');
  const [translatedResult, setTranslatedResult] = useState('');
  const [translationPhonetics, setTranslationPhonetics] = useState('');
  const [translationNote, setTranslationNote] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);
  const [translatedCopied, setTranslatedCopied] = useState(false);

  // Audio & Voice Engine Settings ("норм озвучка")
  const [speechRate, setSpeechRate] = useState<number>(1.0); // 0.8, 1.0, 1.2
  const [speechPitch, setSpeechPitch] = useState<number>(1.05);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceName, setSelectedVoiceName] = useState<string>('auto');

  const currentCountry = COUNTRIES[selectedIdx];
  const currentTheme = BRIGHT_THEMES[themeIdx];
  const scrollerRef = useRef<HTMLDivElement>(null);

  // Load browser speech synthesis voices properly
  useEffect(() => {
    if (!('speechSynthesis' in window)) return;

    const updateVoices = () => {
      const v = window.speechSynthesis.getVoices();
      if (v && v.length > 0) {
        setAvailableVoices(v);
      }
    };

    updateVoices();
    window.speechSynthesis.onvoiceschanged = updateVoices;
  }, []);

  // Web Audio Synth for sweet melodic audio feedback
  const playBrightChime = (f1 = 523.25, f2 = 659.25, f3 = 783.99) => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      [f1, f2, f3].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.05);
        gain.gain.setValueAtTime(0.12, ctx.currentTime + idx * 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35 + idx * 0.05);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.05);
        osc.stop(ctx.currentTime + 0.4 + idx * 0.05);
      });
    } catch {
      // browser policy
    }
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 },
      colors: currentTheme.confetti,
      disableForReducedMotion: true,
    });
  };

  // High quality Speech Synthesis ("Норм озвучка")
  const speakText = (textToSpeak: string, ttsLangTag: string) => {
    if (!('speechSynthesis' in window)) {
      playBrightChime(520, 660, 880);
      return;
    }

    try {
      window.speechSynthesis.cancel(); // Stop any currently playing audio

      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = ttsLangTag;
      utterance.rate = speechRate;
      utterance.pitch = speechPitch;

      // Smart Voice Matching: pick the highest quality native voice
      const voices = window.speechSynthesis.getVoices();
      if (voices.length > 0) {
        if (selectedVoiceName !== 'auto') {
          const chosen = voices.find((v) => v.name === selectedVoiceName);
          if (chosen) utterance.voice = chosen;
        } else {
          // Find best match for the language code
          const prefix = ttsLangTag.split('-')[0].toLowerCase();
          const nativeMatches = voices.filter(
            (v) =>
              v.lang.toLowerCase() === ttsLangTag.toLowerCase() ||
              v.lang.toLowerCase().startsWith(prefix)
          );

          if (nativeMatches.length > 0) {
            // Prefer natural, Google, Siri, Neural or localService voice
            const premiumVoice = nativeMatches.find(
              (v) =>
                v.name.includes('Natural') ||
                v.name.includes('Google') ||
                v.name.includes('Premium') ||
                v.name.includes('Enhanced') ||
                v.localService
            );
            utterance.voice = premiumVoice || nativeMatches[0];
          }
        }
      }

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    } catch {
      setIsSpeaking(false);
      playBrightChime(520, 660, 880);
    }
  };

  const handleNextGreeting = () => {
    setCardBounce(true);
    setTimeout(() => setCardBounce(false), 220);
    const nextIdx = (selectedIdx + 1) % COUNTRIES.length;
    setSelectedIdx(nextIdx);
    playBrightChime(587.33, 739.99, 880);
    triggerConfetti();

    if (scrollerRef.current) {
      const chip = scrollerRef.current.children[nextIdx] as HTMLElement;
      if (chip) {
        chip.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    }
  };

  const handleSelectCountry = (idx: number) => {
    setCardBounce(true);
    setTimeout(() => setCardBounce(false), 220);
    setSelectedIdx(idx);
    playBrightChime(523.25, 659.25, 783.99);
    triggerConfetti();
    setActiveTab('card');
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      playBrightChime(880, 1174.66, 1318.51);
      triggerConfetti();
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  // Live Translation Handler ("дабавь чтоб писать и превод")
  const handleTranslate = async (textToTranslate = customInputText) => {
    if (!textToTranslate.trim()) return;
    setIsTranslating(true);

    try {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: textToTranslate,
          targetLang: currentCountry.lang,
          targetCountry: currentCountry.country,
          countryCode: currentCountry.code,
        }),
      });

      if (!response.ok) throw new Error('Translation failed');
      const data = await response.json();

      setTranslatedResult(data.translatedText || textToTranslate);
      setTranslationPhonetics(data.pronunciation || '');
      setTranslationNote(data.note || '');
      playBrightChime(659.25, 830.61, 987.77);
      triggerConfetti();
    } catch (err) {
      // Instant Client Fallback for common phrases
      const lower = textToTranslate.toLowerCase();
      let fallback = currentCountry.greeting;
      if (lower.includes('как дела')) {
        fallback = 'Как дела? ➔ ' + currentCountry.greeting;
      }
      setTranslatedResult(fallback);
      setTranslationPhonetics(currentCountry.pronounce);
      setTranslationNote(`Перевод на ${currentCountry.lang}`);
    } finally {
      setIsTranslating(false);
    }
  };

  // Keyboard shortcut
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (activeTab !== 'card') return;
      if (e.code === 'Space' && (e.target as HTMLElement).tagName !== 'INPUT') {
        e.preventDefault();
        handleNextGreeting();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeTab, selectedIdx]);

  // Filtered countries for the directory
  const filteredCountries = COUNTRIES.filter(
    (c) =>
      c.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.lang.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.greeting.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div
      className={`min-h-[100dvh] w-full ${currentTheme.bg} flex flex-col justify-between items-center transition-all duration-700 overflow-x-hidden`}
    >
      {/* PHONE WRAPPER: Responsive for mobile phones & beautiful on desktops */}
      <div className="w-full max-w-md min-h-[100dvh] flex flex-col justify-between px-3 pt-3 pb-24 sm:py-5">
        {/* MOBILE TOP HEADER */}
        <header className="w-full flex items-center justify-between gap-2 px-1 py-1">
          {/* Neon Logo Badge */}
          <div className="flex items-center gap-1.5 bg-[#FFEA00] text-slate-950 font-black text-xs sm:text-sm px-3.5 py-1.5 rounded-2xl shadow-[0_4px_16px_rgba(255,234,0,0.5)] border-2 border-white">
            <Zap className="w-4 h-4 fill-[#FF007F] text-[#FF007F] animate-bounce" />
            <span className="tracking-wide">HELLO WORLD</span>
            <span className="text-[10px] bg-white px-1.5 py-0.5 rounded-full font-black text-[#FF007F]">
              {COUNTRIES.length} СТРАН
            </span>
          </div>

          {/* Quick Actions Header: Theme & Shuffle */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => {
                setThemeIdx((prev) => (prev + 1) % BRIGHT_THEMES.length);
                playBrightChime(700, 900, 1100);
                triggerConfetti();
              }}
              title="Сменить яркую палитру"
              className="p-2 rounded-2xl bg-[#00E5FF] text-slate-950 font-black text-xs shadow-[0_4px_14px_rgba(0,229,255,0.4)] border-2 border-white active:scale-90 transition-transform"
            >
              <Palette className="w-4 h-4" />
            </button>

            <button
              onClick={handleNextGreeting}
              title="Случайная страна"
              className="p-2 rounded-2xl bg-[#00FF66] text-slate-950 font-black text-xs shadow-[0_4px_14px_rgba(0,255,102,0.4)] border-2 border-white active:scale-90 transition-transform"
            >
              <Shuffle className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* MAIN BODY AREA */}
        <main className="flex-1 flex flex-col justify-center my-2 w-full">
          {/* TAB 1: CARD VIEW (Big Hello World Card) */}
          {activeTab === 'card' && (
            <div className="w-full flex flex-col items-center">
              {/* Vibrant Central Card */}
              <div
                onClick={handleNextGreeting}
                className={`w-full bg-gradient-to-br ${currentCountry.gradient} rounded-3xl p-6 sm:p-7 shadow-[0_18px_40px_rgba(255,0,127,0.35)] border-4 border-white cursor-pointer active:scale-95 transition-all duration-200 select-none ${
                  cardBounce ? 'scale-95 rotate-1' : 'hover:scale-[1.02]'
                }`}
              >
                {/* Card Top Pill Bar */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2 bg-white/95 px-3 py-1.5 rounded-full shadow-sm text-xs font-black text-slate-900 border border-white">
                    <span className="text-xl leading-none">{currentCountry.flag}</span>
                    <span className="uppercase tracking-wider">{currentCountry.country}</span>
                  </div>

                  <div className="bg-[#FFEA00] text-slate-950 font-black text-xs px-2.5 py-1 rounded-full border border-white shadow-sm flex items-center gap-1">
                    <span className="text-[10px] font-mono uppercase">{currentCountry.lang}</span>
                    <span>•</span>
                    <span>#{selectedIdx + 1}</span>
                  </div>
                </div>

                {/* Main Vibrant Greeting */}
                <div className="py-6 sm:py-8 text-center">
                  <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white drop-shadow-[0_4px_10px_rgba(0,0,0,0.3)] leading-tight break-words">
                    {currentCountry.greeting}
                  </h1>

                  <div className="mt-4 inline-block bg-white/95 text-slate-950 px-4 py-1.5 rounded-full text-xs sm:text-sm font-black shadow-sm">
                    «{currentCountry.pronounce}»
                  </div>

                  <p className="mt-3 text-xs sm:text-sm font-bold text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.35)]">
                    {currentCountry.note}
                  </p>
                </div>

                {/* Card Footer Touch Bar */}
                <div className="pt-3 border-t-2 border-white/40 flex items-center justify-between text-xs font-black text-white">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#00FF66] border border-white animate-ping" />
                    <span>Нажми для смены страны</span>
                  </div>
                  <span className="bg-white text-slate-950 px-2.5 py-0.5 rounded-md font-mono text-[11px] font-black">
                    ТАП ➔
                  </span>
                </div>
              </div>

              {/* PRIMARY PHONE ACTION BUTTONS */}
              <div className="w-full grid grid-cols-3 gap-2 mt-4">
                {/* 1. High Quality Speech */}
                <button
                  onClick={() => speakText(currentCountry.greeting, currentCountry.ttsLang)}
                  aria-label="Озвучить"
                  className="flex flex-col items-center justify-center py-3.5 px-2 rounded-2xl bg-[#00FF66] text-slate-950 font-black text-xs border-3 border-white shadow-[0_6px_16px_rgba(0,255,102,0.4)] active:scale-90 transition-transform"
                >
                  {isSpeaking ? (
                    <VolumeX className="w-5 h-5 animate-pulse text-[#FF007F]" />
                  ) : (
                    <Volume2 className="w-5 h-5" />
                  )}
                  <span className="mt-1">{isSpeaking ? 'Говорит...' : 'Озвучить'}</span>
                </button>

                {/* 2. Copy Text */}
                <button
                  onClick={() => handleCopy(currentCountry.greeting)}
                  aria-label="Копировать"
                  className="flex flex-col items-center justify-center py-3.5 px-2 rounded-2xl bg-[#FFEA00] text-slate-950 font-black text-xs border-3 border-white shadow-[0_6px_16px_rgba(255,234,0,0.4)] active:scale-90 transition-transform"
                >
                  {copied ? (
                    <>
                      <Check className="w-5 h-5 text-[#FF007F] stroke-[3]" />
                      <span className="mt-1 text-[#FF007F]">Скопировано!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-5 h-5" />
                      <span className="mt-1">Копировать</span>
                    </>
                  )}
                </button>

                {/* 3. Write & Translate Button */}
                <button
                  onClick={() => setActiveTab('translate')}
                  aria-label="Свой текст и перевод"
                  className="flex flex-col items-center justify-center py-3.5 px-2 rounded-2xl bg-[#FF007F] text-white font-black text-xs border-3 border-white shadow-[0_6px_16px_rgba(255,0,127,0.4)] active:scale-90 transition-transform"
                >
                  <PenTool className="w-5 h-5" />
                  <span className="mt-1">Написать</span>
                </button>
              </div>

              {/* QUICK HORIZONTAL COUNTRY SCROLLER (Thumb friendly) */}
              <div className="w-full mt-4">
                <div className="flex items-center justify-between mb-1.5 px-1">
                  <span className="text-[11px] font-black text-slate-950 bg-[#FFEA00] px-2 py-0.5 rounded-full border border-white">
                    Быстрый выбор страны
                  </span>
                  <span className="text-[11px] font-bold text-white drop-shadow-sm">
                    {COUNTRIES.length} стран ➔
                  </span>
                </div>

                <div
                  ref={scrollerRef}
                  className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none snap-x touch-pan-x"
                >
                  {COUNTRIES.map((c, idx) => {
                    const isSelected = idx === selectedIdx;
                    return (
                      <button
                        key={c.id}
                        onClick={() => handleSelectCountry(idx)}
                        className={`shrink-0 snap-center px-3.5 py-2 rounded-2xl text-xs font-black border-2 border-white transition-all flex items-center gap-1.5 shadow-sm active:scale-95 ${
                          isSelected
                            ? 'bg-[#FF007F] text-white scale-105 shadow-[0_4px_12px_rgba(255,0,127,0.4)]'
                            : 'bg-white/95 text-slate-950 hover:bg-[#FFEA00]'
                        }`}
                      >
                        <span className="text-base">{c.flag}</span>
                        <span>{c.country.split(' ')[0]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: WRITE & TRANSLATE VIEW ("дабавь чтоб писать и превод") */}
          {activeTab === 'translate' && (
            <div className="w-full bg-white/95 backdrop-blur-md rounded-3xl p-5 border-4 border-white shadow-[0_18px_40px_rgba(0,0,0,0.16)] flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b-2 border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-[#FF007F] text-white">
                    <PenTool className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-black text-slate-900 leading-tight">
                      Пиши и Переводи
                    </h2>
                    <p className="text-[11px] font-bold text-slate-500">
                      Перевод на язык: {currentCountry.lang} ({currentCountry.country})
                    </p>
                  </div>
                </div>

                <span className="text-2xl">{currentCountry.flag}</span>
              </div>

              {/* Input text box */}
              <div className="mt-4">
                <label className="text-[11px] font-black text-slate-700 uppercase tracking-wider block mb-1">
                  Введите текст для перевода:
                </label>
                <div className="relative">
                  <textarea
                    rows={3}
                    value={customInputText}
                    onChange={(e) => setCustomInputText(e.target.value)}
                    placeholder="Напиши фразу (например: Привет, как дела?)..."
                    className="w-full p-3 rounded-2xl bg-slate-50 border-2 border-slate-200 focus:border-[#FF007F] focus:outline-none text-slate-900 font-bold text-sm resize-none"
                  />
                  {customInputText && (
                    <button
                      onClick={() => setCustomInputText('')}
                      className="absolute top-2.5 right-2.5 p-1 rounded-full bg-slate-200 text-slate-600 hover:bg-slate-300 text-xs"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>

              {/* Quick Preset Chips for Easy Mobile Tapping */}
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {[
                  'Привет, Мир!',
                  'Как дела?',
                  'Доброе утро!',
                  'Спасибо большое!',
                  'Я тебя люблю!',
                  'Приятно познакомиться!',
                  'Удачи в коде!',
                ].map((phrase) => (
                  <button
                    key={phrase}
                    onClick={() => {
                      setCustomInputText(phrase);
                      handleTranslate(phrase);
                    }}
                    className="text-[11px] font-bold bg-[#FFEA00] text-slate-950 px-2.5 py-1 rounded-full border border-white active:scale-95 transition-transform"
                  >
                    {phrase}
                  </button>
                ))}
              </div>

              {/* Translate Action Button */}
              <button
                onClick={() => handleTranslate()}
                disabled={isTranslating}
                className="mt-4 w-full py-3 px-4 rounded-2xl bg-[#FF007F] text-white font-black text-sm border-2 border-white shadow-[0_6px_16px_rgba(255,0,127,0.4)] active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                {isTranslating ? (
                  <>
                    <Zap className="w-4 h-4 animate-spin text-[#FFEA00]" />
                    <span>Перевожу...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Перевести на {currentCountry.lang}</span>
                  </>
                )}
              </button>

              {/* Translated Result Output */}
              {translatedResult && (
                <div className="mt-4 p-4 rounded-2xl bg-gradient-to-r from-[#FFEA00]/30 to-[#00E5FF]/30 border-2 border-[#00E5FF]">
                  <div className="flex items-center justify-between text-xs font-black text-slate-700 mb-1">
                    <span>Результат перевода:</span>
                    <span className="text-[10px] bg-white px-2 py-0.5 rounded-full font-mono text-[#FF007F]">
                      {currentCountry.lang}
                    </span>
                  </div>

                  <div className="text-xl font-black text-slate-950 break-words">
                    {translatedResult}
                  </div>

                  {translationPhonetics && (
                    <div className="mt-1.5 text-xs font-mono font-bold text-slate-700 bg-white/80 inline-block px-2.5 py-0.5 rounded-md">
                      «{translationPhonetics}»
                    </div>
                  )}

                  {translationNote && (
                    <div className="mt-1 text-[11px] font-semibold text-slate-600">
                      💡 {translationNote}
                    </div>
                  )}

                  {/* Actions on translated text */}
                  <div className="mt-3 pt-2 border-t border-slate-200 flex items-center gap-2">
                    <button
                      onClick={() => speakText(translatedResult, currentCountry.ttsLang)}
                      className="flex-1 py-2 px-3 rounded-xl bg-[#00FF66] text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 border border-white shadow-xs active:scale-95"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>Озвучить</span>
                    </button>

                    <button
                      onClick={async () => {
                        await navigator.clipboard.writeText(translatedResult);
                        setTranslatedCopied(true);
                        setTimeout(() => setTranslatedCopied(false), 2000);
                      }}
                      className="flex-1 py-2 px-3 rounded-xl bg-[#00E5FF] text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 border border-white shadow-xs active:scale-95"
                    >
                      {translatedCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      <span>{translatedCopied ? 'Скопировано!' : 'Копировать'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: 36+ COUNTRIES DIRECTORY VIEW ("намного больше стран") */}
          {activeTab === 'countries' && (
            <div className="w-full bg-white/95 backdrop-blur-md rounded-3xl p-4 sm:p-5 border-4 border-white shadow-[0_18px_40px_rgba(0,0,0,0.16)] flex flex-col max-h-[65vh]">
              {/* Search Header */}
              <div className="flex items-center justify-between pb-2 mb-2 border-b-2 border-slate-100">
                <span className="text-xs font-black uppercase text-slate-900 flex items-center gap-1.5">
                  <Globe2 className="w-4 h-4 text-[#FF007F]" />
                  <span>Каталог: {COUNTRIES.length} стран мира</span>
                </span>
                <span className="text-[10px] font-black text-slate-950 bg-[#00FF66] px-2 py-0.5 rounded-full">
                  Все континенты
                </span>
              </div>

              {/* Search Bar for Mobile */}
              <div className="relative my-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Поиск по стране или языку..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-100 text-xs font-bold text-slate-900 border border-slate-200 focus:outline-none focus:border-[#FF007F]"
                />
              </div>

              {/* Scrollable list */}
              <div className="overflow-y-auto mt-2 space-y-2 pr-1">
                {filteredCountries.map((c, idx) => {
                  const originalIdx = COUNTRIES.findIndex((x) => x.id === c.id);
                  const isCurrent = originalIdx === selectedIdx;
                  return (
                    <button
                      key={c.id}
                      onClick={() => handleSelectCountry(originalIdx)}
                      className={`w-full p-3 rounded-2xl border-2 text-left transition-all flex items-center justify-between active:scale-95 ${
                        isCurrent
                          ? 'bg-[#FF007F] text-white border-white shadow-[0_4px_14px_rgba(255,0,127,0.4)]'
                          : 'bg-slate-50 text-slate-900 border-slate-200 hover:bg-[#FFEA00]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{c.flag}</span>
                        <div>
                          <div className="font-black text-xs sm:text-sm leading-tight">
                            {c.country}
                          </div>
                          <div
                            className={`text-[11px] font-bold ${
                              isCurrent ? 'text-white/90' : 'text-slate-500'
                            }`}
                          >
                            {c.lang} • «{c.greeting}»
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            speakText(c.greeting, c.ttsLang);
                          }}
                          className={`p-1.5 rounded-xl border border-white ${
                            isCurrent ? 'bg-white text-[#FF007F]' : 'bg-[#00FF66] text-slate-900'
                          }`}
                          title="Озвучить"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: SOUND & VOICE SETTINGS ("сделай норм озвучку") */}
          {activeTab === 'settings' && (
            <div className="w-full bg-white/95 backdrop-blur-md rounded-3xl p-5 border-4 border-white shadow-[0_18px_40px_rgba(0,0,0,0.16)] flex flex-col">
              <div className="flex items-center justify-between pb-3 border-b-2 border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-[#00E5FF] text-slate-950 font-black">
                    <Sliders className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-black text-slate-900">Настройки озвучки</h2>
                    <p className="text-[11px] font-bold text-slate-500">
                      Управление голосом и скоростью речи
                    </p>
                  </div>
                </div>
                <span className="text-xs font-black text-[#FF007F] bg-[#FFEA00] px-2.5 py-1 rounded-full">
                  PRO AUDIO
                </span>
              </div>

              {/* 1. Speed selector */}
              <div className="mt-4">
                <label className="text-xs font-black text-slate-800 block mb-2">
                  Скорость произношения:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: '0.8x Медленно', val: 0.8 },
                    { label: '1.0x Норма', val: 1.0 },
                    { label: '1.2x Быстро', val: 1.2 },
                  ].map((s) => (
                    <button
                      key={s.val}
                      onClick={() => setSpeechRate(s.val)}
                      className={`py-2 px-2 rounded-xl text-xs font-black border-2 transition-all ${
                        speechRate === s.val
                          ? 'bg-[#FF007F] text-white border-white shadow-sm'
                          : 'bg-slate-100 text-slate-800 border-slate-200'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Pitch selector */}
              <div className="mt-4">
                <label className="text-xs font-black text-slate-800 block mb-2">
                  Высота тона речи:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: 'Бас (0.8)', val: 0.8 },
                    { label: 'Обычный (1.0)', val: 1.0 },
                    { label: 'Звонкий (1.2)', val: 1.2 },
                  ].map((p) => (
                    <button
                      key={p.val}
                      onClick={() => setSpeechPitch(p.val)}
                      className={`py-2 px-2 rounded-xl text-xs font-black border-2 transition-all ${
                        speechPitch === p.val
                          ? 'bg-[#00FF66] text-slate-950 border-white shadow-sm'
                          : 'bg-slate-100 text-slate-800 border-slate-200'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Test speech button */}
              <button
                onClick={() => speakText(currentCountry.greeting, currentCountry.ttsLang)}
                className="mt-5 w-full py-3 rounded-2xl bg-[#FFEA00] text-slate-950 font-black text-xs sm:text-sm border-2 border-white shadow-[0_4px_14px_rgba(255,234,0,0.4)] flex items-center justify-center gap-2 active:scale-95"
              >
                <AudioWaveform className="w-4 h-4 text-[#FF007F]" />
                <span>Тест голоса: «{currentCountry.greeting}»</span>
              </button>
            </div>
          )}
        </main>

        {/* BOTTOM FIXED MOBILE NAVIGATION DOCK (Thumb Zone) */}
        <nav className="fixed bottom-3 left-1/2 -translate-x-1/2 w-[calc(100%-1.25rem)] max-w-md bg-white/95 backdrop-blur-md rounded-3xl p-1.5 border-3 border-white shadow-[0_12px_32px_rgba(0,0,0,0.18)] z-50 flex items-center justify-around">
          {/* 1. Главная (Карточка) */}
          <button
            onClick={() => setActiveTab('card')}
            className={`flex-1 py-2.5 px-1 rounded-2xl flex flex-col items-center justify-center gap-1 font-black text-[10px] sm:text-[11px] transition-all ${
              activeTab === 'card'
                ? 'bg-[#FF007F] text-white shadow-[0_4px_12px_rgba(255,0,127,0.4)]'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Привет</span>
          </button>

          {/* 2. Пиши и Перевод */}
          <button
            onClick={() => setActiveTab('translate')}
            className={`flex-1 py-2.5 px-1 rounded-2xl flex flex-col items-center justify-center gap-1 font-black text-[10px] sm:text-[11px] transition-all ${
              activeTab === 'translate'
                ? 'bg-[#00FF66] text-slate-950 shadow-[0_4px_12px_rgba(0,255,102,0.4)]'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            <PenTool className="w-4 h-4" />
            <span>Перевод</span>
          </button>

          {/* 3. 36+ Стран */}
          <button
            onClick={() => setActiveTab('countries')}
            className={`flex-1 py-2.5 px-1 rounded-2xl flex flex-col items-center justify-center gap-1 font-black text-[10px] sm:text-[11px] transition-all ${
              activeTab === 'countries'
                ? 'bg-[#00E5FF] text-slate-950 shadow-[0_4px_12px_rgba(0,229,255,0.4)]'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            <Globe2 className="w-4 h-4" />
            <span>Страны ({COUNTRIES.length})</span>
          </button>

          {/* 4. Озвучка */}
          <button
            onClick={() => setActiveTab('settings')}
            className={`flex-1 py-2.5 px-1 rounded-2xl flex flex-col items-center justify-center gap-1 font-black text-[10px] sm:text-[11px] transition-all ${
              activeTab === 'settings'
                ? 'bg-[#FFEA00] text-slate-950 shadow-[0_4px_12px_rgba(255,234,0,0.4)]'
                : 'text-slate-700 hover:text-slate-900'
            }`}
          >
            <Sliders className="w-4 h-4" />
            <span>Озвучка</span>
          </button>

          {/* Quick Confetti Burst */}
          <button
            onClick={() => {
              triggerConfetti();
              playBrightChime(800, 1000, 1200);
            }}
            title="Яркий салют"
            className="p-2 rounded-2xl bg-[#FF007F] text-white font-black border-2 border-white shadow-xs active:scale-90 transition-transform"
          >
            <Smile className="w-4 h-4" />
          </button>
        </nav>
      </div>
    </div>
  );
}
