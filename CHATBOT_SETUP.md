# MEDIVISION Chatbot Setup Guide

## 🤖 AI-Powered Medical Assistant (Dr. Jarvis)

The chatbot uses **Groq AI** with a comprehensive medical knowledge base to provide accurate, real-time answers about TB and Pneumonia.

## ✅ Features

- **Smart RAG System**: Retrieves relevant medical knowledge from curated knowledge base
- **Groq AI Integration**: Fast, accurate responses using Llama-3.3-70b
- **Voice Input**: Speech recognition for hands-free questions
- **Voice Output**: Text-to-speech for spoken answers
- **Medical Report Upload**: Analyze X-rays and medical reports
- **Conversation Memory**: Maintains context across the conversation

## 🚀 Setup Instructions

### Step 1: Get Your FREE Groq API Key

1. Go to [https://console.groq.com](https://console.groq.com)
2. Sign up for a free account
3. Navigate to API Keys section
4. Click "Create API Key"
5. Copy your API key (starts with `gsk_`)

### Step 2: Configure Backend

1. Navigate to the `backend` folder
2. Create a `.env` file (or rename `.env.example` to `.env`)
3. Add your Groq API key:

```env
GROQ_API_KEY=gsk_your_actual_api_key_here
```

### Step 3: Install Dependencies

```bash
cd backend
npm install
```

### Step 4: Start the Backend Server

```bash
npm start
```

You should see:
```
✅ RAG Service initialized with comprehensive medical knowledge base
   - TB Knowledge: Loaded
   - Pneumonia Knowledge: Loaded
   - Groq AI: Ready
```

### Step 5: Test the Chatbot

1. Open the frontend: `http://localhost:3000`
2. Login as a patient
3. Navigate to "Talk to Dr. Jarvis"
4. Ask questions like:
   - "What are the symptoms of TB?"
   - "How is pneumonia treated?"
   - "What does my X-ray show?"

## 🎤 Voice Features

### Voice Input (Microphone)
- Click the **microphone icon** to start voice input
- Speak your question clearly
- The bot will transcribe and respond

### Voice Output (Speaker)
- Click the **speaker icon** to enable/disable voice responses
- Dr. Jarvis will read answers aloud
- Click again while speaking to stop

**Browser Compatibility**:
- ✅ Chrome/Edge: Full support
- ✅ Safari: Full support
- ⚠️ Firefox: Limited support

## 📚 Knowledge Base

The chatbot uses curated medical knowledge stored in:
- `backend/data/knowledge_base/tb_knowledge.json`
- `backend/data/knowledge_base/pneumonia_knowledge.json`

This ensures:
- ✅ Accurate, verified medical information
- ✅ No hallucinations or made-up facts
- ✅ Consistent, reliable answers
- ✅ Works even if Groq API is down (fallback mode)

## 🔧 Troubleshooting

### "Groq API error"
- Check your API key in `.env` file
- Verify you have internet connection
- Check Groq API status: https://status.groq.com

### Voice not working
- Grant microphone permissions in browser
- Use Chrome or Edge for best results
- Check browser console for errors

### Chatbot giving generic responses
- Verify knowledge base files exist in `backend/data/knowledge_base/`
- Check backend console for initialization messages
- Restart backend server

## 🎯 How It Works

1. **User asks a question** → Frontend sends to backend
2. **Backend retrieves relevant knowledge** → Searches knowledge base for TB/Pneumonia info
3. **Groq AI processes** → Uses Llama-3.3-70b to generate natural, accurate response
4. **Response returned** → Answer sent back to user (with voice if enabled)

## 📝 API Endpoints

- `POST /api/chat/message` - Send chat message
- `POST /api/chat/upload` - Upload medical report
- `POST /api/chat/clear` - Clear conversation
- `GET /api/chat/health` - Health check

## 💡 Tips for Best Results

1. **Be specific**: Ask clear questions about TB or Pneumonia
2. **Upload reports**: Get specific insights about your X-rays
3. **Use voice**: Natural conversation with voice input/output
4. **Follow-up questions**: The bot remembers conversation context

## 🆓 Cost

- **Groq API**: FREE (generous free tier)
- **Knowledge Base**: Local (no external costs)
- **Total**: $0 to run!

## 📞 Support

If you encounter issues:
1. Check browser console for errors
2. Check backend logs for error messages
3. Verify all dependencies are installed
4. Ensure API key is correct

---

**Built with ❤️ for MEDIVISION**
