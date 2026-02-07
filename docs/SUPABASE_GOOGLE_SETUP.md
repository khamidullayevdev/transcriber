# Supabase Auth va Google sozlash (Transcriber loyihasi)

## 1. API kalitlar

- **Dashboard:** [Supabase Dashboard](https://supabase.com/dashboard) → loyihangiz (transcriber) → **Project Settings** → **API**
- **Project URL** → `.env` da `VITE_SUPABASE_URL`
- **anon public** key → `.env` da `VITE_SUPABASE_ANON_KEY`

## 2. Email/parol auth

- **Authentication** → **Providers** → **Email**
- **Enable Email provider** yoqing
- Kerak bo‘lsa **Confirm email** ni yoqing yoki o‘chiring

## 3. Google bilan kirish

- **Authentication** → **Providers** → **Google**
- **Enable Google provider** yoqing
- **Google Cloud Console** da OAuth 2.0 Client ID yarating:
  - [Google Cloud Console](https://console.cloud.google.com/apis/credentials) → **Create Credentials** → **OAuth client ID**
  - Application type: **Web application**
  - Authorized redirect URIs: Supabase da ko‘rsatilgan **Callback URL** ni nusxalang (masalan: `https://<project-ref>.supabase.co/auth/v1/callback`)
- **Client ID** va **Client Secret** ni Supabase Google provider sozlamalariga kiriting va **Save**

To‘liq qadamlar: [Login with Google | Supabase Docs](https://supabase.com/docs/guides/auth/social-login/auth-google)

## 4. Site URL (Google OAuth uchun)

- **Authentication** → **URL Configuration**
- **Site URL**: development uchun `http://localhost:5173`, production uchun domeningiz
- **Redirect URLs**: `http://localhost:5173/**` va production URL qo‘shing
