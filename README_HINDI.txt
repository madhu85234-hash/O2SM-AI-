MADHU AI — नया शुरुआती पैकेज

इस पैकेज में:
- Android/मोबाइल के लिए installable web app (PWA)
- Node.js सर्वर
- Gemini API से असली चैट कनेक्शन
- हिंदी/English चैट, ब्राउज़र speech-to-text और text-to-speech
- कोई demo/fake जवाब नहीं

महत्वपूर्ण:
यह पैकेज तैयार स्रोत-कोड है; अभी इंटरनेट पर deploy नहीं हुआ है।
इसे चलाने के लिए Render पर deploy करना और GEMINI_API_KEY को Render की Environment में Secret के रूप में जोड़ना जरूरी है।
API Key को index.html या किसी सार्वजनिक फाइल में कभी न डालें।

Render पर प्रकाशित करने का सामान्य तरीका:
1. इस ZIP को डाउनलोड करके Extract करें।
2. GitHub पर नया repository बनाकर इस ZIP की फाइलें (ZIP के अंदर की फाइलें) अपलोड करें।
3. Render Dashboard > New > Web Service > GitHub repository चुनें।
4. Build Command: npm install
5. Start Command: npm start
6. Environment में GEMINI_API_KEY नाम की Secret जोड़ें और अपनी Gemini API Key उसमें डालें।
7. Deploy पूरा होने पर Render का https://....onrender.com URL खोलें।
8. /health खोलकर apiKeyConfigured:true देखें।
9. Android Chrome में मुख्य URL खोलें > तीन डॉट > Add to Home screen / Install app।

सुरक्षा:
- अपनी Gemini API Key किसी चैट, स्क्रीनशॉट या HTML में साझा न करें।
- Free hosting में सेवा निष्क्रिय होने पर पहली बार खुलने में समय लग सकता है।
- माइक की सुविधा Android Chrome/browser support और microphone permission पर निर्भर है।
- “Hello MADHU” हमेशा बैकग्राउंड में सुनने वाला wake-word अभी शामिल नहीं है; Android पर इसके लिए अलग native app और अतिरिक्त permissions की जरूरत होती है।
