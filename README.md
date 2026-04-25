# WPNuxt Starter

A production-ready headless WordPress + Nuxt 3 starter using **WPNuxt**.

---

## Stack

| Layer        | Tool                              |
|--------------|-----------------------------------|
| CMS          | WordPress + WPGraphQL plugin      |
| Frontend     | Nuxt 3 (SSR + ISR)                |
| WP Bridge    | `@wpnuxt/core` + `@wpnuxt/blocks` |
| Blocks       | Gutenberg → Vue components        |
| Images       | `@nuxt/image` (NuxtImg)           |
| Hosting      | Vercel / Netlify (Nuxt frontend)  |

---

## WordPress Setup (one-time)

1. Install WordPress on any PHP host (Hostinger, Kinsta, etc.)
2. Install these plugins from WP Admin → Plugins → Add New:
   - **WPGraphQL** (free, required)
   - **WPGraphQL Content Blocks** (for Gutenberg block support)
   - **WPGraphQL JWT Authentication** (if using `@wpnuxt/auth`)
   - *(optional)* **Advanced Custom Fields** + **WPGraphQL for ACF**
   - *(optional)* **Yoast SEO** + **WPGraphQL Yoast SEO Addon**
3. Go to WP Admin → GraphQL → Settings → enable GraphQL endpoint
4. That's it — no cPanel needed again!

---

## Local Development

```bash
# 1. Clone / copy this project
cp .env.example .env

# 2. Fill in your WordPress URL in .env
WORDPRESS_URL=https://your-wordpress-site.com

# 3. Install dependencies
pnpm install   # or npm install / yarn

# 4. Start dev server
pnpm dev
```

Visit `http://localhost:3000`

---

## Project Structure

```
wpnuxt-starter/
├── assets/css/
│   └── main.css              # Global styles & design tokens
├── components/
│   ├── blocks/
│   │   └── CoreParagraph.vue # Override Gutenberg block rendering
│   ├── layout/
│   │   ├── Header.vue        # Site header + nav from WP menus
│   │   └── Footer.vue        # Site footer
│   └── ui/
│       └── PostCard.vue      # Reusable post card component
├── pages/
│   ├── index.vue             # Homepage (latest posts)
│   ├── blog/
│   │   ├── index.vue         # Blog listing with pagination
│   │   └── [slug].vue        # Single post page
│   └── [...uri].vue          # Catch-all: any WordPress page
├── app.vue                   # Root layout
├── error.vue                 # 404 / error page
├── nuxt.config.ts            # Nuxt + WPNuxt config
└── .env.example              # Environment variables template
```

---

## Key Composables (from WPNuxt)

```ts
// Posts
const { data: posts, loadMore, pageInfo } = await usePosts({ first: 9 })
const { data: post } = await usePostByUri({ uri: '/my-post' })

// Pages
const { data: page } = await usePageByUri({ uri: '/about' })
const { data: pages } = await usePages()

// Navigation menus
const { data: menu } = await useMenuByLocation({ location: 'PRIMARY' })
```

---

## Deploying to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variable in Vercel dashboard:
# WORDPRESS_URL = https://your-wordpress-site.com
```

### Auto-rebuild on WordPress publish

1. In Vercel → Project → Settings → Git → **Deploy Hooks** → create a hook URL
2. In WordPress, install **WP Webhooks** plugin
3. Create a webhook: trigger = `post_published`, URL = your Vercel deploy hook
4. Now every time you publish a post, Vercel rebuilds automatically!

---

## Customising Gutenberg Blocks

Create a Vue file in `components/blocks/` matching the block name:

| Gutenberg Block    | Vue Component         |
|--------------------|-----------------------|
| `core/paragraph`   | `CoreParagraph.vue`   |
| `core/heading`     | `CoreHeading.vue`     |
| `core/image`       | `CoreImage.vue`       |
| `core/button`      | `CoreButton.vue`      |
| `acf/my-block`     | `AcfMyBlock.vue`      |

Your component automatically overrides the default WPNuxt renderer.

---

## Environment Variables

| Variable           | Description                           |
|--------------------|---------------------------------------|
| `WORDPRESS_URL`    | Your WordPress site URL (no trailing slash) |
| `WORDPRESS_DOMAIN` | Domain only, for NuxtImg whitelisting |
| `NUXT_PUBLIC_SITE_URL` | Your Nuxt frontend URL            |
