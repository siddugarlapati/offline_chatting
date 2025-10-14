# Security Guidelines

## Environment Variables

**NEVER** commit API keys, secrets, or credentials to version control.

### Required Environment Variables

#### Server (.env in server/)
```env
PORT=5000
MONGODB_URI=your-mongodb-connection-string
JWT_SECRET=generate-a-strong-random-secret
CLIENT_URL=your-frontend-url
CLOUDINARY_CLOUD_NAME=your-cloudinary-name
CLOUDINARY_API_KEY=your-cloudinary-key
CLOUDINARY_API_SECRET=your-cloudinary-secret
NODE_ENV=production
```

#### Client (.env in client/)
```env
VITE_API_URL=your-backend-api-url
VITE_SOCKET_URL=your-backend-socket-url
```

## Generating Secure Secrets

### JWT Secret
Generate a strong random secret:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### MongoDB URI
- Use MongoDB Atlas for production
- Enable IP whitelist
- Use strong passwords
- Enable authentication

### Cloudinary
- Sign up at cloudinary.com
- Get credentials from dashboard
- Never expose in client-side code

## Best Practices

1. **Never hardcode credentials** - Always use environment variables
2. **Use .gitignore** - Ensure .env files are ignored
3. **Rotate secrets regularly** - Change JWT secrets periodically
4. **Use HTTPS in production** - Enable SSL/TLS
5. **Validate all inputs** - Sanitize user data
6. **Rate limiting** - Implement API rate limits
7. **Monitor logs** - Watch for suspicious activity

## Deployment Checklist

- [ ] All environment variables configured
- [ ] .env files not committed to git
- [ ] Strong JWT secret generated
- [ ] MongoDB authentication enabled
- [ ] HTTPS enabled
- [ ] CORS properly configured
- [ ] Rate limiting implemented
- [ ] Input validation in place
- [ ] Error messages don't leak sensitive info
- [ ] Dependencies updated and audited

## Reporting Security Issues

If you discover a security vulnerability, please email security@example.com instead of using the issue tracker.
