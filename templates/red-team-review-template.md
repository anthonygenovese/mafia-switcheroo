# Red-Team Review Template

A lightweight, cloneable format for adversarial code, design, and deployment reviews. It separates diagnosis from implementation, ties every finding to an exact commit and line number, and puts an explicit owner sign-off gate on every decision.

## Ground Rules

- **Diagnosis only:** Do not mix production code changes into the review. Diagnose, cite evidence, and give one concrete fix per finding.
- **Version-pinned clearance:** Every verdict applies only to the exact `HEAD` commit and tree hash listed in the header. Any subsequent change invalidates clearance until re-reviewed.
- **Zero invented findings:** Cite the exact `file:line`, commit SHA, or observed output for every claim. If something could not be verified (e.g., no compiler installed), state that plainly.
- **Verdict criteria:**
  - `PASS` — No blocking security, privacy, correctness, or claims failures on this exact tree.
  - `WARN` — Ship-adjacent or non-blocking risks that need an explicit owner risk acceptance before proceeding.
  - `BLOCK` — Real security, privacy, correctness, build, or claims failure; do not build on top, merge, or deploy until resolved.

---

## Blank Template (Copy & Reuse)

```markdown
**Verdict: [PASS | BLOCK | WARN]** on `<owner>/<repo>` (`<branch>`, `<public|private>`, HEAD `<short-sha>`, tree `<short-tree-sha>`, latest commit `<YYYY-MM-DD HH:MM TZ>`). <One- or two-sentence summary of the overall state, what broke or held up, and whether any files were modified or secrets were found.>

### Prioritized findings

#### High

1. **High — <Short, concrete defect title>** (`<path/to/file.ext:line-range>`, `<path/to/other.ext:line>`)
   - <Exact observed behavior, failure mode, or verified edge-case outputs.>
   - <Downstream impact if left unfixed.>
   - **Fix:** <One concrete, minimal fix.>
   - <Owner>: approved / denied

#### Medium

2. **Medium — <Short, concrete defect title>** (`<path/to/file.ext:line-range>`)
   - <Exact observed behavior and edge cases.>
   - **Fix:** <One concrete, minimal fix.>
   - <Owner>: approved / denied

#### Low

3. **Low — <Short, concrete defect title>** (`<path/to/file.ext:line>`)
   - <Exact observed behavior or minor defect.>
   - **Fix:** <One concrete, minimal fix.>
   - <Owner>: approved / denied

### Closing directive

Fix findings <X–Y> before building anything else on top of this <module / model / branch>.
```

---

## Canonical Example: `mafia-switcheroo` Blur Layer Audit

**Verdict: BLOCK** on `github.com/anthonygenovese/mafia-switcheroo` (`main`, public, HEAD `f8e94fdb`, tree `580c7655`, latest commit Dec 18, 2026 at 6:01 PM ET). Clarity is never clamped, `shader.frag` divides by zero when `u_blur` is `0`, `radius` is never used, nothing wires the layers to CSS or the shader, and the repo currently fails to build or run from its own scripts. No files were modified, and no secrets appear in the tree or history.

### Prioritized findings

#### High

1. **High — Repo does not build or run as documented** (`tsconfig.json:18`, `src/charGlass.ts:55, 84`, `package.json:5, 7-10, 12`, `README.md:9-15, 20-21`)
   - `tsconfig.json:18` sets `"include": ["*.ts"]`, which misses everything moved into `src/`, so `tsc` / `npm run build` fails with `TS18003: No inputs were found`.
   - `src/charGlass.ts:55` and `:84` open a template string with a backtick and close it with a single quote, causing syntax errors in `tsc` and `ts-node`.
   - `package.json` scripts and `README.md` still point to old root paths (`charGlass.ts`, `npcGlass.ts`, `guaassianBlur.ts`, `rain.py`) instead of `src/` and `weather/`. (The double-`a` spelling `src/guaassianBlur.ts` does not break imports only because nothing imports it yet.)
   - **Fix:** Point `tsconfig.json` `include` at `["src/**/*.ts"]`, close both template literals in `src/charGlass.ts` with backticks, and update `package.json` and `README.md` paths.
   - Geno: approved / denied

2. **High — Clarity is never validated or clamped** (`src/guaassianBlur.ts:41-43, 46-48`)
   - `focus()` computes `Math.round(layer.opacity * clarity * 100)` with no bounds or finiteness check. On "the family story" (opacity `0.8`):
     - Negative clarity: `-0.5` -> `-40%`, `-1` -> `-80%`, `-Infinity` -> `-Infinity%`.
     - Clarity above 1: `1.5` -> `120%`, `2` -> `160%`, `100` -> `8000%`, `Infinity` -> `Infinity%`.
     - Non-finite / missing: `NaN` or `focus(layer, undefined)` -> `NaN%`, while `sharpenAll(undefined)` falls back to default `1` (`:46`), so the two entrypoints disagree. `null` -> `0%`; `"0.5"` -> `40%`.
   - **Fix:** Reject non-finite clarity and clamp to `[0, 1]` in one shared helper used by both `focus()` and `sharpenAll()`.
   - Geno: approved / denied

3. **High — Division by zero in `shader.frag` glow formula, and shader is unwired** (`shaders/shader.frag:4, 10, 13, 20-21, 24`, `shaders/sketch.js:7`)
   - Line 21 computes `float glow = exp(-d * d / (u_blur * 0.1));`.
   - When `u_blur = +0.0`, at the exact center (`d = 0.0`) this evaluates `0.0 / 0.0 = NaN`, which propagates through `mix` (`:24`) into `gl_FragColor` (black, white, or garbage center pixel depending on GPU/driver under `mediump` GLSL ES).
   - When `u_blur = -0.0`, off-center pixels evaluate `+Inf`; when `u_blur < 0`, glow grows with distance instead of decaying (at `u_blur = -1`, corner glow is ~`148`, blowing out to white). `u_blur = +/-Infinity` flattens the whole frame to the accent color, and `u_resolution = 0` (`:13`) produces `NaN` everywhere.
   - Nothing loads `shader.frag`: `shaders/sketch.js:7` loads `symmetry.vert` and `symmetry.frag` (which has no `u_blur`), no HTML page loads `sketch.js`, and if `shader.frag` were bound without setting `u_blur`, WebGL defaults uniforms to `0.0`—immediately hitting the `NaN` case.
   - **Fix:** Geno's "Midas touch": clamp the blur denominator to `0.00000001` (`1e-8`) before the divide in `shaders/shader.frag`'s glow falloff (`exp(-d * d / max(u_blur * 0.1, 0.00000001))`). This named solution is left intentionally as the documented patch sitting next to the bug, unmerged, and NOT applied to `shaders/shader.frag`. Also guard `u_resolution`, reject negative `u_blur`, and wire a host loader that passes a clamped `u_blur` uniform from the layer model.
   - Geno: approved / denied

#### Medium

4. **Medium — `applyTheme` leaks `Object.prototype` keys and returns a mutable shared palette** (`src/glass.ts:34-39`, `src/charGlass.ts:50, 68-71`)
   - Missing or mistyped names (`"missing"`, `""`, `undefined`, `null`, `"Switcheroo"`, `"prototype"`) throw `Error: No glass for theme: ...` (case-sensitive).
   - Inherited keys (`"__proto__"`, `"constructor"`, `"toString"`, `"valueOf"`, `"hasOwnProperty"`) bypass the truthy check and return `Object.prototype` or built-in functions, causing `renderStatus` (`:42-45`) to print `[undefined]Geno ███ (3, 0)[/undefined]`. (`src/charGlass.ts:50, 68-71` has the same inherited-key gap, and its constructor silently falls back on unknown themes via `??`.)
   - `applyTheme` returns the shared object directly, so mutating `applyTheme('ember').accent` mutates `themes.ember.accent` for all later callers.
   - **Fix:** Look up themes with `Object.hasOwn(themes, name)` or a `Map`, return a shallow copy of the palette, and align fallback/error behavior between `glass.ts` and `charGlass.ts`.
   - Geno: approved / denied

5. **Medium — The layer model does not function as a blur or reveal model** (`src/guaassianBlur.ts:14-39, 41-44`)
   - Each layer defines a `radius` (`12, 8, 6, 3`), but neither `focus()` nor `sharpenAll()` ever reads `radius`. "Sharpening" never changes blur.
   - Because visibility is simply `opacity * clarity`, all four layers scale together linearly—meaning "the switcheroo" (`0.3`) remains the *least* visible layer (`30%` at clarity `1`) at every clarity level, opposite to a hidden truth emerging as clarity rises.
   - **Fix:** Define how clarity drives both opacity and blur radius per layer (for example, outer narratives fading/blurring while "the switcheroo" sharpens and rises), and return structured numbers instead of formatted strings.
   - Geno: approved / denied

6. **Medium — Missing or malformed layers are unhandled** (`src/guaassianBlur.ts:41-48`)
   - `sharpenAll` takes no `layers` parameter and always reads the module array (`:47`); if emptied, it silently returns `[]`.
   - Passing `null` or `undefined` to `focus()` (or having a `null` entry in the array) throws `TypeError: Cannot read properties of null (reading 'opacity')`. Passing `{}` prints `undefined: NaN% visible — undefined`, and out-of-range layer opacities (`-0.5`, `5`) print `-50%` and `500%`.
   - **Fix:** Validate each layer (present `name`, finite `opacity` in `[0, 1]`, finite `radius >= 0`) and let `sharpenAll` accept an optional `layers` argument.
   - Geno: approved / denied

#### Low

7. **Low — Mid-session clarity changes are pure, but the exported layer array is mutable** (`src/guaassianBlur.ts:14, 41-48`)
   - Across an oscillating sequence (`0 -> 0.5 -> 1 -> 0.2 -> 0 -> 1 -> 0.7 -> 0.3 -> 0.7 -> -0.5 -> 1`), `focus()` and `sharpenAll()` do not mutate the layer objects; results are repeatable and reversible (`0.7` gave `56/42/35/21%` both times, returning to `1` restored `80/60/50/30%`).
   - However, `guaassianBlur` is exported as a mutable array (`:14`), so any caller mutating `guaassianBlur[0].opacity` permanently corrupts subsequent calls for the rest of the session.
   - **Fix:** Deep-freeze the default layer array (`Object.freeze` on the array and each layer) or keep it internal and return copies.
   - Geno: approved / denied

8. **Low — Side-effect logging on import and minor defects** (`src/guaassianBlur.ts:51`, `src/glass.ts:43`, `gacha/typefont.css:4`, `src/npcGlass.ts:52`)
   - `src/guaassianBlur.ts:51` (plus the ends of `src/npcGlass.ts` and `src/charGlass.ts`) calls `console.log(...)` at module load time, so importing any of them prints to stdout.
   - `src/glass.ts:43` `renderStatus` throws `RangeError` for `x = Infinity` or `x = 1e10` (and prints `(NaN, 0)` for `NaN`).
   - `gacha/typefont.css:4` has an unclosed `@import url('...` string.
   - **Fix:** Move demo `console.log` calls to an explicit CLI entrypoint, clamp/validate `x` in `renderStatus`, and close the CSS `@import` quote and parenthesis.
   - Geno: approved / denied

### Closing directive

Fix findings 1–3 before building anything else on top of this blur model.
