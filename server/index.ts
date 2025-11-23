import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { GoogleGenerativeAI } from '@google/generative-ai';

const app = express();
app.use(cors());
app.use(express.json());

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  throw new Error('GEMINI_API_KEY não definido no .env');
}

const genAI = new GoogleGenerativeAI(apiKey);

// modelo texto; pode trocar para outro modelo suportado
const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

app.post('/chat', async (req, res) => {
  console.log('Requisição /chat recebida:', req.body);

  try {
    const { message } = req.body as { message: string };

    if (!message) {
      return res.status(400).json({ error: 'message é obrigatório' });
    }

    // Só para garantir que a API key está chegando
    console.log('GEMINI_API_KEY prefix:', process.env.GEMINI_API_KEY?.slice(0, 8));

    const result = await model.generateContent(message);
    const response = await result.response;
    const text = response.text();

    return res.json({ reply: text });
  } catch (err: any) {
    console.error('Erro no /chat:', err);
    return res.status(500).json({
      error: 'Erro ao gerar resposta do Gemini',
      detail: err?.message ?? 'erro sem mensagem',
    });
  }
});


const port = process.env.PORT || 3000;
app.listen(port, '0.0.0.0', () => {
  console.log(`Servidor Gemini rodando na porta ${port}`);
});

