# NS Study Academy Live Class — Cloudflare Worker Setup

यह LiveKit token backend अलग Worker है। मौजूदा AI Worker को न बदलें।

## 1. Cloudflare में नया Worker
1. अभिभावक/वयस्क की मदद से Cloudflare Dashboard खोलें।
2. Workers & Pages → Create → Worker चुनें।
3. नाम रखें: ns-livekit-token
4. Deploy करें, फिर Edit code खोलें।
5. इस repo की worker/livekit-token.js का पूरा कोड वहाँ paste करके Save and Deploy करें।

## 2. Worker secrets / variables
Worker → Settings → Variables and Secrets में ये values जोड़ें:
- Secret LIVEKIT_API_KEY = LiveKit project की API Key
- Secret LIVEKIT_API_SECRET = LiveKit API Secret
- Variable LIVEKIT_URL = LiveKit Server URL (wss:// से शुरू)
- Variable FIREBASE_API_KEY = firebase-config.js में मौजूद Firebase Web API key
- Variable FIREBASE_PROJECT_ID = ns-study-academy-e0037
- Variable ALLOWED_ORIGIN = https://chauhanniraj3995-stack.github.io

API Secret केवल Cloudflare Secret field में डालें। उसे ChatGPT, GitHub या वेबसाइट में न डालें।

## 3. वेबसाइट में Worker URL
Deploy के बाद Worker का HTTPS URL मिलेगा। live.html में TOKEN_ENDPOINT की placeholder value को उस URL से बदलें। फिर GitHub में live.html commit करें।

## 4. टेस्ट
- वेबसाइट में Teacher Google अकाउंट से लॉगिन करें।
- Teacher को Firestore teacherApprovals/{uid} में approved=true होना चाहिए; Admin UID को host अनुमति पहले से है।
- Host में Room Code ns-class-01 रखकर Live शुरू करें।
- दूसरे फोन/ब्राउज़र में Student अकाउंट से वही Room Code डालकर Student View दबाएँ।
- Browser में Camera और Microphone की अनुमति दें।

## सुरक्षा और सीमा
- Worker Firebase ID token verify करता है।
- Host अनुमति केवल Admin UID या approved teacher को मिलती है।
- Student token में publish अनुमति बंद रहती है।
- प्रत्येक token एक घंटे में expire होता है।
- यह शुरुआती live audio/video test है; chat, recording, moderator controls और production monitoring अभी शामिल नहीं हैं।
