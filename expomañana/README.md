# 🥗 NutriBOT - Asistente de Nutrición con IA

Chatbot inteligente de nutrición potenciado por Google Gemini 2.0.

## 🌟 Características

- 💬 Chat interactivo con memoria de conversación
- 🤖 Integración con Google Gemini 2.0 Flash
- 🥑 Personalidad de nutricionista experto
- 🎨 Diseño moderno con tema "Fresh Green"
- 📱 Interfaz responsive

## 🚀 Instalación

1. Clona este repositorio
2. Obtén una API key de [Google AI Studio](https://aistudio.google.com/)
3. Abre `script.js` y reemplaza `YOUR_API_KEY_HERE` con tu clave
4. Abre `index.html` en tu navegador

## 📁 Estructura

- `index.html` - Página principal con landing page
- `pagetwo.html` - Chat de pantalla completa
- `script.js` - Lógica del chatbot + API de Gemini
- `styles.css` - Estilos del tema

## ⚙️ Configuración

### API Key
Edita `script.js` línea 17:
```javascript
const API_KEY = "TU_API_KEY_AQUI";
```

### Personalidad del Bot
Edita `script.js` línea 20 para cambiar las instrucciones del nutricionista.

## 🔒 Seguridad

**IMPORTANTE**: No compartas tu API key públicamente. Para producción, usa variables de entorno o backend functions.

## 📄 Licencia

MIT
