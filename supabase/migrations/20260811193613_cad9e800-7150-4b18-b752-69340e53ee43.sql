
CREATE TYPE public.app_role AS ENUM ('admin','super_admin');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  email text,
  role app_role NOT NULL DEFAULT 'admin',
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role);
$$;

CREATE OR REPLACE FUNCTION public.is_admin(_user_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id);
$$;

CREATE POLICY "admins read roles" ON public.user_roles FOR SELECT TO authenticated USING (public.is_admin(auth.uid()));
CREATE POLICY "super admins manage roles" ON public.user_roles FOR ALL TO authenticated
  USING (public.has_role(auth.uid(),'super_admin')) WITH CHECK (public.has_role(auth.uid(),'super_admin'));

CREATE OR REPLACE FUNCTION public.set_updated_at() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;

CREATE TABLE public.rabbits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  breed text NOT NULL DEFAULT '',
  age text NOT NULL DEFAULT '',
  gender text NOT NULL DEFAULT 'Erkak',
  price numeric NOT NULL DEFAULT 0,
  description text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'Mavjud',
  main_image text,
  gallery text[] NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.rabbits TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.rabbits TO authenticated;
GRANT ALL ON public.rabbits TO service_role;
ALTER TABLE public.rabbits ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read rabbits" ON public.rabbits FOR SELECT USING (true);
CREATE POLICY "admins manage rabbits" ON public.rabbits FOR ALL TO authenticated
  USING (public.is_admin(auth.uid())) WITH CHECK (public.is_admin(auth.uid()));
CREATE TRIGGER rabbits_updated BEFORE UPDATE ON public.rabbits FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.cages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  price numeric NOT NULL DEFAULT 0,
  size text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  image text,
  status text NOT NULL DEFAULT 'Mavjud',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.cages TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.cages TO authenticated;
GRANT ALL ON public.cages TO service_role;
ALTER TABLE public.cages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read cages" ON public.cages FOR SELECT USING (true);
CREATE POLICY "admins manage cages" ON public.cages FOR ALL TO authenticated
  USING (public.is_admin(auth.uid())) WITH CHECK (public.is_admin(auth.uid()));
CREATE TRIGGER cages_updated BEFORE UPDATE ON public.cages FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  rabbit_id uuid REFERENCES public.rabbits(id) ON DELETE SET NULL,
  cage_id uuid REFERENCES public.cages(id) ON DELETE SET NULL,
  item_name text NOT NULL DEFAULT '',
  price numeric NOT NULL DEFAULT 0,
  customer_name text NOT NULL,
  phone text NOT NULL,
  telegram text,
  message text,
  status text NOT NULL DEFAULT 'NEW',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.orders TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.orders TO authenticated;
GRANT ALL ON public.orders TO service_role;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "anyone can create orders" ON public.orders FOR INSERT WITH CHECK (true);
CREATE POLICY "admins manage orders" ON public.orders FOR ALL TO authenticated
  USING (public.is_admin(auth.uid())) WITH CHECK (public.is_admin(auth.uid()));
CREATE TRIGGER orders_updated BEFORE UPDATE ON public.orders FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.faqs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL DEFAULT '',
  question text NOT NULL,
  answer text NOT NULL,
  sort_order int NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.faqs TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.faqs TO authenticated;
GRANT ALL ON public.faqs TO service_role;
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read active faqs" ON public.faqs FOR SELECT USING (is_active OR public.is_admin(auth.uid()));
CREATE POLICY "admins manage faqs" ON public.faqs FOR ALL TO authenticated
  USING (public.is_admin(auth.uid())) WITH CHECK (public.is_admin(auth.uid()));
CREATE TRIGGER faqs_updated BEFORE UPDATE ON public.faqs FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.care_services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  icon text NOT NULL DEFAULT '🩺',
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  sort_order int NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.care_services TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.care_services TO authenticated;
GRANT ALL ON public.care_services TO service_role;
ALTER TABLE public.care_services ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read care" ON public.care_services FOR SELECT USING (is_active OR public.is_admin(auth.uid()));
CREATE POLICY "admins manage care" ON public.care_services FOR ALL TO authenticated
  USING (public.is_admin(auth.uid())) WITH CHECK (public.is_admin(auth.uid()));
CREATE TRIGGER care_updated BEFORE UPDATE ON public.care_services FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.about_sections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL DEFAULT '',
  body text NOT NULL DEFAULT '',
  sort_order int NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.about_sections TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.about_sections TO authenticated;
GRANT ALL ON public.about_sections TO service_role;
ALTER TABLE public.about_sections ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read about" ON public.about_sections FOR SELECT USING (is_active OR public.is_admin(auth.uid()));
CREATE POLICY "admins manage about" ON public.about_sections FOR ALL TO authenticated
  USING (public.is_admin(auth.uid())) WITH CHECK (public.is_admin(auth.uid()));
CREATE TRIGGER about_updated BEFORE UPDATE ON public.about_sections FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.site_settings (
  key text PRIMARY KEY,
  value text NOT NULL DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.site_settings TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.site_settings TO authenticated;
GRANT ALL ON public.site_settings TO service_role;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public read settings" ON public.site_settings FOR SELECT USING (true);
CREATE POLICY "admins manage settings" ON public.site_settings FOR ALL TO authenticated
  USING (public.is_admin(auth.uid())) WITH CHECK (public.is_admin(auth.uid()));
CREATE TRIGGER settings_updated BEFORE UPDATE ON public.site_settings FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

INSERT INTO public.site_settings (key, value) VALUES
 ('phone','+998 94 828 98 82'),
 ('telegram','https://t.me/basmalafarm'),
 ('advice_telegram','@Aslbek9882'),
 ('instagram','https://www.instagram.com/basmala_farm'),
 ('address','Toshkent shahri, Olmazor tumani, Chuqursoy 16.'),
 ('working_hours','Har kuni 08:00–00:00'),
 ('yandex_maps','https://yandex.uz/maps/?text=Toshkent%20Olmazor%20Chuqursoy%2016'),
 ('stat_rabbits','1000+'),
 ('stat_clients','500+'),
 ('care_headline','Quyoningizni sotib olganingizdan keyin ham yolg‘iz qoldirmaymiz.'),
 ('care_text','Quyoningizda muammo yuzaga kelsa, Basmala Farm bilan bog‘laning. Shuningdek, muntazam profilaktika, parazitlarga qarshi choralar va veterinariya xizmatlarini tashkil qilish bo‘yicha yordam beramiz.');

INSERT INTO public.care_services (icon,title,description,sort_order) VALUES
 ('🩺','Veterinariya yordami','Zarur bo‘lganda malakali veterinariya yordamini tashkil qilamiz.',1),
 ('🌿','Profilaktik parvarish','Muntazam profilaktika choralari bo‘yicha yordam va kuzatuv.',2),
 ('🛡️','Parazitlarga qarshi choralar','Parazitlarning oldini olish bo‘yicha tavsiya va choralar.',3),
 ('💬','Maslahat','Oziqlantirish, saqlash va parvarish bo‘yicha doimiy maslahat.',4),
 ('🏠','Xizmatlarni tashkil qilish','Kerakli xizmatlarni bir joyda tashkil qilib beramiz.',5);

INSERT INTO public.about_sections (title, body, sort_order) VALUES
 ('Basmala Farm haqida','Basmala Farm — O‘zbekistonda dekorativ va mini quyonlarni yetishtirish, naslchilik va yangi oilalarga mas’uliyat bilan yetkazib berishga ixtisoslashgan ferma.

Fermamiz faoliyati 2018-yilda boshlangan. Yillar davomida to‘plangan tajriba, quyonchilikka bo‘lgan qiziqish va sifatga bo‘lgan talabimiz natijasida 2023-yilda Basmala Farm nomi ostida faoliyatimizni yangi bosqichga olib chiqdik.

Bugungi kunda Basmala Farm bir joyda 10 dan ortiq dekorativ quyon zotlarini jamlagan fermalardan biridir.',1),
 ('Yevropa nasllari asosida','Fermamizdagi quyonlarning asosiy qismi Yevropaning Niderlandiya va boshqa Yevropa davlatlaridan olib kelingan quyonlarning nasllari asosida shakllangan.

Biz naslchilikda quyonlarning tashqi ko‘rinishi bilan bir qatorda, sog‘lomligi, xarakteri va zotga xos xususiyatlariga ham e’tibor beramiz.

Maqsadimiz — dekorativ quyonchilikda sifatli va barqaror nasllarni shakllantirish.',2),
 ('Sog‘lom quyon — bizning asosiy mas’uliyatimiz','Basmala Farm’da quyonlarning sog‘lig‘i doimiy nazorat ostida.

Quyonlarning umumiy holati, oziqlanishi, parvarishi va sog‘lig‘i muntazam kuzatib boriladi.

Bizning asosiy vazifamiz — mijozlarimizga sog‘lom va yaxshi parvarishlangan quyonchalarni yetkazib berish.

Har bir quyon yangi oilasiga topshirilishidan oldin uning holatiga alohida e’tibor qaratamiz.',3),
 ('1000+ quyon — 1000+ ishonch','Faoliyatimiz davomida 1000 dan ortiq quyonni O‘zbekiston bo‘ylab yangi egalariga yetkazib berdik.

Biz uchun bu raqam shunchaki statistika emas.

Bu — Basmala Farm’ga bildirilgan 1000 dan ortiq ishonch.

Biz har bir mijoz bilan uzoq muddatli munosabat qurishga intilamiz.

Shu sababli quyonni sotish bilan ishimiz tugamaydi — yangi egalariga uni to‘g‘ri oziqlantirish, parvarish qilish va saqlash bo‘yicha kerakli tavsiyalarni beramiz.',4);

INSERT INTO public.faqs (category, question, answer, sort_order) VALUES
 ('Zotlar va umumiy ma’lumot','Basmala Farm’da qanday zotlar bor?','Fermamizda 10 dan ortiq dekorativ va mini quyon zotlari mavjud. Har bir zotning o‘lchami, jun turi va xarakteri farq qiladi — sizga mos zotni tanlashda yordam beramiz.',1),
 ('Zotlar va umumiy ma’lumot','Dekorativ quyon qancha yashaydi?','To‘g‘ri parvarish va sifatli oziqlantirishda dekorativ quyonlar odatda 7–10 yil yashaydi.',2),
 ('Xarakter va bolalar bilan munosabat','Quyonlar bolalar uchun xavfsizmi?','Ha. Dekorativ quyonlar yumshoq xarakterli hayvonlar. Kichik bolalar quyon bilan kattalar nazorati ostida muloqot qilishi tavsiya etiladi.',3),
 ('Xarakter va bolalar bilan munosabat','Quyon egasiga o‘rganadimi?','Ha, quyonlar egasini ovozidan va hidiga qarab taniydi. Muntazam muloqot va mehr bilan ular juda do‘stona bo‘ladi.',4),
 ('Uy sharoitida saqlash','Uyda qanday sharoit kerak?','Yetarli o‘lchamdagi qafas, toza to‘shama, tinch va salqin joy kerak. To‘g‘ridan-to‘g‘ri quyosh nuri va shamoldan saqlang.',5),
 ('Uy sharoitida saqlash','Qafasni qanchalik tez-tez tozalash kerak?','To‘shamani har 2–3 kunda yangilash, qafasni haftasiga kamida bir marta to‘liq tozalash tavsiya etiladi.',6),
 ('Oziqlantirish','Quyonga nima berish mumkin?','Asosiy oziqa — sifatli pichan va maxsus granulalar. Qo‘shimcha sifatida oz miqdorda yashil o‘tlar va sabzavotlar beriladi. Toza suv doimo bo‘lishi shart.',7),
 ('Oziqlantirish','Nimalarni berish mumkin emas?','Shirinlik, non, sut mahsulotlari, kartoshka va ho‘l, buzilgan yashilliklar berilmaydi.',8),
 ('Parvarish va gigiyena','Quyonni cho‘miltirish kerakmi?','Yo‘q. Quyonlar o‘zini o‘zi tozalaydi. Zarurat bo‘lsa faqat ifloslangan joyni nam salfetka bilan artish mumkin.',9),
 ('Parvarish va gigiyena','Junini parvarish qilish kerakmi?','Ha, ayniqsa uzun junli zotlarni haftasiga bir necha marta maxsus taroq bilan tarash kerak.',10),
 ('Sog‘liq','Quyon kasal bo‘lganini qanday bilaman?','Ishtahaning yo‘qolishi, sustlik, burun yoki ko‘zdan suyuqlik kelishi, ich ketishi — darhol mutaxassisga murojaat qilish belgilaridir.',11),
 ('O‘yin va rivojlanish','Quyonga o‘yinchoq kerakmi?','Ha. Yog‘och kemiruvchi o‘yinchoqlar, tunnellar va to‘plar quyonning faolligi va tishlari salomatligi uchun foydali.',12),
 ('Sog‘liq','Quyonlarga qanday profilaktika ishlari kerak? 🩺','Muntazam ravishda parazitlarga qarshi profilaktika, umumiy holatni kuzatish va zarur bo‘lganda veterinariya ko‘rigi tavsiya etiladi. Muhim: quyonlarga o‘zboshimchalik bilan dori berish xavfli bo‘lishi mumkin. Preparat va dozani quyonning holatiga qarab mutaxassis belgilashi kerak.',13),
 ('Sog‘liq','Basmala Farm uyga kelib profilaktika xizmatlarini ko‘rsatadimi? 🏠','Imkoniyatga qarab profilaktika va veterinariya xizmatlarini tashkil qilishda yordam beramiz. Buning uchun biz bilan bog‘laning.',14),
 ('Sog‘liq','Quyonni sotib olganimdan keyin ham Basmala Farm menga yordam beradimi? ❤️','Albatta. Xariddan keyin ham oziqlantirish, parvarish va sog‘liq bo‘yicha maslahat beramiz — Basmala Farm Care doimo yoningizda.',15);

INSERT INTO public.rabbits (name, breed, age, gender, price, description, status) VALUES
 ('Luna','Niderland mitti','3 oy','Urg‘ochi',900000,'Juda mehribon va tinch xarakterli mitti quyon. Bolalar bilan tez til topishadi.','Mavjud'),
 ('Simba','Lion head','4 oy','Erkak',1100000,'Yolli, chiroyli junli zot. Faol va o‘ynoqi.','Mavjud'),
 ('Bella','Angora','5 oy','Urg‘ochi',1400000,'Uzun junli, alohida parvarish talab qiladigan nafis quyon.','Band'),
 ('Milo','Rex','6 oy','Erkak',1000000,'Baxmal kabi yumshoq junli, xotirjam quyon.','Sotilgan');

INSERT INTO public.cages (name, price, size, description) VALUES
 ('Standart qafas',350000,'60x40x40 sm','Mitti quyonlar uchun qulay, oson tozalanadigan qafas.'),
 ('Katta qafas',550000,'80x50x45 sm','Kattaroq zotlar uchun keng va bardoshli qafas.');
