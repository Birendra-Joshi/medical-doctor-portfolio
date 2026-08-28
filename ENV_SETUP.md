# Environment Configuration Guide

This file explains how to set up environment variables for the medical doctor portfolio.

## Setup Instructions

1. **Copy the example file:**
   ```bash
   cp .env.example .env.local
   ```

2. **Fill in your actual values** in `.env.local`

## Available Variables

### Email Service

Choose ONE email service to configure:

#### Option 1: Resend (Recommended)

```bash
RESEND_API_KEY=your_resend_api_key_here
```

- Sign up at https://resend.com
- Get your API key from the dashboard
- Update `app/api/contact/route.ts` to use Resend

#### Option 2: Nodemailer (Gmail, Outlook, Custom SMTP)

```bash
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
SMTP_FROM=noreply@yourdomain.com
```

**For Gmail:**
- Enable 2-Factor Authentication
- Generate an [App Password](https://myaccount.google.com/apppasswords)
- Use the app password in `SMTP_PASSWORD`

#### Option 3: No Email (Development)

By default, the contact form logs submissions to the console without sending emails.

### Application Variables

```bash
# Your website URL
NEXT_PUBLIC_SITE_URL=https://doctor-portfolio.example.com

# Doctor's name (used in various places)
NEXT_PUBLIC_DOCTOR_NAME="Dr. John Smith"

# Email to receive contact form submissions
CONTACT_EMAIL_TO=doctor@example.com
```

## Security Notes

⚠️ **IMPORTANT:**

- **Never commit `.env.local`** to version control
- `.env.local` is already in `.gitignore`
- Never expose API keys in client-side code
- Use server-side only environment variables
- Rotate API keys regularly
- Use strong passwords for SMTP

## Email Integration Examples

### Using Resend

```typescript
// app/api/contact/route.ts
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  const body = await request.json();
  
  await resend.emails.send({
    from: 'onboarding@resend.dev',
    to: process.env.CONTACT_EMAIL_TO!,
    subject: `New contact from ${body.name}`,
    html: `<p>${body.message}</p>`,
  });
}
```

### Using Nodemailer

```typescript
// app/api/contact/route.ts
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT!),
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

export async function POST(request: NextRequest) {
  const body = await request.json();
  
  await transporter.sendMail({
    from: process.env.SMTP_FROM,
    to: process.env.CONTACT_EMAIL_TO,
    subject: `New contact from ${body.name}`,
    html: `<p>${body.message}</p>`,
  });
}
```

## Troubleshooting

**Contact form not sending?**
- Check that `.env.local` is in the root directory
- Restart the development server after changing `.env.local`
- Check server logs for error messages
- Verify API key/credentials are correct

**SMTP authentication failing?**
- Verify host, port, user, and password
- Check if 2FA is enabled (Gmail)
- Ensure app-specific passwords are used (Gmail)
- Check firewall/network restrictions

**Resend API errors?**
- Verify the API key is correct
- Check Resend dashboard for rate limits
- Ensure email is verified in Resend

## Production Deployment

When deploying to production (Vercel, etc.):

1. Add environment variables in the platform's dashboard:
   - Vercel: Settings → Environment Variables
   - Netlify: Site settings → Build & deploy → Environment

2. Set the correct `NEXT_PUBLIC_SITE_URL` for your domain

3. Use the same variable names as in `.env.example`

4. Do not use `.env.local` in production

## Support

For email service issues, refer to:
- Resend: https://resend.com/docs
- Nodemailer: https://nodemailer.com
- Gmail App Passwords: https://support.google.com/accounts/answer/185833
