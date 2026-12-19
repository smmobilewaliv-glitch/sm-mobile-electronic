# Cloudflare Migration Checklist

## Pre-Migration Preparation

### 1. DNS Records to Preserve
- [ ] A records for your custom domain
- [ ] MX records for email
- [ ] Any existing CNAME, TXT, or SRV records
- [ ] SPF, DKIM, DMARC records if you send email

### 2. SSL/TLS Settings to Configure
- [ ] Set SSL/TLS mode to "Full (strict)" in Cloudflare
- [ ] Enable "Always Use HTTPS"
- [ ] Enable "Automatic HTTPS Rewrites"
- [ ] Enable "HTTP Strict Transport Security (HSTS)"

### 3. Page Rules (if needed)
- [ ] Always use HTTPS
- [ ] Cache everything (for static content)
- [ ] Bypass cache for admin/API endpoints

## Migration Steps

### Step 1: Create Cloudflare Account
1. Sign up at cloudflare.com
2. Add your site
3. Choose a plan (Free is often sufficient for static sites)

### Step 2: Update Nameservers
1. Cloudflare will provide 2 nameservers
2. Update your domain's nameservers at your registrar
3. DNS changes can take 1-24 hours to propagate

### Step 3: Deploy to Cloudflare Pages
1. Connect your Git repository to Cloudflare Pages OR
2. Create manual deployment with your files
3. Upload: index.html, styles.css, script.js, assets/, _headers, .nojekyll

### Step 4: Configure Custom Domain in Pages
1. Go to Pages > Your Site > Custom Domains
2. Add your Cloudflare Pages default URL: `my-website.pages.dev`
   - OR add your custom domain if you have one registered
3. Cloudflare will display a CNAME record to add

### Step 5: Set Up Domain Redirects
1. Go to Pages > Your Site > Redirects
2. Add redirect to Cloudflare's default URL:
   - **Source**: `https://my-website-2cc149.netlify.app/:splat`
   - **Destination**: `https://my-website.pages.dev/$1`
   - **Status Code**: 301 (Permanent Redirect)

### Step 6: Verify DNS Records
Ensure these DNS records are in Cloudflare:
```
Type: CNAME
Name: @ (or your domain)
Content: <provide-value-from-Cloudflare>
TTL: Auto
```

### Step 7: Test and Monitor
- [ ] Test site loads over HTTPS
- [ ] Check SSL certificate is valid
- [ ] Verify all assets load correctly
- [ ] Test redirect from old Netlify URL

## Post-Migration Checklist

### Performance Optimization
- [ ] Enable Brotli compression
- [ ] Enable Mirage (image optimization)
- [ ] Set up Polish (image optimization)
- [ ] Configure caching levels

### Analytics and Monitoring
- [ ] Enable Analytics in Cloudflare dashboard
- [ ] Set up Uptime Monitoring
- [ ] Configure alerts for downtime

### SEO Considerations
- [ ] Update sitemap if URL structure changed
- [ ] Submit sitemap to Google Search Console
- [ ] Verify domain in Google Search Console

## Common Issues

1. **DNS not propagating**: Wait 24-48 hours, check with `dig` or `nslookup`
2. **SSL certificate issues**: Ensure DNS is correct first
3. **Mixed content warnings**: Update all resource URLs to HTTPS
4. **Redirect loops**: Check for circular redirects in _headers or page rules