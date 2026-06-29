# api-feature-flag-api-doctor

A zero-dependency CLI that audits feature flag API documentation.

It checks flag models, evaluation APIs, targeting rules, percentage rollout, environments, defaults/fallbacks, SDK caching, audit logs, permissions, kill switches, API examples, metrics/experiments, consistency, stale flag cleanup, and privacy for targeting attributes.

## Quick start

```bash
npx api-feature-flag-api-doctor docs/feature-flags.md
```

## Checks

- flag model and fields
- evaluation API / SDK behavior
- targeting rules and segments
- percentage rollout bucketing/stickiness
- environments
- defaults and fallback values
- SDK caching and refresh
- audit logs / change history
- RBAC and approvals
- kill switch / rollback
- API examples
- metrics / experiments / exposure events
- consistency and propagation latency
- stale flag cleanup
- privacy for targeting attributes

## CI

```bash
api-feature-flag-api-doctor docs/feature-flags.md --min-score 85
```

## License

MIT
