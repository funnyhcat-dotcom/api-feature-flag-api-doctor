#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { auditFeatureFlagApiDocs, formatReport, parseArgs } from '../src/index.js';
const help=`api-feature-flag-api-doctor

Audit feature flag API docs for flag model, evaluation, targeting, rollout, environments, fallbacks, SDK caching, audit logs, permissions, rollback, examples, metrics, consistency, cleanup, and privacy.

Usage:\n  api-feature-flag-api-doctor <file.md> [--min-score 80] [--json] [--expect-fail]\n`;
try{const args=parseArgs(process.argv.slice(2));if(args.help){console.log(help);process.exit(0)}if(!args.file)throw new Error('Missing file. Run with --help for usage.');const report=auditFeatureFlagApiDocs(readFileSync(args.file,'utf8'),{minScore:args.minScore});if(args.json)console.log(JSON.stringify(report,null,2));else console.log(formatReport(report));process.exit((args.expectFail?!report.passed:report.passed)?0:1)}catch(e){console.error(`api-feature-flag-api-doctor: ${e.message}`);process.exit(2)}
