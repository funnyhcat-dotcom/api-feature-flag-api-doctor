# Feature flag API

A feature flag has key, name, description, enabled, variation, environment, owner, and expiry fields. Environments are dev, test, staging, and production/live.

## Evaluation API and SDK

```bash
curl 'https://api.example.com/v1/flags/new_checkout/evaluate?user_id=user_123'
```

```json
{"key":"new_checkout","isEnabled":true,"variation":"treatment","reason":"targeting_match"}
```

SDK client calls such as `client.isEnabled('new_checkout', user)` return flag value/variation. Unknown flag, offline mode, or API failure uses default/fallback value; critical flags fail closed.

## Targeting and rollout

Targeting rules use segments, audience, attributes, and conditions. Percentage rollout uses consistent hashing and sticky buckets so a user stays in the same variation.

Propagation is eventually consistent within 30 seconds. SDKs cache flags with TTL, refresh by polling or streaming, and can serve stale values during outages.

## Safety and operations

RBAC permissions: owner/admin can edit flags, approvals required for production. Audit log records who changed a flag, actor, approval, and change history.

Emergency kill switch can disable quickly, rollback, revert, or stop a rollout. Exposure metrics, A/B experiment analytics, and conversion events are recorded.

```bash
curl -X PATCH https://api.example.com/v1/flags/new_checkout \
  -d '{"enabled":false,"rollout":0}'
```

Targeting attributes may contain PII/personal data, so minimize, redact, and follow privacy rules. Stale flags require cleanup, owner review, expiry date, and technical debt removal.
