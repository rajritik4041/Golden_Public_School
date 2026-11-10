# Golden Future Public School, Madhupur

A complete, premium, modern, production-quality educational institution web platform for **Golden Future Public School, Madhupur, Sonbhadra, Uttar Pradesh**.

---

## 🏛️ Institution Details

- **School Name**: Golden Future Public School
- **Location**: Madhupur, Bat Bantara, Robertsganj, Sonbhadra, Uttar Pradesh – 231216
- **UDISE Code**: `09700319516`
- **Established**: 2015
- **Category**: Co-educational Institution
- **Academic Scope**: Classes 1 to 8 (Primary & Upper Primary Education)
- **Medium of Instruction**: English Medium (as listed in official educational registry)
- **School Head & Administrator**: Rajdev Maurya (official records)

---

## 🎨 Design Vision & Brand System

- **Design Inspiration**:
  - *Sunbeam Quality*: Hero banners, verified institutional statistics, leadership messages, facility showcases, achievements, community reflections, and interactive photography galleries.
  - *MCAET Structure*: Multi-level institutional navigation, dropdown menus, detailed inner academic sections, circular archives, administrative portal, and semantic sitemap.
- **Color Palette**:
  - **Royal Navy Blue**: `#142D52` / `#0C1C33`
  - **Golden Yellow**: `#F2B544` / `#D49826`
  - **Emerald Green**: `#16866B` / `#0F5B49`
  - **Off-White**: `#FAFAF7`
  - **Pure White**: `#FFFFFF`
  - **Dark Text**: `#202B3C`
- **Typography**:
  - Headings: **Poppins** (`font-heading`)
  - Body & UI: **Inter** (`font-body`)

---

## 🌐 Complete Route Map (38 Prerendered Pages & Endpoints)

### Public Pages
1. **Homepage** (`/`): Premium Hero Banner, School Introduction, School at a Glance (Verified Statistics), Academic Divisions, Leadership Messages (Chairman & Principal), Why Choose Us, Facilities Showcase, Activities Preview, Dynamic Notice Board, Filterable Masonry Gallery Preview, Community Voices, and Full-Width Admission CTA.
2. **About Us**:
   - `/about` — School history, ethos, campus overview & official registry.
   - `/about/vision-mission` — Vision, Mission, Core Values (Integrity, Curiosity, Empathy, Excellence), and Educational Goals.
   - `/about/management` — Chairman & administrative leadership, governance ethics.
   - `/about/principal-message` — Letter from the Head of School, pedagogical philosophy & signature area.
   - `/about/faculty` — Profiles of educators, subject specialization & designations.
3. **Academics**:
   - `/academics` — Curriculum structure, continuous evaluation & teaching methodology.
   - `/academics/pre-primary` — Early learning, phonics, play-based development.
   - `/academics/primary` — Classes 1–5 curriculum, foundational literacy and numeracy.
   - `/academics/upper-primary` — Classes 6–8 conceptual rigor, science laboratory inquiry, mathematics & social studies.
4. **Admissions**:
   - `/admissions` — Admissions hub with embedded interactive enquiry form, deadlines, and FAQs.
   - `/admissions/procedure` — 5-step transparent admission workflow.
   - `/admissions/eligibility` — Age criteria table and required document checklist.
   - `/admissions/fee-structure` — Transparent fee policy, installment guidelines & downloadable fee slip action.
5. **Campus & Life**:
   - `/facilities` — Deep dive into Classrooms, Library, Playground, ICT Lab, Drinking Water, Sanitation, and Safety.
   - `/activities` — Sports, Cultural Events, Art & Craft, Science Fairs, Celebrations.
   - `/achievements` — Academic consistency, athletic podiums, and student honors.
   - `/gallery` — Categorized masonry photo gallery with full-screen lightbox modal & Next/Previous navigation.
   - `/notices` — Searchable, filterable notice repository with downloadable circulars.
   - `/contact` — Campus address, verified office hours, interactive form, and Google Maps embed.
6. **Compliance & Legal**:
   - `/privacy` — Student and parent data protection policy.
   - `/terms` — Official website terms of use.
   - `/_not-found` — Custom 404 error page.

### Admin Panel & Dynamic APIs
- `/admin/login` — Secure administrator login portal.
- `/admin` — Full administration control panel:
  - **Overview**: Real-time KPI counters (Enquiries, Notices, Gallery, Faculty).
  - **Manage Notices**: Add, edit, toggle published status, delete.
  - **Manage Gallery**: Add images with captions & categories, delete.
  - **Manage Enquiries**: Review parent submissions, update status (*New*, *Contacted*, *Enrolled*, *Archived*), delete.
  - **Manage Events**: Schedule sports days, science fairs, celebrations.
  - **Manage Faculty**: Add/edit teachers and subject coordinators.
  - **School Info & Stats**: Update phone, email, visiting hours, and verified student/teacher counts.
- **REST APIs**:
  - `/api/auth/login`, `/api/auth/logout`, `/api/auth/me`
  - `/api/notices` (GET, POST, PUT, DELETE)
  - `/api/gallery` (GET, POST, DELETE)
  - `/api/enquiries` (GET, POST, PUT, DELETE)
  - `/api/events` (GET, POST, DELETE)
  - `/api/faculty` (GET, POST, PUT, DELETE)
  - `/api/settings` (GET, PUT)
- **SEO & Discovery**:
  - `/sitemap.xml` — Dynamic XML sitemap covering all canonical URLs.
  - `/robots.txt` — Search engine crawler directives.
  - Schema.org `EducationalOrganization` JSON-LD structured data.

---

## 🔐 Administrator Access

- **URL**: `http://localhost:3000/admin/login`
- **Username**: `admin`
- **Password**: `golden2015`

*(Credentials can be configured via environment variables `ADMIN_USERNAME` and `ADMIN_PASSWORD`)*

---

## 🚀 Running the Project

Navigate into the application folder:

```bash
cd Golden_Public_School/goldenschool
```

### Development Mode
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm run start
```
