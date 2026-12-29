# ELORA EDUCATION: hatua za kuwasha
1. Firebase: washa Realtime Database; nakili URL yake kwenye js/firebase.js. Weka database.rules.json kwenye tab ya Rules.
2. Authentication: washa Email/Password, ongeza user wako. Nakili UID, kisha kwenye database weka admins/<UID> = true (boolean).
3. Groq: FUTA key ya zamani, tengeneza mpya.
4. Pakia folder hili GitHub (repo private), kisha import Vercel. Environment variables:
   - GROQ_API_KEY
   - FIREBASE_DATABASE_URL
   - FIREBASE_SERVICE_ACCOUNT (Firebase > Project settings > Service accounts > Generate new private key; bandika JSON yote. Usiiweke GitHub.)
5. Weka address ya Vercel kwenye MainActivity.java (SITE).
6. GitHub > Actions > APK: pakua elora-apk na u-install.
Admin: https://ADDRESS-YAKO/admin.html
Notification inaonekana app ikiwa imefungwa au iko background.
