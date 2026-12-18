# NS Study Academy

A mobile-first study website for Bihar Board Class 12 learners.

## Included
- Six subject areas: Physics, Chemistry, Biology, Mathematics, Hindi and English.
- Chapter lists and estimated study durations for all listed chapters.
- 105 starter MCQs, with at least one chapter-tagged question for every listed chapter, plus short explanations.
- Chapter-wise practice, whole-subject mixed practice and a full mixed test.
- Answer feedback and progress counters saved in the browser on the same device.
- A short practice model set for each subject, plus links to the BSEB model-paper directory and a clearly labeled third-party mirror index.
- Printable sample notes, a repeated-topic practice page, and a chapter-wise starter subjective Q&A page covering all six listed subjects.

## Important limitations
- The 105 MCQs are a starter bank, not a complete question bank or a guarantee of exam questions. Several chapters have only one starter question.
- The notes page still contains selected short examples, not complete chapter-wise notes.
- The subjective page is a starter set (one question per listed chapter), not a complete board-question archive; answers should be checked against the current prescribed textbook and syllabus.
- Academy practice sets are not official BSEB papers. A question is not called a verified PYQ unless it is checked against the original paper.
- Progress is stored locally in the browser and may not carry over to another device or browser.
- This is an independent student project, not an official BSEB app.

## Run locally
Open `index.html` in a browser. For install/offline support, serve this folder over HTTPS or localhost so the service worker can register.

## Deploy
GitHub Pages is configured for the `main` branch and root folder in repository Settings → Pages.


## AI हेल्पलाइन
- मोबाइल-फ्रेंडली हिंदी AI चैट पेज: `ai-help.html`.
- सुरक्षित Cloudflare Worker backend: `worker/ai-help.js`.
- Cloudflare secret, model और deploy निर्देश: `AI-HELPLINE-SETUP.md`.
- Worker deploy और secret configure होने तक चैट पेज live AI जवाब नहीं देगा; API key को कभी frontend या GitHub में न रखें.
