# API Convention

## Base Path

`/api/v1`

## Success Envelope

```json
{
  "data": {},
  "request_id": "req_xxx"
}
```

## Error Envelope

```json
{
  "error": {
    "code": "UNKNOWN_ERROR",
    "message": "Something went wrong"
  },
  "request_id": "req_xxx"
}
```
