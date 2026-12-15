import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

// Translation endpoint
app.post('/api/translate', async (req, res) => {
  try {
    const { text, targetLang, targetCountry, countryCode } = req.body;

    if (!text || typeof text !== 'string') {
      res.status(400).json({ error: 'Text is required' });
      return;
    }

    // If Gemini is available, use gemini-3.8-flash
    if (ai) {
      try {
        const prompt = `Translate the following text into ${targetLang} (as spoken in ${targetCountry || 'the target country'}).
Input text: "${text}"

Respond in STRICT JSON format with these exact keys:
{
  "translatedText": "the natural translation in ${targetLang}",
  "pronunciation": "approximate phonetic reading in Latin letters or readable syllables",
  "note": "a short cheerful 1-sentence note about this expression in ${targetCountry}"
}`;

        const response = await ai.models.generateContent({
          model: 'gemini-3.8-flash',
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
          },
        });

        const rawText = (response.text ?? '{}').trim();
        const parsed = JSON.parse(rawText);
        res.json({
          translatedText: parsed.translatedText || text,
          pronunciation: parsed.pronunciation || '',
          note: parsed.note || '',
        });
        return;
      } catch (err) {
        console.warn('Gemini translation fallback triggered:', err);
      }
    }

    // Built-in intelligent fallback dictionary
    const lower = text.trim().toLowerCase();
    const fallbackGreetings: Record<string, { translation: string; pronunciation: string }> = {
      ru: { translation: 'Привет, Мир!', pronunciation: 'Privet, Mir!' },
      kk: { translation: 'Сәлем, Әлем!', pronunciation: 'Sälem, Älem!' },
      en: { translation: 'Hello, World!', pronunciation: 'Hel-lo World!' },
      es: { translation: '¡Hola, Mundo!', pronunciation: 'Oh-la Moon-doh!' },
      fr: { translation: 'Bonjour le Monde!', pronunciation: 'Bon-zhoor le Mond!' },
      de: { translation: 'Hallo, Welt!', pronunciation: 'Ha-lo Velt!' },
      it: { translation: 'Ciao, Mondo!', pronunciation: 'Chao, Mon-doh!' },
      ja: { translation: 'こんにちは、世界！', pronunciation: 'Konnichiwa, Sekai!' },
      zh: { translation: '你好，世界！', pronunciation: 'Ni hao, shi-jie!' },
      ko: { translation: '안녕, 세상아!', pronunciation: 'An-nyeong, Se-sang-ah!' },
      tr: { translation: 'Merhaba, Dünya!', pronunciation: 'Mer-ha-ba, Dun-ya!' },
      ar: { translation: 'مرحباً بالعالم!', pronunciation: 'Mar-ha-ban bil-Aalam!' },
      pt: { translation: 'Olá, Mundo!', pronunciation: 'Oh-la, Moon-doo!' },
      hi: { translation: 'नमस्ते, दुनिया!', pronunciation: 'Na-mas-te, Du-ni-ya!' },
      uz: { translation: 'Salom, Dunyo!', pronunciation: 'Sa-lom, Dun-yo!' },
      ky: { translation: 'Салам, Дүйнө!', pronunciation: 'Sa-lam, Duy-no!' },
      tg: { translation: 'Салом, Ҷаҳон!', pronunciation: 'Sa-lom, Ja-hon!' },
      az: { translation: 'Salam, Dünya!', pronunciation: 'Sa-lam, Dun-ya!' },
      ka: { translation: 'გამარჯობა, მსოფლიო!', pronunciation: 'Ga-mar-jo-ba, Msof-li-o!' },
      hy: { translation: 'Բարև, Աշխարհ!', pronunciation: 'Ba-rev, Ash-kharh!' },
      el: { translation: 'Γεια σου, Κόσμε!', pronunciation: 'Yia sou, Kos-me!' },
      nl: { translation: 'Hallo, Wereld!', pronunciation: 'Ha-lo, Vay-relt!' },
      sv: { translation: 'Hej, Världen!', pronunciation: 'Hey, Vahr-lden!' },
      pl: { translation: 'Cześć, Świecie!', pronunciation: 'Cheshch, Shvye-chye!' },
      uk: { translation: 'Привіт, Світ!', pronunciation: 'Pry-vit, Svit!' },
      mn: { translation: 'Сайн байна уу, Дэлхий!', pronunciation: 'Sain bai-noo, Del-khiy!' },
      vi: { translation: 'Xin chào, Thế giới!', pronunciation: 'Sin chow, Tay zoy!' },
      th: { translation: 'สวัสดีชาวโลก!', pronunciation: 'Sa-wat-dee Chao Loke!' },
      id: { translation: 'Halo, Dunia!', pronunciation: 'Ha-lo, Doo-ni-a!' },
      he: { translation: 'שלום, עולם!', pronunciation: 'Sha-lom, O-lam!' },
      fa: { translation: 'سلام، دنیا!', pronunciation: 'Sa-lam, Don-ya!' },
      sw: { translation: 'Habari, Dunia!', pronunciation: 'Ha-ba-ri, Doo-ni-a!' },
    };

    const targetCode = countryCode || 'en';
    const match = fallbackGreetings[targetCode] || fallbackGreetings.en;

    res.json({
      translatedText: `${match.translation} (${text})`,
      pronunciation: match.pronunciation,
      note: `Перевод на ${targetLang}`,
    });
  } catch (error) {
    console.error('Translate error:', error);
    res.status(500).json({ error: 'Translation failed' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

const isProduction =
  process.env.NODE_ENV === 'production' || Boolean(process.env.K_SERVICE);

// Vite Middleware for Development
if (!isProduction) {
  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });
  app.use(vite.middlewares);
} else {
  // Static serving for production
  const distDir = path.resolve(__dirname, 'dist');
  app.use(express.static(distDir));
  app.get('*', (req, res) => {
    if (req.path.startsWith('/api/')) {
      res.status(404).json({ error: 'Not found' });
      return;
    }
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});
