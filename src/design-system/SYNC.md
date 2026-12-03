# Design system copy

These files are copied unchanged from the portfolio design system repo
(`~/Developer/Portfolio-framer`, read only). Never edit them here. If one
needs to behave differently, wrap it in a local component in
`src/components/` and note it in the README.

Copied on 2026-11-06 from `master` at commit `0fcd56c`. `Tokens.tsx` recopied
on 2026-11-07 from commit `e873d82` (one eyebrow letter spacing). `IconButton.tsx`
added on 2026-11-12 from commit `051634b` (the testimonial carousel arrows).

| Local file | Source path | Copied | SHA-256 |
|---|---|---|---|
| `src/design-system/Components/Atoms/Badge.tsx` | `Components/Atoms/Badge.tsx` | 2026-11-06 | `7ff007aaffcb537698d26f12019859c523222651f50feeb41eb411ca14a59307` |
| `src/design-system/Components/Atoms/Button.tsx` | `Components/Atoms/Button.tsx` | 2026-11-06 | `bb33af8ba42c9688dd2f053a61b6a8cc0c34c7b026c16de8e9770aa7513aaae1` |
| `src/design-system/Components/Atoms/ErrorText.tsx` | `Components/Atoms/ErrorText.tsx` | 2026-11-06 | `4498c7a71b9e34d47cba116957a871c05376efe37a917a58da545d16db2fd47a` |
| `src/design-system/Components/Atoms/Eyebrow.tsx` | `Components/Atoms/Eyebrow.tsx` | 2026-11-06 | `28c2c86a35271aa4e052d3e8241743385a360ecd0efbc30b7850f50340b41dc6` |
| `src/design-system/Components/Atoms/FormLabel.tsx` | `Components/Atoms/FormLabel.tsx` | 2026-11-06 | `d82e4d6193b438ed77d900ce1d32ae1e17932a684bc49a9700176a2b7e411fed` |
| `src/design-system/Components/Atoms/HelperText.tsx` | `Components/Atoms/HelperText.tsx` | 2026-11-06 | `bef802715c5420969055e65250a68a8d69339045bab082d4bc385a701fb5e6db` |
| `src/design-system/Components/Atoms/IconButton.tsx` | `Components/Atoms/IconButton.tsx` | 2026-11-12 | `8b7f5b45fda96ada164848c692edbd491b89f7b3db63cb1e83e34b1226ba83c8` |
| `src/design-system/Components/Atoms/Link.tsx` | `Components/Atoms/Link.tsx` | 2026-11-06 | `1a39e5506eb646992c1745480483046de7ae00f6979bc16516c11055050c721f` |
| `src/design-system/Components/Atoms/Spinner.tsx` | `Components/Atoms/Spinner.tsx` | 2026-11-06 | `6e838e1f8d10707f4189c3f1c8a9db4992c4f97d25c88b4f00367283ce4083c5` |
| `src/design-system/Components/Atoms/Surface.tsx` | `Components/Atoms/Surface.tsx` | 2026-11-06 | `3f4c684a147930c0b8512ef350ab42fa633e3dba2b513f388de4dc5da61e5d01` |
| `src/design-system/Components/Atoms/SystemIcon.tsx` | `Components/Atoms/SystemIcon.tsx` | 2026-11-06 | `9d120714ff5dba6707cba718d0f17551325a86da3262e57e037c7054fa26c314` |
| `src/design-system/Components/Atoms/Text.tsx` | `Components/Atoms/Text.tsx` | 2026-11-06 | `f52c0883e1a33444e5b1415189de46a4ab9de44ec97da39605a08cd6359d9cff` |
| `src/design-system/Components/Atoms/TextInput.tsx` | `Components/Atoms/TextInput.tsx` | 2026-11-06 | `754125cd366047147a81f1357858452ea465d5937d3bc538afc9dc04d623631a` |
| `src/design-system/Components/Molecules/FormField.tsx` | `Components/Molecules/FormField.tsx` | 2026-11-06 | `08227aaf2c10ee14a87a3f9939bd1d496d31b783d6758d90fa34dac553ee56aa` |
| `src/design-system/DesignSystem/QuoteMark.tsx` | `DesignSystem/QuoteMark.tsx` | 2026-12-03 | `c0e1313e2bc9b9113fae02a2514087f5b45e9fbcfb92d8636967ddf9d77745` |
| `src/design-system/DesignSystem/TokenPrimitives.ts` | `DesignSystem/TokenPrimitives.ts` | 2026-11-06 | `3895ee2b71d5f8f936b11fff958b2f2cf3d74a3531d8a3945e3793b541d0d303` |
| `src/design-system/DesignSystem/Tokens.tsx` | `DesignSystem/Tokens.tsx` | 2026-11-07 | `ee7656681c60b201c11a66f285b219d592b1681854d8da8cdc4adad817777579` |

## How to sync

1. Run `npm run check:sync`. It compares every file above with its recorded
   hash and with the source repo, and prints `edited`, `behind` or `missing`.
2. For each file that is `behind`, read the source change first (its
   `docs/live-changes.md` and the component's `.meta.ts`), then copy the file
   again, unchanged, keeping the same path under `src/design-system/`.
3. If a newly copied file imports another design system file, copy that one
   too, at its matching path, so relative imports resolve.
4. Update the date and the SHA-256 in the table (`shasum -a 256 <file>`), and
   the commit line above.
5. Run `npm run check`, `npm run build:preview` and look at the page.

Never edit the source repo from this project.

Not copied, on purpose: `SharedStyles.tsx` (design system docs pages only),
`RegistryTypes.ts`, `ComponentRegistry.ts`, `TokenRegistry.tsx` (gallery and
docs only), `Icon.tsx` (deprecated), and the token JSON files (the page reads
the generated `TokenPrimitives.ts` through `Tokens.tsx`).
