# @mrk-us/oxlint-plugin

Custom Oxlint rules shared across mrk.us repositories.

## Usage

Install as a dev dependency:

```bash
bun add -d @mrk-us/oxlint-plugin
```

Add the plugin to `oxlint.config.mts`:

```ts
import { defineConfig } from "oxlint";

export default defineConfig({
  jsPlugins: ["@mrk-us/oxlint-plugin"],
  rules: {
    "repo/no-chained-type-assertions": "error",
    "repo/no-dev-env-branch": "error",
    "repo/no-em-dash-copy": "error",
    "repo/no-low-value-comments": "error",
    "repo/no-mock-own-module": "error",
    "repo/no-object-parameters": "error",
    "repo/no-polling-loop-in-tests": "error",
    "repo/no-process-env-passthrough": "error",
    "repo/no-real-time-wait-in-tests": "error",
    "repo/no-test-code-in-prod": "error",
    "repo/no-test-in-loop": "error",
    "repo/no-test-timeout-or-unreasoned-skip": "error",
    "repo/no-to-throw-message": "error",
    "repo/no-unknown-returns": "error",
    "repo/no-unknown-type-aliases": "error",
    "repo/no-unsafe-dictionary-type": "error",
    "repo/no-wall-clock-in-tests": "error",
    "repo/no-widen-then-assert": "error",
    "repo/require-suppression-reason": "error",
  },
});
```

To compose these rules into a repo-specific plugin under another namespace:

```ts
import { rules as sharedRules } from "@mrk-us/oxlint-plugin";
import { definePlugin } from "@oxlint/plugins";

export default definePlugin({
  meta: { name: "my-repo" },
  rules: {
    ...sharedRules,
  },
});
```
