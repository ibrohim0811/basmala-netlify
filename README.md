# Basmala Farm Delight

BASMALA FARM — COMPLETE PRODUCTION-READY FULL-STACK WEBSITE
ONE PROJECT = CUSTOMER WEBSITE + ADMIN PANEL + SUPABASE

Build a complete production-ready Basmala Farm web application in ONE project.

IMPORTANT:
Do NOT create two separate websites.
Do NOT create a visual-only prototype.
Do NOT leave fake buttons.
Do NOT leave TODO placeholders.
Do NOT build only the frontend.

Build the customer website and admin panel inside the SAME application and connect everything to the SAME Supabase backend.

Use the existing Lovable/Supabase architecture correctly.

==================================================
1. PROJECT STRUCTURE
==================================================

ONE APPLICATION:

Basmala Farm

PUBLIC CUSTOMER SIDE:
/
 /rabbits
 /rabbits/:id
 /cages
 /faq
 /about
 /care
 /contact

HIDDEN ADMIN ENTRY:
 /badmin

ADMIN:
 /admin/dashboard
 /admin/rabbits
 /admin/cages
 /admin/orders
 /admin/faq
 /admin/care
 /admin/about
 /admin/settings
 /admin/admins

Do NOT show /badmin or Admin in the public navigation.

==================================================
2. CUSTOMER WEBSITE
==================================================

Create a premium, modern, friendly and family-oriented website for Basmala Farm.

The website is about decorative and mini rabbits.

Main goal:

"Bolalar tabiatni his qilsin — Basmala Farm bilan."

Hero:

"Bolalar tabiatni his qilsin — Basmala Farm bilan."

Subtitle:

"Sog‘lom, zotdor va mehr bilan parvarishlangan dekorativ quyonlar."

Text:

"Bizning maqsadimiz — bolalarni tabiat va hayvonot olamiga yaqinlashtirish, ularga mehr va mas’uliyatni o‘rgatish."

Statistics:

1000+ quyon
500+ mamnun mijoz

CTA:

"Quyonlarni ko‘rish"
"Buyurtma berish"

==================================================
3. WHY BASMALA FARM
==================================================

Create a beautiful section:

"Nega aynan Basmala Farm?"

Include:

❤️ Biznesimiz — ishonchdan boshlanadi

Basmala Farm — biz uchun shunchaki quyon sotadigan joy emas. Bu — yillar davomida mehr bilan yaratgan brendimiz.

Biz o‘z nomimizni qadrlaymiz. Shuning uchun har bir mijozga halol munosabatda bo‘lish, sog‘lom quyonlarni taklif qilish va xariddan keyin ham yonida bo‘lishni o‘zimizning mas’uliyatimiz deb bilamiz.

🐇 Tajribali maslahat

Qaysi zot sizga mos?
Qanday yem berish kerak?
Uyda qanday sharoit yaratish kerak?

Quyon tanlashdan boshlab, uni parvarish qilishgacha tajribali mutaxassislarimiz yordam beradi.

🎁 Shunchaki quyon emas — tayyor boshlanish

Quyoningizni olganingizda:

🌿 Maxsus yem
📖 Parvarish bo‘yicha qo‘llanma
🧺 Chiroyli savatcha
💬 Kerakli tavsiyalar

💬 Xariddan keyin ham aloqadamiz

🩺 Veterinariya xizmati

🏡 Hammasi bir joyda

Tanlash → Xarid qilish → Parvarish → Maslahat → Veterinariya

==================================================
4. RABBITS CATALOG
==================================================

Create:

/rabbits

Design it similar to a premium marketplace/OLX-style catalog, but much more elegant.

Each rabbit card:

Rabbit image
Name
Breed
Age
Gender
Price
Availability status

Buttons:

"Batafsil"
"Buyurtma berish"

Filters:

Zot
Jins
Yosh
Narx
Holat

Search:

rabbit name
breed

Sorting:

Arzon → qimmat
Qimmat → arzon
Yangi qo‘shilgan

ALL rabbit data must come from Supabase.

==================================================
5. RABBIT DETAILS
==================================================

Create:

/rabbits/:id

Show:

Large image
Gallery
Name
Breed
Age
Gender
Price
Description
Status

Beautiful image gallery with animations.

If:

Mavjud

show:

"Buyurtma berish"

If:

Band

show:

"Band"

If:

Sotilgan

show:

"Sotilgan"

Disable ordering for unavailable rabbits.

==================================================
6. ADMIN PANEL
==================================================

Create a professional admin dashboard.

Admin entry:

/badmin

Login:

Email
Password

Button:

"Kirish"

Use Supabase Authentication.

DO NOT hardcode credentials.

After successful admin login:

/admin/dashboard

Protect all admin routes.

Normal public users must not access admin pages.

==================================================
7. ADMIN DASHBOARD
==================================================

Dashboard cards:

🐇 Jami quyonlar
🟢 Mavjud
🟡 Band
🔴 Sotilgan
📦 Buyurtmalar
🆕 Yangi buyurtmalar
❤️ Mamnun mijozlar

Show real Supabase data.

Add:

Recent orders
Recent rabbits
Quick actions
System status

Quick actions:

"Quyon qo‘shish"
"Qafas qo‘shish"
"Buyurtmalar"
"FAQ"

==================================================
8. ADMIN RABBIT CRUD
==================================================

Admin can:

ADD rabbit
EDIT rabbit
DELETE rabbit
VIEW rabbit
CHANGE status
UPLOAD image
UPLOAD gallery

Fields:

name
breed
age
gender
price
description
status
main_image
gallery

Statuses:

Mavjud
Band
Sotilgan

Use Supabase Storage for images.

When admin changes rabbit data, customer website must automatically show updated data.

==================================================
9. CAGES
==================================================

Create:

/cages

Admin:

/admin/cages

Fields:

Name
Price
Size
Description
Image
Status

Admin can:

Add
Edit
Delete
Upload image
Change status

Customer sees the same Supabase data.

==================================================
10. ORDER SYSTEM
==================================================

Customer clicks:

"Buyurtma berish"

Show form:

Ism
Telefon raqami
Telegram username
Izoh

Automatically attach:

Rabbit ID
Rabbit name
Current price

Save order in Supabase.

Statuses:

NEW
CONTACTED
RESERVED
COMPLETED
CANCELLED

Admin can:

View
Filter
Open details
Change status
Delete

Success:

"Buyurtmangiz qabul qilindi!"

==================================================
11. TELEGRAM
==================================================

If Telegram integration is available, connect it securely.

When a new order is created, send admin notification:

🐇 YANGI BUYURTMA

Quyon:
{name}

Narxi:
{price}

👤 Mijoz:
{name}

📞 Telefon:
{phone}

✈️ Telegram:
{telegram}

💬 Izoh:
{message}

IMPORTANT:

Never expose Telegram bot token in frontend.

Use secure backend/edge function.

If Telegram is not configured yet, order creation must still work.

==================================================
12. FAQ
==================================================

Create:

/faq

Admin:

/admin/faq

FAQ must contain these categories:

1. Zotlar va umumiy ma’lumot
2. Xarakter va bolalar bilan munosabat
3. Uy sharoitida saqlash
4. Oziqlantirish
5. Parvarish va gigiyena
6. Sog‘liq
7. O‘yin va rivojlanish

Include all existing FAQ content provided for Basmala Farm.

Also include FAQ 8:

"Quyonlarga qanday profilaktika ishlari kerak? 🩺"

FAQ 9:

"Basmala Farm uyga kelib profilaktika xizmatlarini ko‘rsatadimi? 🏠"

FAQ 10:

"Quyonni sotib olganimdan keyin ham Basmala Farm menga yordam beradimi? ❤️"

Keep the medical warning:

"Muhim: quyonlarga o‘zboshimchalik bilan dori berish xavfli bo‘lishi mumkin. Preparat va dozani quyonning holatiga qarab mutaxassis belgilashi kerak."

Do not invent medication dosages.

Admin can:

Add FAQ
Edit FAQ
Delete FAQ
Enable/disable FAQ
Reorder FAQ

==================================================
13. ABOUT US
==================================================

Create:

/about

Title:

"Biz haqimizda"

Subtitle:

"2018-yildan beri quyonchilikka mehr,
2023-yildan beri — Basmala Farm"

Use this content:

"Basmala Farm — O‘zbekistonda dekorativ va mini quyonlarni yetishtirish, naslchilik va yangi oilalarga mas’uliyat bilan yetkazib berishga ixtisoslashgan ferma."

"Fermamiz faoliyati 2018-yilda boshlangan. Yillar davomida to‘plangan tajriba, quyonchilikka bo‘lgan qiziqish va sifatga bo‘lgan talabimiz natijasida 2023-yilda Basmala Farm nomi ostida faoliyatimizni yangi bosqichga olib chiqdik."

"Bugungi kunda Basmala Farm bir joyda 10 dan ortiq dekorativ quyon zotlarini jamlagan fermalardan biridir."

Section:

"Yevropa nasllari asosida"

"Fermamizdagi quyonlarning asosiy qismi Yevropaning Niderlandiya va boshqa Yevropa davlatlaridan olib kelingan quyonlarning nasllari asosida shakllangan."

"Biz naslchilikda quyonlarning tashqi ko‘rinishi bilan bir qatorda, sog‘lomligi, xarakteri va zotga xos xususiyatlariga ham e’tibor beramiz."

"Maqsadimiz — dekorativ quyonchilikda sifatli va barqaror nasllarni shakllantirish."

Section:

"Sog‘lom quyon — bizning asosiy mas’uliyatimiz"

"Basmala Farm’da quyonlarning sog‘lig‘i doimiy nazorat ostida."

"Quyonlarning umumiy holati, oziqlanishi, parvarishi va sog‘lig‘i muntazam kuzatib boriladi."

"Bizning asosiy vazifamiz — mijozlarimizga sog‘lom va yaxshi parvarishlangan quyonchalarni yetkazib berish."

"Har bir quyon yangi oilasiga topshirilishidan oldin uning holatiga alohida e’tibor qaratamiz."

Section:

"1000+ quyon — 1000+ ishonch"

"Faoliyatimiz davomida 1000 dan ortiq quyonni O‘zbekiston bo‘ylab yangi egalariga yetkazib berdik."

"Biz uchun bu raqam shunchaki statistika emas."

"Bu — Basmala Farm’ga bildirilgan 1000 dan ortiq ishonch."

"Biz har bir mijoz bilan uzoq muddatli munosabat qurishga intilamiz."

"Shu sababli quyonni sotish bilan ishimiz tugamaydi — yangi egalariga uni to‘g‘ri oziqlantirish, parvarish qilish va saqlash bo‘yicha kerakli tavsiyalarni beramiz."

Add beautiful timeline:

2018 — Quyonchilik boshlandi
2023 — Basmala Farm
10+ — Dekorativ zotlar
1000+ — Yetkazilgan quyonlar
500+ — Mamnun mijozlar

==================================================
14. BASMALA FARM CARE
==================================================

Create:

/care

Title:

"Basmala Farm Care"

Headline:

"Quyoningizni sotib olganingizdan keyin ham yolg‘iz qoldirmaymiz."

Content:

"Quyoningizda muammo yuzaga kelsa, Basmala Farm bilan bog‘laning. Shuningdek, muntazam profilaktika, parazitlarga qarshi choralar va veterinariya xizmatlarini tashkil qilish bo‘yicha yordam beramiz."

Services:

🩺 Veterinariya yordami
🌿 Profilaktik parvarish
🛡️ Parazitlarga qarshi choralar
💬 Maslahat
🏠 Xizmatlarni tashkil qilish

Admin:

/admin/care

Admin can edit Care information.

==================================================
15. CONTACT
==================================================

Phone:

+998 94 828 98 82

Telegram:

https://t.me/basmalafarm

Advice:

@Aslbek9882

Instagram:

https://www.instagram.com/basmala_farm

Address:

Toshkent shahri, Olmazor tumani, Chuqursoy 16.

Working hours:

Har kuni
08:00–00:00

Buttons:

Qo‘ng‘iroq qilish
Telegram
Instagram
Maslahat olish
Yandex Maps

Make Yandex Maps button open the corresponding map/location.

==================================================
16. BRAND DESIGN
==================================================

Basmala Farm brand colors:

Primary:
#43246A

Secondary:
#7B2CBF

Accent Pink:
#E35086

Accent Orange:
#FF9A4D

Accent Blue:
#4A8FE7

Background:
#FFFFFF

Light Background:
#F6F7FA

Text:
#17151C

Brand gradient:

linear-gradient(
90deg,
#FF8A4C,
#E35086,
#8B3FC7,
#4A8FE7
)

IMPORTANT:

Remove the old green visual identity.

Do not use green as the primary website color.

Use purple/pink/orange/blue based on the logo.

Gradient should ONLY be used for:

CTA
highlight
banner
small decorative elements

Do not make every section gradient.

Overall style:

MODERN
PREMIUM
WARM
FRIENDLY
CLEAN
FAMILY-FRIENDLY

==================================================
17. LOGO
==================================================

Use the existing official Basmala Farm logo if available.

If not available, create a professional rabbit + farm logo concept using the brand colors.

Logo must appear in:

Header
Footer
Admin login
Admin sidebar
Favicon

==================================================
18. ANIMATIONS
==================================================

Website should feel alive and premium.

Add:

Hero entrance animation
Rabbit animations
Scroll reveal
Fade in
Slide up
Image zoom
Gallery transitions
FAQ accordion
Button hover effects
CTA animation
Animated statistics
Page transitions
Admin sidebar animation
Dashboard card animation
Modal animation
Toast animation
Loading skeleton
Smooth scrolling

Do not make animations excessive.

Respect prefers-reduced-motion.

==================================================
19. RESPONSIVE
==================================================

The entire application must work on:

Mobile phones
Tablets
Laptops
Desktop computers

Mobile:

Hamburger menu
Responsive rabbit cards
Responsive forms
Admin sidebar drawer
Responsive tables
Touch-friendly buttons

No horizontal scrolling.

==================================================
20. SUPABASE
==================================================

Use Supabase as the single backend.

Inspect existing Supabase schema before creating anything.

Reuse existing tables whenever possible.

Required logical entities:

rabbits
cages
orders
faqs
care_services
site_settings
admin_profiles

Do NOT duplicate existing tables.

Do NOT reset existing database.

Do NOT delete existing data.

Use migrations when needed.

==================================================
21. STORAGE
==================================================

Use Supabase Storage for:

Rabbit images
Rabbit galleries
Cage images
Logo
Site images

==================================================
22. SECURITY / RLS
==================================================

Public users can:

read public rabbits
read public cages
read active FAQ
read public site settings
create orders

Public users cannot:

modify rabbits
modify cages
modify FAQ
modify settings
read private orders
read admin profiles

Admins:

authenticated + authorized role

Only ADMIN/SUPER_ADMIN can modify protected content.

SUPER_ADMIN controls admin accounts.

Never expose:

Supabase service role key
Telegram bot token
passwords
private credentials

==================================================
23. ADMIN CONTENT MANAGEMENT
==================================================

Admin panel must manage:

Rabbits
Cages
Orders
FAQ
Care
About
Contact
Site Settings
Administrators

Any content changed in admin must update the customer website.

Example:

Admin changes rabbit price
→ customer sees new price.

Admin marks rabbit sold
→ customer sees "Sotilgan"
→ order disabled.

Admin adds FAQ
→ customer sees new FAQ.

Admin edits About
→ customer sees updated About.

==================================================
24. ROUTING
==================================================

Fix SPA routing.

Directly opening and refreshing these routes must work:

/
 /rabbits
 /rabbits/123
 /cages
 /faq
 /about
 /care
 /contact
 /badmin
 /admin/dashboard

No false 404 on refresh.

==================================================
25. ERROR HANDLING
==================================================

Create proper:

Loading states
Empty states
Error states
Success states
Form validation
Confirmation dialogs
Toast notifications

Uzbek language throughout customer UI and admin UI.

==================================================
26. FINAL TEST
==================================================

After implementation:

Run/install required dependencies.

Run:

npm run build

Fix EVERY build error.

Then test:

Customer website
Admin login
Admin authorization
Rabbit CRUD
Cage CRUD
Orders
FAQ
Care
About
Contact
Supabase
Storage
RLS
Responsive design
Animations

Check browser console for critical errors.

Do not stop after fixing only one problem.

==================================================
27. VERY IMPORTANT LOVABLE BEHAVIOR
==================================================

Do not simply describe the implementation.

Actually BUILD it.

Use the existing project.

Create and modify all necessary files.

Connect Supabase.

Create database migrations when needed.

Implement authentication.

Implement CRUD.

Implement admin authorization.

Implement customer/admin synchronization.

Fix all routes.

Fix all errors.

Make the project production-ready.

If something is already implemented correctly, KEEP IT.

If something is broken, FIX IT.

If something is incomplete, COMPLETE IT.

Do not create duplicate functionality.

==================================================
28. FINAL RESULT
==================================================

The final result must be ONE complete Basmala Farm application:

CUSTOMER WEBSITE
+
ADMIN PANEL
+
SUPABASE DATABASE
+
AUTHENTICATION
+
RABBIT CRUD
+
CAGE CRUD
+
ORDER SYSTEM
+
FAQ CMS
+
CARE CMS
+
ABOUT CMS
+
CONTACT SETTINGS
+
SECURITY/RLS
+
STORAGE
+
RESPONSIVE DESIGN
+
ANIMATIONS

Everything must be connected.

Do not leave unfinished sections.

Do not leave fake buttons.

Do not leave placeholder pages.

Do not create a second separate application.

BUILD THE COMPLETE APPLICATION NOW.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://basmala-bunny-hub.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/2e9f3e8d-4083-4c73-baec-f3edb3ce1fd0).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
