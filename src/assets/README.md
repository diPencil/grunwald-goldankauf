# إضافة صورة المتجر

## الخطوات المطلوبة:

1. **احفظ الصورة** بالاسم: `store-image.jpg`
2. **ضعها في المجلد**: `src/assets/store-image.jpg`
3. **تأكد من الصيغة**: JPG أو PNG

## بعد إضافة الصورة:

ستحتاج إلى تعديل الكود في `src/components/UeberUnsSection.tsx`:

```tsx
// استبدل هذا السطر:
<div className="w-full h-full bg-gradient-to-br from-[#0b0e0c] to-[#123025] flex items-center justify-center">

// بهذا:
<img 
  src="/src/assets/store-image.jpg" 
  alt="SCHÜTZEN GOLDSTUBE Store Interior" 
  className="w-full h-full object-cover"
/>
```

أو يمكنك استخدام import:
```tsx
import storeImage from '../assets/store-image.jpg';

// ثم استخدم:
<img src={storeImage} alt="Store Interior" className="w-full h-full object-cover" />
```



