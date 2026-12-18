# NS Study Academy AI हेल्पलाइन सेटअप

यह सुविधा मौजूदा GitHub Pages वेबसाइट के साथ जोड़ी गई है। GitHub Pages केवल static files serve करता है, इसलिए AI API key को सुरक्षित रखने के लिए अलग Cloudflare Worker backend रखा गया है।

## फाइलें
- `ai-help.html`: मोबाइल-फ्रेंडली हिंदी चैट पेज।
- `worker/ai-help.js`: सुरक्षित backend; OpenAI Responses API को कॉल करता है।
- `index.html`: होम स्क्रीन और नीचे के नेविगेशन में AI हेल्पलाइन लिंक।

## चालू करने के लिए जरूरी अंतिम सेटअप
**Cloudflare और API billing/account का काम अभिभावक/वयस्क की मदद से करें।** API key या भुगतान विवरण ChatGPT, GitHub repo, वेबसाइट के JavaScript, या किसी सार्वजनिक जगह पर न डालें।

1. अभिभावक Cloudflare खाते में Worker बनाकर `worker/ai-help.js` का कोड deploy करें।
2. Worker के Settings → Variables and Secrets में `OPENAI_API_KEY` नाम का Secret जोड़ें। इसकी value केवल Cloudflare Secret field में डालें; इसे repo में न लिखें।
3. वैकल्पिक variable `OPENAI_MODEL` में उपलब्ध API model का नाम रखा जा सकता है। डिफॉल्ट `gpt-6-luna` है; खाते में उपलब्धता/मूल्य पहले जाँचें।
4. वैकल्पिक `ALLOWED_ORIGIN` का मान `https://chauhanniraj3995-stack.github.io` रखें।
5. Worker deploy होने पर उसका HTTPS URL मिलेगा। `ai-help.html` में `AI_API_URL` की placeholder value को उसी Worker URL से बदलकर commit करें।
6. वेबसाइट खोलकर एक सामान्य पढ़ाई का सवाल भेजकर जाँचें।

## सुरक्षा और सीमाएँ
- API key browser या GitHub repository में नहीं जाती।
- Backend केवल POST स्वीकार करता है, origin जाँचता है और संदेश आकार/संख्या सीमित करता है।
- Responses API request में `store: false` रखा गया है।
- API उपयोग पर खर्च हो सकता है; अभिभावक usage/budget limits और billing देखे।
- Worker deploy और secret configuration के बिना चैट पेज दिखाई देगा, लेकिन AI उत्तर नहीं देगा।
