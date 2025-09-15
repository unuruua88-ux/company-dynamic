# Company Dynamic - Компанийн Вэб Сайт

Энэ нь Next.js суурилсан компанийн вэб сайт бөгөөд админ удирдлагын системтэй. Supabase өгөгдлийн сан ашиглан барьсан.

## � Анхны Prompt (Bolt.new-д ашигласан)

```
INIT PROJECT:
create Next.js app on Bolt -> add Tailwind, shadcn/ui, lucide-react
install supabase-js
set NEXT_PUBLIC_SUPABASE_URL & SUPABASE_SERVICE_ROLE_KEY (server only)

DB DESIGN (Supabase):
tables:
services(id, title, slug, description, cover_image_url, created_at, updated_at)
projects(id, title, slug, client, location, start_date, end_date, description, cover_image_url, status, created_at, updated_at)
project_images(id, project_id, image_url, alt)
news_posts(id, title, slug, excerpt, content, cover_image_url, published_at, is_published)
careers(id, title, location, employment_type, description, is_open, created_at)
applications(id, career_id, name, email, phone, cv_url, message, created_at)
inquiries(id, name, email, phone, message, created_at)
team_members(id, name, role, photo_url, bio)
settings(id, site_name, logo_url, primary_color, languages)
roles(id, user_id, role_name) -- admin/editor/viewer
storage:
bucket: public (folders: projects/, news/, careers/, team/)

RLS:
enable RLS on content tables
policy:
SELECT: public can read published content (news_posts.is_published = true), others public readable
INSERT/UPDATE/DELETE: only users in roles.role_name IN ('admin','editor')
applications & inquiries: INSERT public, SELECT only admin/editor

API/ROUTES:
/api/contact -> insert inquiries
/api/apply -> insert applications
/api/upload -> server route signs upload URL (optional) or use supabase storage client
/admin/* protected by middleware (check session + role)

FRONTEND PAGES:
/            Landing (hero, services, featured projects, CTA)
/services    List + detail page /services/[slug]
/projects    Grid + /projects/[slug] with gallery
/news        Blog list + /news/[slug]
/careers     Jobs + /careers/[id]
/contact     Form -> /api/contact

ADMIN PAGES:
/admin             Dashboard
/admin/services    list/create/edit
/admin/projects    list/create/edit (+ image gallery)
/admin/news        list/create/edit (publish toggle)
/admin/careers     list/create/edit
/admin/applications, /admin/inquiries view only
/admin/settings

AUTH:
Supabase Auth (email/password or OAuth)
after login -> check roles table -> if not admin/editor -> block admin routes

I18N (simple):
store language in settings or cookie; static labels via JSON; content tables have single language first (simple), upgrade later to i18n tables.

DEPLOY:
Bolt deploy (Next.js) + Supabase project env vars -> test -> go live
```

## 🌐 Bolt.new хэрхэн ашиглах

### 1. Bolt.new дээр бүртгүүлэх

1. **https://bolt.new** руу орно
2. **GitHub** эсвэл **Google** акаунтаар нэвтэрнэ
3. **"New Project"** товчийг дарна

### 2. Төсөл үүсгэх

```
Prompt-д дараах текстийг оруулна:
"Create a Next.js company website with admin panel. Include Tailwind CSS, shadcn/ui, lucide-react icons. Set up pages for services, projects, news, careers, contact. Add admin dashboard with CRUD operations. Use TypeScript."
```

### 3. Кодыг засварлах

- Bolt.new-ын **AI Assistant**-г ашиглан код засварлана
- **File Explorer**-оор файлууд хооронд шилжинэ
- **Preview** цонхоор үр дүнг шалгана

### 4. GitHub-тай холбох

1. **Settings** -> **GitHub**
2. **Connect Repository** дарна
3. Шинэ repository үүсгэнэ эсвэл байгаатай холбоно

### 5. Deploy хийх

1. **Deploy** товчийг дарна
2. **Vercel** эсвэл **Netlify** сонгоно
3. Орчны хувьсагчдыг тохируулна
4. **Deploy** дарна

## 🗄️ Supabase хэрхэн ашиглах

### 1. Supabase акаунт үүсгэх

1. **https://supabase.com** руу орно
2. **GitHub** акаунтаар нэвтэрнэ
3. **"New Project"** дарна

### 2. Төсөл үүсгэх

1. **Organization** сонгоно
2. **Project name**: `company-dynamic`
3. **Database password** тохируулна
4. **Region** сонгоно (Asia Pacific - Singapore)
5. **Create new project** дарна

### 3. Database тохируулах

#### SQL Editor ашиглах:

1. **SQL Editor** tab руу орно
2. Дараах SQL кодыг ажиллуулна:

```sql
-- 1. Services хүснэгт
CREATE TABLE services (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  cover_image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Projects хүснэгт
CREATE TABLE projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  client TEXT,
  location TEXT,
  start_date DATE,
  end_date DATE,
  description TEXT,
  cover_image_url TEXT,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Бусад хүснэгтүүд...
```

### 4. API Keys авах

1. **Settings** -> **API** руу орно
2. Дараах key-үүдийг хуулна:
   - `Project URL`
   - `anon public key`
   - `service_role key` (зөвхөн сервер дээр ашиглах)

### 5. Storage тохируулах

1. **Storage** tab руу орно
2. **"Create bucket"** дарна
3. **Name**: `public`
4. **Public bucket**: checked
5. **Create bucket** дарна

### 6. Authentication тохируулах

1. **Authentication** -> **Settings** руу орно
2. **Site URL**: `http://localhost:3000` (dev), `https://your-domain.com` (prod)
3. **Redirect URLs** нэмнэ:
   - `http://localhost:3000/auth/callback`
   - `https://your-domain.com/auth/callback`

### 7. RLS (Row Level Security) тохируулах

```sql
-- Services хүснэгт дээр RLS идэвхжүүлэх
ALTER TABLE services ENABLE ROW LEVEL SECURITY;

-- Хэн ч уншиж болно
CREATE POLICY "Anyone can read services" ON services
FOR SELECT USING (true);

-- Зөвхөн админ засаж болно
CREATE POLICY "Admins can modify services" ON services
FOR ALL USING (
  EXISTS (
    SELECT 1 FROM roles
    WHERE user_id = auth.uid()
    AND role_name IN ('admin', 'editor')
  )
);
```

## �🚀 Эхлэх

### Урьдчилсан шаардлага

- Node.js 16+
- npm эсвэл yarn
- Supabase акаунт

### 1. Төслийг эхлүүлэх

```bash
# Next.js апп үүсгэх
npx create-next-app@latest company-dynamic
cd company-dynamic

# Шаардлагатай сангууд суулгах
npm install @supabase/supabase-js
npm install tailwindcss postcss autoprefixer
npm install @types/node typescript
npx tailwindcss init -p

# shadcn/ui болон lucide-react суулгах
npx shadcn-ui@latest init
npm install lucide-react
```

### 2. Орчны хувьсагчид тохируулах

`.env.local` файл үүсгээд дараах мэдээллийг оруулна:

```env
# Supabase тохиргоо
NEXT_PUBLIC_SUPABASE_URL=таны-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=таны-anon-key
SUPABASE_SERVICE_ROLE_KEY=таны-service-role-key
```

## 🗄️ Өгөгдлийн санны загвар (Supabase)

### Хүснэгтүүд үүсгэх

Дараах хүснэгтүүдийг Supabase дээр үүсгэнэ:

#### 1. Үйлчилгээ (services)

```sql
CREATE TABLE services (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  cover_image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### 2. Төслүүд (projects)

```sql
CREATE TABLE projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  client TEXT,
  location TEXT,
  start_date DATE,
  end_date DATE,
  description TEXT,
  cover_image_url TEXT,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### 3. Төслийн зургууд (project_images)

```sql
CREATE TABLE project_images (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  alt TEXT
);
```

#### 4. Мэдээ (news_posts)

```sql
CREATE TABLE news_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT,
  content TEXT,
  cover_image_url TEXT,
  published_at TIMESTAMP WITH TIME ZONE,
  is_published BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### 5. Ажлын байр (careers)

```sql
CREATE TABLE careers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  location TEXT,
  employment_type TEXT,
  description TEXT,
  is_open BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### 6. Ажилд орох хүсэлт (applications)

```sql
CREATE TABLE applications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  career_id UUID REFERENCES careers(id),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  cv_url TEXT,
  message TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### 7. Холбоо барих (inquiries)

```sql
CREATE TABLE inquiries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### 8. Багийн гишүүд (team_members)

```sql
CREATE TABLE team_members (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  photo_url TEXT,
  bio TEXT
);
```

#### 9. Тохиргоо (settings)

```sql
CREATE TABLE settings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  site_name TEXT DEFAULT 'Company Dynamic',
  logo_url TEXT,
  primary_color TEXT DEFAULT '#3B82F6',
  languages JSONB DEFAULT '["mn", "en"]'
);
```

#### 10. Хэрэглэгчийн эрх (roles)

```sql
CREATE TABLE roles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  role_name TEXT NOT NULL CHECK (role_name IN ('admin', 'editor', 'viewer'))
);
```

### Storage тохируулах

Supabase Storage дээр `public` bucket үүсгэж, дараах хавтаснуудыг үүсгэнэ:

- `projects/` - төслийн зургууд
- `news/` - мэдээний зургууд
- `careers/` - ажлын байрны зургууд
- `team/` - багийн гишүүдийн зургууд

### RLS (Row Level Security) бодлого

```sql
-- Энгийн хэрэглэгч уншиж болно
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can read services" ON services FOR SELECT USING (true);

-- Зөвхөн админ/засварлагч засаж болно
CREATE POLICY "Admin can modify services" ON services
FOR ALL USING (
  EXISTS (
    SELECT 1 FROM roles
    WHERE user_id = auth.uid()
    AND role_name IN ('admin', 'editor')
  )
);

-- Бусад хүснэгтүүдэд ижил бодлого хэрэглэнэ
```

## 📁 Хуудаснуудын бүтэц

### Нийтийн хуудсууд

- `/` - Нүүр хуудас (баатар, үйлчилгээ, төслүүд)
- `/services` - Үйлчилгээний жагсаалт
- `/services/[slug]` - Үйлчилгээний дэлгэрэнгүй
- `/projects` - Төслүүдийн жагсаалт
- `/projects/[slug]` - Төслийн дэлгэрэнгүй
- `/news` - Мэдээний жагсаалт
- `/news/[slug]` - Мэдээний дэлгэрэнгүй
- `/careers` - Ажлын байрны жагсаалт
- `/careers/[id]` - Ажлын байрны дэлгэрэнгүй
- `/contact` - Холбоо барих хуудас

### Админ хуудсууд

- `/admin` - Удирдлагын самбар
- `/admin/services` - Үйлчилгээ удирдах
- `/admin/projects` - Төсөл удирдах
- `/admin/news` - Мэдээ удирдах
- `/admin/careers` - Ажлын байр удирдах
- `/admin/applications` - Ажилд орох хүсэлт харах
- `/admin/inquiries` - Холбоо барих хүсэлт харах
- `/admin/settings` - Тохиргоо

## 🔐 Нэвтрэх систем

### Supabase Auth ашиглах

```javascript
// lib/auth.js
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export const signIn = async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  return { data, error };
};
```

### Middleware хамгаалалт

```javascript
// middleware.js
import { createMiddlewareClient } from "@supabase/auth-helpers-nextjs";

export async function middleware(req) {
  // Админ хуудсуудыг хамгаалах
  if (req.nextUrl.pathname.startsWith("/admin")) {
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session) {
      return NextResponse.redirect(new URL("/auth/login", req.url));
    }

    // Эрх шалгах
    const { data: roles } = await supabase
      .from("roles")
      .select("role_name")
      .eq("user_id", session.user.id);

    const hasAccess = roles?.some((role) =>
      ["admin", "editor"].includes(role.role_name)
    );

    if (!hasAccess) {
      return NextResponse.redirect(new URL("/", req.url));
    }
  }
}
```

## 🌐 API маршрутууд

### Холбоо барих API

```javascript
// app/api/contact/route.js
export async function POST(request) {
  const { name, email, phone, message } = await request.json();

  const { data, error } = await supabase
    .from("inquiries")
    .insert({ name, email, phone, message });

  if (error) return Response.json({ error }, { status: 400 });
  return Response.json({ success: true });
}
```

### Ажилд орох хүсэлт API

```javascript
// app/api/apply/route.js
export async function POST(request) {
  const { career_id, name, email, phone, cv_url, message } =
    await request.json();

  const { data, error } = await supabase
    .from("applications")
    .insert({ career_id, name, email, phone, cv_url, message });

  if (error) return Response.json({ error }, { status: 400 });
  return Response.json({ success: true });
}
```

## 🎨 UI компонентууд

### shadcn/ui компонентууд суулгах

```bash
# Шаардлагатай компонентууд нэмэх
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
npx shadcn-ui@latest add input
npx shadcn-ui@latest add form
npx shadcn-ui@latest add table
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add badge
```

## 🚀 Серверт байршуулах

### 1. Bolt.new дээр байршуулах

```bash
# Build хийх
npm run build

# Bolt.new дээр deploy хийх
# Орчны хувьсагчдыг тохируулна:
# NEXT_PUBLIC_SUPABASE_URL
# NEXT_PUBLIC_SUPABASE_ANON_KEY
# SUPABASE_SERVICE_ROLE_KEY
```

### 2. Vercel дээр байршуулах

```bash
# Vercel CLI суулгах
npm i -g vercel

# Deploy хийх
vercel

# Орчны хувьсагчдыг тохируулах
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
vercel env add SUPABASE_SERVICE_ROLE_KEY
```

## 🌍 Олон хэл (I18n)

### Энгийн олон хэл дэмжих

```javascript
// lib/i18n.js
const translations = {
  mn: {
    welcome: "Тавтай морилно уу",
    services: "Үйлчилгээ",
    projects: "Төслүүд",
  },
  en: {
    welcome: "Welcome",
    services: "Services",
    projects: "Projects",
  },
};

export const t = (key, lang = "mn") => {
  return translations[lang][key] || key;
};
```

## 📋 Хөгжүүлэлтийн жагсаалт

- [x] Төслийн суурь бүтэц
- [x] Supabase өгөгдлийн сан
- [x] Нэвтрэх систем
- [x] Админ удирдлагын систем
- [ ] Файл хуулах онцлог
- [ ] Имэйл мэдэгдэл
- [ ] SEO оновчлол
- [ ] Олон хэл дэмжих
- [ ] Тест бичих

## � Практик зөвлөмжүүд

### Bolt.new дээр ажиллахад:

1. **Prompt бичихдээ**:

   - Тодорхой, дэлгэрэнгүй бичих
   - Технологи, компонентуудыг тодруулах
   - Хүссэн онцлогуудыг жагсаах

2. **Файл засварлахдаа**:

   - Нэг удаад бага өөрчлөлт хийх
   - AI Assistant-г ашиглан код генерэт хийх
   - Preview цонхоор тогтмол шалгах

3. **Deploy хийхээсээ өмнө**:
   - Бүх орчны хувьсагчдыг тохируулах
   - Build алдаа байгаа эсэхийг шалгах
   - Supabase холболт ажиллаж байгаа эсэхийг баталгаажуулах

### Supabase ашиглахад:

1. **Database design**:

   - Хүснэгтүүдийн хоорондын холбоосыг сайн төлөвлөх
   - UUID ашиглах (auto-increment бус)
   - created_at, updated_at нэмэх

2. **RLS тохируулахдаа**:

   - Анх public SELECT policy үүсгэх
   - Дараа нь admin/editor INSERT/UPDATE policy нэмэх
   - auth.uid() функцийг ашиглах

3. **Storage тохируулахдаа**:
   - Bucket-г public болгох
   - Зураг файлын хэмжээг хязгаарлах
   - Зөвшөөрөгдсөн файлын төрлийг тодорхойлох

## 🐛 Түгээмэл алдаанууд болон шийдэл

### 1. "Middleware cannot be used with output: export"

```javascript
// next.config.js файлаас "output: 'export'" мөрийг устгах
const nextConfig = {
  // output: 'export', // <- Энийг устгах
  eslint: { ignoreDuringBuilds: true },
  images: { unoptimized: true },
};
```

### 2. Supabase холболтын алдаа

```javascript
// .env.local файлд зөв key-үүд байгаа эсэхийг шалгах
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

### 3. RLS policy алдаа

```sql
-- Хэрэглэгч нэвтрээгүй байвал public policy ашиглах
CREATE POLICY "Public read access" ON table_name
FOR SELECT USING (true);
```

### 4. shadcn/ui компонент ажиллахгүй

```bash
# components.json файл байгаа эсэхийг шалгах
npx shadcn-ui@latest init

# Компонент дахин суулгах
npx shadcn-ui@latest add button
```

### 5. Build алдаа

```bash
# Node modules цэвэрлэх
rm -rf node_modules package-lock.json
npm install

# Cache цэвэрлэх
npm run build -- --no-cache
```

## �🛠️ Технологи

- **Frontend**: Next.js 13+, React, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Deployment**: Vercel/Bolt.new
- **Icons**: Lucide React

## 📞 Тусламж

Асуулт байвал доорх хаягаар холбогдоно уу:

- GitHub Issues
- Имэйл: support@company-dynamic.com

---

**Company Dynamic** - Монголын шинэ үеийн вэб шийдэл 🇲🇳
