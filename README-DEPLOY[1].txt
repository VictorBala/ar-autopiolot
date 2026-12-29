Deploy free on Render:
1. render.com > New > Web Service > Upload / connect GitHub with these files (or use Deploy from zip via GitHub)
2. Build: npm install   Start: npm start
3. Environment variables:
VAPI_PRIVATE_KEY=your private key
VAPI_ASSISTANT_ID=your assistant id
VAPI_PHONE_NUMBER_ID=your phone number id
4. Deploy. Copy URL e.g. https://ar-autopilot.onrender.com
5. Open URL/health - should show {"ok":true,...}
6. Paste URL into Prototype > Phone Integration > Backend URL > Save > Test Connection
