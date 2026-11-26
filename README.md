# 🎬 مشروع ClipCraft AI - صانع سكريبتات الفيديو الفيروسية

تم تنظيم وربط المشروع بالكامل وفق أفضل المعايير البرمجية:
فصل ملفات **HTML** و **CSS** و **JavaScript** وربطها بقاعدة بيانات **Firebase Firestore** و **Firebase Analytics**.

---

## 📁 هيكل الملفات المنظم (Project Structure)

```text
Ai generator/
├── index.html                   # صفحة التطبيق الرئيسية وواجهة المستخدم
├── تشغيل_الموقع.bat              # تشغيل الموقع بسيرفر محلي بنقرة واحدة
├── css/
│   └── style.css                # ملف التنسيقات، المؤثرات البصرية، ونوافذ العرض
├── js/
│   ├── firebase-config.js       # إعدادات وتهيئة Firebase و Firestore و Analytics
│   └── app.js                   # المنطق البرمجي (التوليد، النسخ، التصدير، الصوت، وحفظ السكريبتات)
├── DESIGN.md                    # مواصفات التصميم
├── screen.png                   # لقطة معاينة واجهة التطبيق
└── README.md                    # هذا الدليل التوضيحي
```

---

## 🔗 كيف تم ربط الملفات ببعضها؟

### 1. ربط ملف الـ CSS بـ HTML:
تم ربطه داخل وسم `<head>` في `index.html`:
```html
<link rel="stylesheet" href="css/style.css"/>
```

### 2. ربط ملف الـ JavaScript بـ HTML:
تم ربطه في نهاية `<body>` في `index.html` كنظام وحدات **ES Modules**:
```html
<script type="module" src="js/app.js"></script>
```

### 3. ربط Firebase بالـ JavaScript:
في ملف `js/firebase-config.js` يتم استيراد حزم Firebase الرسمية (الإصدار 13.3.0) وتصدير قاعدة البيانات ودوال حفظ واسترجاع السكريبتات:
```javascript
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.3.0/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/13.3.0/firebase-firestore.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.3.0/firebase-analytics.js";

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const analytics = getAnalytics(app);
```

وفي ملف `js/app.js` يتم استدعاء دوال التعامل مع Firebase:
```javascript
import { 
  saveScriptToFirestore, 
  saveFavoriteScript, 
  fetchRecentScripts, 
  trackAnalyticsEvent 
} from "./firebase-config.js";
```

---

## 🔥 مميزات الربط مع Firebase المضافة:

1. **الحفظ التلقائي للسكريبتات في Firestore (`generated_scripts` Collection):**
   - بمجرد الضغط على زر **✨ توليد السكريبت بالذكاء الاصطناعي**، يتم حفظ السكريبت كاملاً (العنوان، الخطاف الفيروسي Hook، توجيهات التصوير البصرية، المؤثرات الصوتية، المشاهد الأربعة وتوقيتاتها، والهاشتاجات) مباشرة في مجموعة `generated_scripts` مع التوقيت الدقيق `serverTimestamp()`.

2. **حفظ المفضلة (`favorite_scripts` Collection):**
   - عند الضغط على أيقونة الإشارة المرجعية/المفضلة ⭐، يتم حفظ السكريبت في مجموعة المفضلة.

3. **سجل السكريبتات المحفوظة (Saved Scripts Modal):**
   - عند الضغط على **Saved Scripts** في القائمة الجانبية أو العلوية، يتم جلب السكريبتات المحفوظة من Firebase Firestore مع إمكانية إعادة تحميل أي سكريبت بضغطة زر داخل المحرر.

4. **تتبع التحليلات (Firebase Analytics):**
   - تسجيل أحداث التوليد وتغيير النبرة (Tone) واختيار المنصات (Reels / TikTok / Shorts) لتتبع تفاعل المستخدمين.

---

## 🚀 كيفية تشغيل الموقع:

### الطريقة الأولى (الأسهل بنقرة واحدة):
- اضغط نقرتين مزدوجتين على ملف **`تشغيل_الموقع.bat`**.
- سيقوم تلقائياً بتشغيل سيرفر محلي وفتح الموقع في متصفحك على الرابط: `http://localhost:8081`.

### الطريقة الثانية (عبر VS Code):
- افتح مجلد `Ai generator` في برنامج **VS Code**.
- اضغط كليك يمين على `index.html` واختر **Open with Live Server**.
