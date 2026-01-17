# Gemini API Errors

## 400 - Bad Request
**Cause:** Invalid request format.
**Solution:** Check content format, model name.

## 403 - Forbidden
**Cause:** Invalid API key or quota exceeded.
**Solution:** Verify API key, check quota.

## 429 - Rate Limited
**Cause:** Too many requests.
**Solution:** Implement backoff, reduce request rate.

## Safety Filters
Gemini may block content due to safety filters. Check `promptFeedback` in response.
