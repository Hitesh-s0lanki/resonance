# Modal Commands

## Secrets

```bash
modal secret create cloudflare-r2 AWS_ACCESS_KEY_ID=<r2-access-key-id> AWS_SECRET_ACCESS_KEY=<r2-secret-access-key> R2_BUCKET_NAME=<bucket-name> R2_ACCOUNT_ID=<account-id>
```

```bash
modal secret create hf-token HF_TOKEN=<your-huggingface-token>
```

```bash
modal secret create chatterbox-api-key CHATTERBOX_API_KEY=<your-api-key>
```

## Deploy

```bash
modal deploy chatterbox_tts.py
```

## Sync OpenAPI types

```bash
npm run sync-api
```

## Test locally

```bash
modal run chatterbox_tts.py --prompt "Hello from Chatterbox." --voice-key "voices/system/<voice-id>"
```
