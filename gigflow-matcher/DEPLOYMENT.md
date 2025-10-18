# GigFlow Matcher - Deployment Guide

## 🚀 Quick Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/gigflow-matcher)

## 📋 Prerequisites

- Vercel account
- Whop account with API credentials
- GitHub repository (optional, but recommended)

## 🔧 Environment Variables

Set these environment variables in your Vercel dashboard:

### Required Variables
```env
WHOP_API_KEY=your_whop_api_key
NEXT_PUBLIC_WHOP_APP_ID=your_whop_app_id
NEXT_PUBLIC_WHOP_AGENT_USER_ID=your_whop_agent_user_id
NEXT_PUBLIC_WHOP_COMPANY_ID=your_whop_company_id
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
```

### Optional Variables
```env
NODE_ENV=production
NEXT_PUBLIC_ANALYTICS_ID=your_analytics_id
```

## 🚀 Deployment Steps

### Method 1: Vercel CLI (Recommended)

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   cd gigflow-matcher
   vercel --prod
   ```

4. **Set Environment Variables:**
   ```bash
   vercel env add WHOP_API_KEY
   vercel env add NEXT_PUBLIC_WHOP_APP_ID
   vercel env add NEXT_PUBLIC_WHOP_AGENT_USER_ID
   vercel env add NEXT_PUBLIC_WHOP_COMPANY_ID
   vercel env add NEXT_PUBLIC_APP_URL
   ```

5. **Redeploy with Environment Variables:**
   ```bash
   vercel --prod
   ```

### Method 2: GitHub Integration

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Add environment variables
   - Deploy

### Method 3: Direct Upload

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Upload to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Upload the `.next` folder
   - Add environment variables
   - Deploy

## 🔧 Configuration

### Vercel Configuration

The project includes a `vercel.json` file with:
- Next.js framework detection
- Environment variable mapping
- Security headers
- Function timeouts

### Custom Domain (Optional)

1. **Add Domain in Vercel:**
   - Go to your project settings
   - Add your custom domain
   - Update DNS records

2. **Update Environment Variables:**
   ```env
   NEXT_PUBLIC_APP_URL=https://your-domain.com
   ```

## 🧪 Testing

### Local Testing
```bash
npm run dev
```

### Production Testing
1. Deploy to Vercel
2. Test all features:
   - Onboarding flow
   - Matching algorithm
   - Tier gating
   - Chat functionality
   - Revenue tracking

## 🔍 Monitoring

### Vercel Analytics
- Built-in performance monitoring
- Real-time logs
- Error tracking

### Custom Analytics
Add your analytics ID to environment variables:
```env
NEXT_PUBLIC_ANALYTICS_ID=your_analytics_id
```

## 🚨 Troubleshooting

### Common Issues

1. **Build Failures:**
   - Check environment variables
   - Verify TypeScript compilation
   - Check for missing dependencies

2. **Runtime Errors:**
   - Check Vercel function logs
   - Verify API endpoints
   - Check environment variable access

3. **Whop Integration Issues:**
   - Verify API credentials
   - Check Whop SDK version
   - Test API endpoints

### Debug Commands

```bash
# Check build locally
npm run build

# Type check
npm run type-check

# Lint check
npm run lint

# Test production build locally
npm run start
```

## 📊 Performance

### Optimization Features
- Static generation for better performance
- Image optimization with Next.js
- Code splitting
- Tree shaking

### Monitoring
- Core Web Vitals tracking
- Bundle size analysis
- Performance budgets

## 🔒 Security

### Security Headers
- X-Content-Type-Options: nosniff
- X-Frame-Options: DENY
- X-XSS-Protection: 1; mode=block

### Environment Variables
- Never commit `.env.local` to version control
- Use Vercel's secure environment variable storage
- Rotate API keys regularly

## 📈 Scaling

### Vercel Limits
- Free tier: 100GB bandwidth/month
- Pro tier: 1TB bandwidth/month
- Function execution time: 10s (Hobby), 60s (Pro)

### Optimization Tips
- Use static generation where possible
- Implement caching strategies
- Monitor bundle sizes
- Use CDN for static assets

## 🆘 Support

### Resources
- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Whop SDK Documentation](https://docs.whop.com)

### Getting Help
- Check Vercel function logs
- Review build output
- Test locally first
- Check environment variables

---

## 🎉 Success!

Once deployed, your GigFlow Matcher will be available at:
`https://your-app.vercel.app`

Remember to:
1. Test all features
2. Set up monitoring
3. Configure custom domain (optional)
4. Set up analytics
5. Monitor performance

Happy creating! 🚀
