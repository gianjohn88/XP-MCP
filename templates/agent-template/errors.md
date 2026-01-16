# {{NAME}} API Error Reference

Common errors and how to handle them.

## Authentication Errors

### 401 Unauthorized
**Cause**: Invalid or missing API credentials

**Solutions**:
1. Verify API key is correct
2. Check if key has expired
3. Ensure proper header format

```typescript
// Correct header format
headers: {
  "Authorization": `Bearer ${API_KEY}`
}
```

### 403 Forbidden
**Cause**: Insufficient permissions

**Solutions**:
1. Check API key permissions
2. Verify account has access to this endpoint
3. Contact support if issue persists

---

## Rate Limiting

### 429 Too Many Requests
**Cause**: Exceeded rate limits

**Rate Limits**:
- Standard: X requests/minute
- Authenticated: Y requests/minute

**Solutions**:
1. Implement exponential backoff
2. Cache responses where appropriate
3. Batch requests when possible

```typescript
async function withRetry<T>(fn: () => Promise<T>, maxRetries = 3): Promise<T> {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (error.status === 429 && i < maxRetries - 1) {
        const delay = Math.pow(2, i) * 1000;
        await new Promise(r => setTimeout(r, delay));
        continue;
      }
      throw error;
    }
  }
  throw new Error('Max retries exceeded');
}
```

---

## Request Errors

### 400 Bad Request
**Cause**: Invalid request parameters

**Solutions**:
1. Check required fields are present
2. Validate data types
3. Check field value constraints

### 404 Not Found
**Cause**: Resource doesn't exist

**Solutions**:
1. Verify resource ID is correct
2. Check if resource was deleted
3. Ensure correct endpoint URL

---

## Debugging Tips

### Enable Debug Logging
```typescript
// Log request details
console.log('Request:', { url, method, headers, body });

// Log response
const response = await fetch(url, options);
console.log('Response:', response.status, await response.text());
```

### Verify API Connectivity
```bash
curl -X GET "https://api.{{name}}.com/v1/health" \
  -H "Authorization: Bearer $API_KEY"
```
