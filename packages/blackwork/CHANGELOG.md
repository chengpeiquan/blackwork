## [0.18.1](https://github.com/chengpeiquan/blackwork/compare/blackwork@0.18.0...blackwork@0.18.1) (2027-01-01)

### Bug Fixes

- **alert-dialog:** prevent the backdrop from flashing on close and respect reduced motion preferences ([09b90cd](https://github.com/chengpeiquan/blackwork/commit/09b90cd)).
- **checkbox:** apply disabled styles when Base UI marks the control as disabled ([599e7fc](https://github.com/chengpeiquan/blackwork/commit/599e7fc)).

### Documentation

- Find client, server and form components by task in the bundled `llms.txt` and `components.md`. The examples now cover required footer content and the CommonJS lint plugin import.

# [0.18.0](https://github.com/chengpeiquan/blackwork/compare/blackwork@0.17.0...blackwork@0.18.0) (2026-12-13)

### Features

- **lint:** enable `blackwork/prefer-controls` from `blackwork/lint` in Oxlint or ESLint to flag native JSX controls and suggest matching Blackwork components. Use `allow` to keep specific tags or input types ([27850ae](https://github.com/chengpeiquan/blackwork/commit/27850ae)).

### Bug Fixes

- **form:** mark `blackwork/form` as a client entry in both ESM and CommonJS so React Server Components can recognize the boundary ([0453762](https://github.com/chengpeiquan/blackwork/commit/0453762)).

# [0.17.0](https://github.com/chengpeiquan/blackwork/compare/blackwork@0.16.0...blackwork@0.17.0) (2026-12-12)

### Features

- **content-primitives:** add `Attachment` for files, `Popover` for floating content, `Item` for list entries, `Kbd` for keyboard shortcuts, and `Spinner` and `Skeleton` for loading states ([bb344e5](https://github.com/chengpeiquan/blackwork/commit/bb344e5)).

# [0.16.0](https://github.com/chengpeiquan/blackwork/compare/blackwork@0.15.1...blackwork@0.16.0) (2026-12-07)

### Features

- **fluid-glass:** set `leaveDelay` in milliseconds to keep the hover highlight in place after the mouse leaves; re-entering cancels the reset. The default remains `0` ([b4ea548](https://github.com/chengpeiquan/blackwork/commit/b4ea54872fd2deb3a22d904b53a609d674dcced3)).

## [0.15.1](https://github.com/chengpeiquan/blackwork/compare/blackwork@0.15.0...blackwork@0.15.1) (2026-12-01)

### Bug Fixes

- **sheet:** preserve glass backgrounds during opening and closing, prevent the backdrop from flashing after fade-out, and keep the close button above the content layer; respect reduced-motion preferences ([6506c38](https://github.com/chengpeiquan/blackwork/commit/6506c38))

# [0.15.0](https://github.com/chengpeiquan/blackwork/compare/blackwork@0.14.0...blackwork@0.15.0) (2026-11-15)

### Features

- **scroll-area:** support horizontal and bidirectional scrollbars through the `orientation` prop, preserving vertical scrolling by default ([9be023a](https://github.com/chengpeiquan/blackwork/commit/9be023a))

# [0.14.0](https://github.com/chengpeiquan/blackwork/compare/blackwork@0.13.1...blackwork@0.14.0) (2026-09-23)

### Features

- **top-progress:** add a state-controlled page loading indicator with delayed display, automatic advance, completion fade, and subtle theme colors; support reduced motion and forced colors ([7624cf5](https://github.com/chengpeiquan/blackwork/commit/7624cf551eff4b0d861621c52d106b253b9c047c))

# [0.13.1](https://github.com/chengpeiquan/blackwork/compare/blackwork@0.13.0...blackwork@0.13.1) (2026-09-17)

### Bug Fixes

- **dialog:** preserve backdrop sampling during glass animations and improve frosted panel contrast in both themes
- **quick-search:** use subtle translucent hover and focus highlights, support linked result rows, and keep the list within short viewports

# [0.13.0](https://github.com/chengpeiquan/blackwork/compare/blackwork@0.12.2...blackwork@0.13.0) (2026-09-17)

### Bug Fixes

- **button:** space icons and labels by default ([a9a2f73](https://github.com/chengpeiquan/blackwork/commit/a9a2f731dde10cb84fc733da1dc53c1de3d16ecf))
- **dialog:** preserve glass exit transparency ([10cfb97](https://github.com/chengpeiquan/blackwork/commit/10cfb97ccb7ce9b50c4b655079029429fd16f116))

### Features

- **glass:** add fluid hover and adaptive glass materials ([aaea7a2](https://github.com/chengpeiquan/blackwork/commit/aaea7a2db4986e1aaeee3008c2a3f5ac93c32a26))

# [0.12.2](https://github.com/chengpeiquan/blackwork/compare/blackwork@0.12.1...blackwork@0.12.2) (2026-08-23)

### Bug Fixes

- **as-child:** preserve intrinsic trigger elements without leaking Base UI props to the DOM

# [0.12.1](https://github.com/chengpeiquan/blackwork/compare/blackwork@0.12.0...blackwork@0.12.1) (2026-08-23)

### Bug Fixes

- **theme:** keep the initial client theme deterministic during hydration and restore the stored preference before paint
- **theme:** keep the inline theme script inert during client rendering

# [0.12.0](https://github.com/chengpeiquan/blackwork/compare/blackwork@0.11.0...blackwork@0.12.0) (2026-08-22)

### ⚠ BREAKING CHANGES

- **form:** replace the React Hook Form integration with TanStack Form; install `@tanstack/react-form` and migrate to `useAppForm`, `Form`, and the built-in field components ([986b5fe](https://github.com/chengpeiquan/blackwork/commit/986b5fe))
- **icons:** remove the `blackwork/icons` entrypoint; import generic icons from `lucide-react` instead ([a939d57](https://github.com/chengpeiquan/blackwork/commit/a939d57))
- **styles:** require Tailwind CSS v4 and remove the legacy `blackwork/tailwind-config` entrypoint
- **ui:** migrate interactive primitives from Radix UI to Base UI; review custom selectors and wrappers that depend on primitive-specific DOM or state attributes ([5d7ef37](https://github.com/chengpeiquan/blackwork/commit/5d7ef37))

### Bug Fixes

- **social-link:** render external icon links as one accessible interactive element
- **styles:** register the Tailwind CSS v4 dark variant for class-based themes ([6438874](https://github.com/chengpeiquan/blackwork/commit/6438874))
- **styles:** include the animation utilities required by interactive components in `blackwork/tailwind.css`
- **theme:** use the configured theme label for the toggle's hidden accessible text
- **theme:** synchronize the document color scheme when switching themes ([9317927](https://github.com/chengpeiquan/blackwork/commit/9317927))

### Features

- **as-child:** add a shared Slot helper for Base UI composition ([21879b0](https://github.com/chengpeiquan/blackwork/commit/21879b0))
- **rsc:** expose `ThemeScript` from the server-renderable entrypoint
- **rsc:** export Field and Input from the server-renderable entrypoint ([aed20cf](https://github.com/chengpeiquan/blackwork/commit/aed20cf))
- **ui:** add Button Group, Checkbox, Combobox, Field, Input Group, and Textarea components ([4df13c1](https://github.com/chengpeiquan/blackwork/commit/4df13c1))

# 0.11.0 (2026-05-01)

### Bug Fixes

- **quick-search:** remove dialog slide animation ([59753b1](https://github.com/chengpeiquan/blackwork/commit/59753b1a717bf50cad57ea9f1b2ea682d807c434))

### Features

- **docs-navigation:** add mobile docs controls ([6de9a96](https://github.com/chengpeiquan/blackwork/commit/6de9a969dfff918bec94e6f184cc6de414564d64))
- **layouts:** forward native header and footer props ([89b28ad](https://github.com/chengpeiquan/blackwork/commit/89b28ad16a27366cac733236710d68decb64ce77))
- **rsc:** add server-renderable entrypoint and align package output ([50b40a8](https://github.com/chengpeiquan/blackwork/commit/50b40a8130b13f737b197432ad5fd41c4bf9e41b))
- **tailwind-config:** add package-aware content resolver ([2175aad](https://github.com/chengpeiquan/blackwork/commit/2175aadbabb903c59e4e18cce44fdd7769345336))
- **tailwind-entry:** expose blackwork v4 styles ([6af7f36](https://github.com/chengpeiquan/blackwork/commit/6af7f36a1471d211a0ce7fc0923a2f221d6eeeb5))

# [0.10.0](https://github.com/chengpeiquan/blackwork/compare/v0.9.0...v0.10.0) (2026-04-26)

### Features

- **layouts:** forward native header and footer props ([adab6c2](https://github.com/chengpeiquan/blackwork/commit/adab6c2893440dfba0f4c44cdcf753f642bed6de))
- **rsc:** add server-renderable entrypoint and align package output ([0d9bc69](https://github.com/chengpeiquan/blackwork/commit/0d9bc69b95b6aa820be8736e0eb55bd68f8e7ebb))
- **tailwind-config:** add package-aware content resolver ([2e57c59](https://github.com/chengpeiquan/blackwork/commit/2e57c596365f2c4cf345c486dc4c94e77c470b6e))

# [0.9.0](https://github.com/chengpeiquan/blackwork/compare/v0.8.0...v0.9.0) (2026-01-07)

### Features

- **accordion:** add accordion component and integrate into UI exports ([7cd01dd](https://github.com/chengpeiquan/blackwork/commit/7cd01dd4080102021d3ca938ef4e995ca1de3151))
- **alert:** add alert component with title and description subcomponents and integrate into UI exports ([4b970e8](https://github.com/chengpeiquan/blackwork/commit/4b970e8b3311d852575b0a8529368f78e37c4768))
- **empty:** add empty state component and integrate into UI exports ([a9772f8](https://github.com/chengpeiquan/blackwork/commit/a9772f8b94a6adba41be39a49799cf02e1e0e821))
- **menubar:** add menubar component and integrate into UI exports ([6dd2001](https://github.com/chengpeiquan/blackwork/commit/6dd20016c0595375bc7837b2bedeeb8d8d5c4ae4))
- **navigation-menu:** add navigation menu component and integrate into UI exports ([fa9747d](https://github.com/chengpeiquan/blackwork/commit/fa9747dd06597d571417a08e991ce0f7e312a833))

# [0.8.0](https://github.com/chengpeiquan/blackwork/compare/v0.7.1...v0.8.0) (2025-11-16)

### Features

- **icons:** add chevron icons ([e5dd615](https://github.com/chengpeiquan/blackwork/commit/e5dd6150772a9584f3520b964273fee35e283171))
- **resizable:** add resizable panel components and grip icon ([74e7aeb](https://github.com/chengpeiquan/blackwork/commit/74e7aeb86fb4169d028f949938c97d39a3525e2c))
- **select:** implement select component with custom styles and functionality ([0163f6b](https://github.com/chengpeiquan/blackwork/commit/0163f6bf6dbd87badd6d44e71b5a42f01ebc01a2))
- **switch:** add switch component and integrate into UI exports ([b6122fa](https://github.com/chengpeiquan/blackwork/commit/b6122fa261c26252d74f28e66e545cbdf158f90a))

## [0.7.1](https://github.com/chengpeiquan/blackwork/compare/v0.7.0...v0.7.1) (2024-12-23)

### Bug Fixes

- **sheet:** using wrong close icon ([3063a91](https://github.com/chengpeiquan/blackwork/commit/3063a9193f112053be9d59778b0cdccca7676960))
- **ui:** deprecate drawer and use sheet instead ([6f0a0bb](https://github.com/chengpeiquan/blackwork/commit/6f0a0bb2f72f636338fe1f1ed113be6fd04808f1))

### Features

- **sheet:** add a prop to hide the close button ([e3761fc](https://github.com/chengpeiquan/blackwork/commit/e3761fccbae5f038cd01de06ae112e3489677fc1))

# [0.7.0](https://github.com/chengpeiquan/blackwork/compare/v0.6.0...v0.7.0) (2024-12-22)

### Features

- **icons:** add icons ([63cc032](https://github.com/chengpeiquan/blackwork/commit/63cc03232b8c1ad85ace479d3e120e44a28bbd62))
- **progress:** add progress ([fc1f5cc](https://github.com/chengpeiquan/blackwork/commit/fc1f5ccf539bccb995dd71c56bf1df842e66eea0))
- **scroll-to-top:** add style prop ([269f94f](https://github.com/chengpeiquan/blackwork/commit/269f94fc7c09e2d1747efbd80634b28eb55bc13c))
- **slider:** add slider ([ba7a12a](https://github.com/chengpeiquan/blackwork/commit/ba7a12a24b6f76a5700fee0d41b4a9b1c274bc31))

# [0.6.0](https://github.com/chengpeiquan/blackwork/compare/v0.5.0...v0.6.0) (2024-12-15)

### Features

- **hover-card:** add hover card ([ecabd5c](https://github.com/chengpeiquan/blackwork/commit/ecabd5ccbb5eb78dccf18adc2b3d807bc9612726))
- **icons:** add and adjust icons ([790d56f](https://github.com/chengpeiquan/blackwork/commit/790d56f1fb95f04391e3f73af5a3c855f47ced19))

# [0.5.0](https://github.com/chengpeiquan/blackwork/compare/v0.4.0...v0.5.0) (2024-12-14)

### Features

- **alert-dialog:** add alert dialog ([96a0ce9](https://github.com/chengpeiquan/blackwork/commit/96a0ce96da3508d17d28d9f709532fae3e0f6d79))
- **icons:** add icons ([214f624](https://github.com/chengpeiquan/blackwork/commit/214f6241d72554227cd10a1e636d0d3fe736aeaf))
- **sheet:** add sheet ([aea2e0f](https://github.com/chengpeiquan/blackwork/commit/aea2e0f1a5783d6ee83d02f01392311a3d0044b2))
- **tooltip:** add tooltip ([2da3bd0](https://github.com/chengpeiquan/blackwork/commit/2da3bd0269e31815eefe5be2f5d9454690526f65))

# [0.4.0](https://github.com/chengpeiquan/blackwork/compare/v0.3.0...v0.4.0) (2024-11-24)

### Bug Fixes

- **use-keyword:** export setKeyword method ([2874da6](https://github.com/chengpeiquan/blackwork/commit/2874da6b8ecd3ad646222fd216a28c56e5bdbbd5))

### Features

- **icons:** add icons ([1601a23](https://github.com/chengpeiquan/blackwork/commit/1601a235b604eac80d15ac5ac9a4f44da4e5112c))
- **radio-group:** add radio group ([78d6e7e](https://github.com/chengpeiquan/blackwork/commit/78d6e7e6bd9ac790a9e546d30d555d290d8fd636))
- **toggle-group:** add toggle and toggle group ([d4f62a4](https://github.com/chengpeiquan/blackwork/commit/d4f62a454a57946b358a824d12214291c8aee90c))

# [0.3.0](https://github.com/chengpeiquan/blackwork/compare/v0.2.1...v0.3.0) (2024-10-27)

### Features

- **quick-search:** add quick search ([83b2d8e](https://github.com/chengpeiquan/blackwork/commit/83b2d8ee627e8a34a7df2984f229d91cc86519b4))

## [0.2.1](https://github.com/chengpeiquan/blackwork/compare/0.2.0...0.2.1) (2024-10-20)

### Bug Fixes

- **form:** make form to be an independent submodule and fix dependency installation issues ([21aa39a](https://github.com/chengpeiquan/blackwork/commit/21aa39a6a3ca3bfa98ab1a598c832653c6775b9b))

# [0.2.0](https://github.com/chengpeiquan/blackwork/compare/0.1.0...0.2.0) (2024-10-19)

### Features

- **badge:** add badge ([856fd41](https://github.com/chengpeiquan/blackwork/commit/856fd41be8aa1c24a9c0987f8b8581a72c27647c))
- **breadcrumb:** add breadcrumb ([1951020](https://github.com/chengpeiquan/blackwork/commit/1951020d179ff412cd5fb39ec84f41b9949b6c62))
- **button:** add loading icon ([02493c9](https://github.com/chengpeiquan/blackwork/commit/02493c9fb73a40c4e87265d6d44fc0d41223027a))
- **card:** add card ([3322177](https://github.com/chengpeiquan/blackwork/commit/3322177858b61e1d4d847b684202dc2cb6d37f07))
- **form:** add form ([27b7df7](https://github.com/chengpeiquan/blackwork/commit/27b7df79f63c39073907eaf4dba5c61a6b148d5c))
- **hooks:** add useKeyword ([86b9d48](https://github.com/chengpeiquan/blackwork/commit/86b9d485017b44f2dce2fb56c4091b3638393d11))
- **icons:** add search, empty, fail ([d8c3bea](https://github.com/chengpeiquan/blackwork/commit/d8c3bea40fe577f7a4d2592f6f3308532590dbc3))
- **icons:** export icons as a sub-module ([9a03438](https://github.com/chengpeiquan/blackwork/commit/9a0343885a7feaf44a2b725f1f5b9342c72b43d7))
- **input:** add enter press event ([8ee54ca](https://github.com/chengpeiquan/blackwork/commit/8ee54cabd1471e9f55479df4c5f96eea9e31926e))
- **input:** add input ([07b843f](https://github.com/chengpeiquan/blackwork/commit/07b843f27e09e56fec1d7ca2b0b3e7b612160f40))
- **pagination:** add disabled status for ellipsis ([696d350](https://github.com/chengpeiquan/blackwork/commit/696d350fb76bc8faa6b1de224a49fd1b91a79e77))
- **search-input:** add search input ([db94811](https://github.com/chengpeiquan/blackwork/commit/db94811015cbaf884c3ffcd54b74caeae423838d))
- **table:** add table ([f56786f](https://github.com/chengpeiquan/blackwork/commit/f56786f0c923eb4d44e6e3119d35cb3862b17e3f))
- **toast:** add toast ([294d376](https://github.com/chengpeiquan/blackwork/commit/294d37654cfec941947e0225521b9b0a0cf36453))

# 0.1.0 (2024-09-29)

### Bug Fixes

- **layout-header:** fix light mode style ([4308f6e](https://github.com/chengpeiquan/blackwork/commit/4308f6e973529aff78406590b4c6c92eb6ec8915))
- **layout-header:** outer and content width too small ([da3675d](https://github.com/chengpeiquan/blackwork/commit/da3675dadcfe7cbe220a82844e6b6304d2244850))
- **layouts:** fix TwoColumnSidebar width when 2xl ([de27eec](https://github.com/chengpeiquan/blackwork/commit/de27eec4fc35d242ba2a1f27616100e74f038b63))
- **two-columns:** eliminate overflow side effects to support sticky layout ([af6d917](https://github.com/chengpeiquan/blackwork/commit/af6d917f5f652106a424496e2795c8b5fd934ab6))

### Features

- **aspect-ratio:** add aspect ratio ([2ebeb95](https://github.com/chengpeiquan/blackwork/commit/2ebeb95060ca9e011794412fd39660628f0b3778))
- **avatar:** add avatar ([8d091c0](https://github.com/chengpeiquan/blackwork/commit/8d091c03fb6fcf4368a734970c66d489386489f7))
- **button:** add button ([c5ea771](https://github.com/chengpeiquan/blackwork/commit/c5ea771428040a6ea4075e3161e77ebf9b46da01))
- **collapsible:** add collapsible panel ([c2dddf5](https://github.com/chengpeiquan/blackwork/commit/c2dddf5022c4c551097d156042e57b7152cfd4ec))
- **dialog:** add dialog ([223a50f](https://github.com/chengpeiquan/blackwork/commit/223a50fed9a90111f80cb87345c6358c053e36a9))
- **drawer:** add drawer ([503cca8](https://github.com/chengpeiquan/blackwork/commit/503cca8ff16d5428c5239cb774f42a0dd89a1993))
- **dropdown-menu:** add dropdown menu ([8f2e930](https://github.com/chengpeiquan/blackwork/commit/8f2e9306304f55b4c5682f6ec9a1105b70723f72))
- **external-link:** add a11y support ([5c3f1fa](https://github.com/chengpeiquan/blackwork/commit/5c3f1fa839f4bfcb47d1766662bc2c2ca6149d56))
- **external-link:** add external link ([9b6474b](https://github.com/chengpeiquan/blackwork/commit/9b6474b44b9ec23460f6f1da4aa4a35b489883fc))
- **hooks:** add useIsomorphicLayoutEffect ([7663fc9](https://github.com/chengpeiquan/blackwork/commit/7663fc97c0b76c2d4b8199bc69e97b974c04611c))
- **hooks:** add useMediaQuery ([a364fac](https://github.com/chengpeiquan/blackwork/commit/a364fac4e8c3fae8dfa8d5816d173b7b4f156c71))
- **icons:** add github, x, twitter, instagram, zhihu, rss icons ([caf28c9](https://github.com/chengpeiquan/blackwork/commit/caf28c9f1767e165b1aed3388f0469102834eef9))
- **language-toggle:** add language toggle ([66a97f5](https://github.com/chengpeiquan/blackwork/commit/66a97f50108935a3bd15387d68e7e9c79c8dfd8a))
- **layout-footer:** add layout footer ([1069db9](https://github.com/chengpeiquan/blackwork/commit/1069db9ee40437bcf95838ff1ec8423e4dc47159))
- **layout-header:** add language toggle slot ([85d616b](https://github.com/chengpeiquan/blackwork/commit/85d616bb19f215ead25b091cdc796e5a37d9ffde))
- **layout-header:** add layout header ([bbdfed5](https://github.com/chengpeiquan/blackwork/commit/bbdfed557c9abedfc071d58428f8c4eca592a874))
- **layout-header:** change theme toggle slot tobe react node ([b568151](https://github.com/chengpeiquan/blackwork/commit/b568151efe33f796429f14d98b8b6ca576a589c8))
- **layout-main:** add fullscreen mode ([f3d3f83](https://github.com/chengpeiquan/blackwork/commit/f3d3f83ed7b9c8464b48a1bc99a82df1c220fddd))
- **layout-main:** add layout main ([29bd2be](https://github.com/chengpeiquan/blackwork/commit/29bd2be6da3189d6531547e5dbe2713f406881d2))
- **layout-main:** support asChild prop ([59b6937](https://github.com/chengpeiquan/blackwork/commit/59b69374b2b7fea5e76b5c4ec7083204056b218e))
- **layouts:** add two column layout widgets ([1a689d9](https://github.com/chengpeiquan/blackwork/commit/1a689d90cdf6122816896f7b84b0e7ef513cd2cb))
- **layouts:** unify container width and padding breakpoints ([d802ac8](https://github.com/chengpeiquan/blackwork/commit/d802ac890f2d1b0879fa63af21a68eafd356d802))
- **pagination:** add pagination ([2438fd0](https://github.com/chengpeiquan/blackwork/commit/2438fd06feb98375c9433cb187af6e1f468b322f))
- **pagination:** icon only and add disabled status ([2f58693](https://github.com/chengpeiquan/blackwork/commit/2f58693d2bdf71ddc0a26af06d4f40c42409be53))
- **pagination:** suport custom component as renderer ([615faa7](https://github.com/chengpeiquan/blackwork/commit/615faa74c480d93e1334cf2ab95f61ed2d3ee59e))
- **root-layout:** add base HTML layout component with dark theme support ([61361c8](https://github.com/chengpeiquan/blackwork/commit/61361c8ee4a780bfa5782dbb61a242590f4c7cc5))
- **root-layout:** built-in favicon ([350ff9f](https://github.com/chengpeiquan/blackwork/commit/350ff9f560ff93ec08db7dda583364cc3d5d7260))
- **scroll-area:** add scroll area ([db900cd](https://github.com/chengpeiquan/blackwork/commit/db900cd0ac3dde0996459c38e25e6b1bb895a9e4))
- **scroll-to-top:** add button to scroll to top ([c197675](https://github.com/chengpeiquan/blackwork/commit/c197675846b1995063d486c42c556e95a64e6b94))
- **separator:** add separator ([a6d20a1](https://github.com/chengpeiquan/blackwork/commit/a6d20a157b1524e780d21139a9b28afb81c49e0b))
- **social-link:** add a11y support ([0c5f931](https://github.com/chengpeiquan/blackwork/commit/0c5f93117001cdcbffaa27b32b8669df3c3b4827))
- **social-link:** add social link icon button ([4a4142e](https://github.com/chengpeiquan/blackwork/commit/4a4142e0bec0a029b688a59779310c3d24c675db))
- **social-links:** add custom class name ([b424a81](https://github.com/chengpeiquan/blackwork/commit/b424a81cd7a5eff0aba8e8e700451528886bdf9f))
- **social-links:** add social link group ([fb54fa8](https://github.com/chengpeiquan/blackwork/commit/fb54fa8e9b0e40e157e3e9e291b1166308a53232))
- **tabs:** add tabs ([e6e6c39](https://github.com/chengpeiquan/blackwork/commit/e6e6c39fce2b63595d80f3dda6b23dace791e60b))
- **tailwind-config:** add 2xs breakpoint ([dd52a78](https://github.com/chengpeiquan/blackwork/commit/dd52a78402b4159d55d914ec2c1aa1ace3b301b5))
- **tailwind:** add xs break point ([19501d3](https://github.com/chengpeiquan/blackwork/commit/19501d32255adc1b8984d3ea729fa732034c1cce))
- **tailwind:** export a basic theme ([a2be515](https://github.com/chengpeiquan/blackwork/commit/a2be5158f48bd6dbb1c75862b7e92837177110b8))
- **theme-provider:** add isDark variable export ([727d7ee](https://github.com/chengpeiquan/blackwork/commit/727d7eeaa2fe1b1be3ee2d16c4b70fdc711dcc7f))
- **theme-toggle:** add custom options support (e.g. i18n render) ([c968fb0](https://github.com/chengpeiquan/blackwork/commit/c968fb0216c014c5fce44bf96a5c288797ccbd13))
- **theme-toggle:** add mode prop to switch theme directly ([ca3a03d](https://github.com/chengpeiquan/blackwork/commit/ca3a03dbbc1034e9f2dda8fca4a4733fec433130))
- **theme-toggle:** add option icon ([2bdb684](https://github.com/chengpeiquan/blackwork/commit/2bdb6848db9b148a1bf2b858b36022892eb5db40))
- **theme-toggle:** use ghost variant ([d88ffed](https://github.com/chengpeiquan/blackwork/commit/d88ffed8cdac98f04b358a0aaab52a8c68f65c71))
- **theme:** add theme provider, useTheme, theme toggle, theme script ([feed19a](https://github.com/chengpeiquan/blackwork/commit/feed19ac451da0f5970981ab24657376fbc12ab8))
- **theme:** use dark mode instead of system theme option ([0b80d18](https://github.com/chengpeiquan/blackwork/commit/0b80d18490d5a190122e6a965e890d2984b7d7b9))
- **typography:** add Heading and Paragraph ([7c90463](https://github.com/chengpeiquan/blackwork/commit/7c90463035039c37b34a9ee0be0b3319ded6cfe3))
- **utils:** add generate pages helper for pagination ([87a8313](https://github.com/chengpeiquan/blackwork/commit/87a8313eb49998304a5a39e557cfc4dcb7e8b104))
