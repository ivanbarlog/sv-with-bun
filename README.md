# sveltekit build with bun debugging

```bash
bun i
bun run debug
```

`debug` will build the sveltekit app and serves build through bun simulating lambda execution with custom runtime.

You should see following error when navigating to `Error 2` and submitting the form:

```
[500] POST /error2
Error: https://svelte.dev/e/lifecycle_outside_component
    at lifecycle_outside_component (/Users/ivan/data/work/github.com/beesolve/sv-with-bun/.svelte-kit/adapter-bun-lambda/chunks/context.js:3:15)
    at get_or_init_context_map (/Users/ivan/data/work/github.com/beesolve/sv-with-bun/.svelte-kit/adapter-bun-lambda/chunks/context.js:24:5)
    at getContext (/Users/ivan/data/work/github.com/beesolve/sv-with-bun/.svelte-kit/adapter-bun-lambda/chunks/context.js:11:23)
    at status (/Users/ivan/data/work/github.com/beesolve/sv-with-bun/.svelte-kit/adapter-bun-lambda/chunks/index2.js:48:12)
    at <anonymous> (/Users/ivan/data/work/github.com/beesolve/sv-with-bun/.svelte-kit/adapter-bun-lambda/entries/fallbacks/error.svelte.js:6:41)
    at child (/Users/ivan/data/work/github.com/beesolve/sv-with-bun/.svelte-kit/adapter-bun-lambda/chunks/index.js:271:20)
    at component (/Users/ivan/data/work/github.com/beesolve/sv-with-bun/.svelte-kit/adapter-bun-lambda/chunks/index.js:292:24)
    at Error2 (/Users/ivan/data/work/github.com/beesolve/sv-with-bun/.svelte-kit/adapter-bun-lambda/entries/fallbacks/error.svelte.js:5:14)
    at children (/Users/ivan/data/work/github.com/beesolve/sv-with-bun/.svelte-kit/adapter-bun-lambda/chunks/internal.js:2513:11)
    at _layout (/Users/ivan/data/work/github.com/beesolve/sv-with-bun/.svelte-kit/adapter-bun-lambda/entries/pages/_layout.svelte.js:9:3)
```

> [!Note]
> `Error 1` does not produce an error anymore - I am keeping it here as I might try to replicate this error within this repository.


Tested with Bun [1.3.5](https://bun.com/blog/bun-v1.3.5)
