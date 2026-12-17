# NS Study Academy — Firebase लॉगिन सेटअप

यह वेबसाइट GitHub Pages पर है। Google लॉगिन और मोबाइल OTP के लिए Firebase Authentication आवश्यक है।

## 1. Firebase प्रोजेक्ट
1. अभिभावक की मदद से https://console.firebase.google.com/ खोलें और अपने Google खाते से लॉगिन करें।
2. **Create a project** चुनें और नाम `NS Study Academy` रखें।
3. प्रोजेक्ट में **Add app → Web (</>)** चुनें। ऐप का नाम `NS Study Academy Website` रखें।
4. Firebase द्वारा दिखाई गई Web App config कॉपी करें।

## 2. वेबसाइट कॉन्फ़िगरेशन
1. GitHub repository में `firebase-config.js.example` खोलें।
2. उसकी कॉपी बनाकर नाम `firebase-config.js` रखें।
3. Firebase Web App config के मान भरें। यह सार्वजनिक browser config है; इसमें कोई पासवर्ड या OTP नहीं डालना है।

## 3. Authentication चालू करें
Firebase Console → **Authentication → Get started → Sign-in method**:
- **Google** provider Enable करें।
- **Phone** provider Enable करें।
- Google provider में support email चुनें।
- Phone provider में SMS region policy को भारत के लिए सही तरह सेट करें। SMS quotas/charges और Firebase की शर्तें पहले जाँचें।

## 4. Authorized domain
Authentication → Settings → Authorized domains में यह domain जोड़ें:
`chauhanniraj3995-stack.github.io`

## 5. सुरक्षा और प्रकाशन
- OTP, passwords, private keys या service-account JSON कभी GitHub में commit न करें।
- Firebase Web config अकेले access control नहीं है। Firestore/Storage Rules में user authentication और ownership rules लगाना जरूरी है।
- अभी login page तैयार है, लेकिन मुख्य वेबसाइट पर login gate तब तक नहीं लगाया जाएगा जब तक Firebase config और provider setup सत्यापित न हो जाएँ। GitHub Pages पर रखी PDF/HTML फाइलें सीधे URL से खुल सकती हैं; वास्तविक paid/private सामग्री के लिए सुरक्षित backend या protected storage चाहिए।
- Phone sign-in में reCAPTCHA और SMS quotas लागू हो सकते हैं; SMS सेवा को असीमित या हमेशा मुफ्त न मानें।
