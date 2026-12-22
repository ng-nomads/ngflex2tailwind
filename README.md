# @ng-nomads/ngflex2tailwind

[![npm version](https://img.shields.io/npm/v/@ng-nomads/ngflex2tailwind.svg)](https://www.npmjs.com/package/@ng-nomads/ngflex2tailwind)

Command-line tool that changes Angular Flex Layout directives (`fxLayout`, `fxFlex`, and more) in your HTML templates into Tailwind CSS classes.

Site: https://ngflex2tailwind.ngnomads.dev/

## Quick start

Go to the root of your Angular project and run:

```bash
npx @ng-nomads/ngflex2tailwind -p ./src
```

The tool finds every `.html` file in `./src` and its sub-folders. It changes the files in place. Then it prints each file it processed.

The tool has no dry run. Commit your work first. Then use `git diff` to review the result.

## Example

Before:

```html
<div fxLayout="row" fxLayoutAlign="space-between center" fxLayoutGap="16px">
  <span fxFlex="30%">Name</span>
  <span fxFlex>Details</span>
</div>
```

After:

```html
<div class="flex flex-row justify-between items-center gap-[16px]">
  <span class="flex-[1_1_30%] box-border">Name</span>
  <span class="flex-[1_1_auto] box-border">Details</span>
</div>
```

## Common tasks

Migrate the whole project (current folder and all sub-folders):

```bash
npx @ng-nomads/ngflex2tailwind
```

Migrate one folder and its sub-folders:

```bash
npx @ng-nomads/ngflex2tailwind -p ./src/app/orders
```

Migrate one folder only (no sub-folders):

```bash
npx @ng-nomads/ngflex2tailwind -p ./src/app/orders -r false
```

Preview the changes: run the tool, then use `git diff`. To undo, use `git checkout -- .`.

Find the places that need your help: search your templates for `TODO: Ngnomads`. The tool adds this HTML comment when it cannot convert a value with full certainty.

## Options

| Option | Default | Description |
| --- | --- | --- |
| `-p, --path <path>` | `.` (current folder) | Folder that contains the HTML files. |
| `-r, --recursive [value]` | `true` | Set to `false` to skip sub-folders. |
| `-V, --version` | | Print the version number. |
| `-h, --help` | | Print the help text. |

The tool skips `node_modules`. It reads only `.html` files.

## Conversion map

| Angular Flex Layout | Tailwind |
| --- | --- |
| `fxLayout="row"` | `flex flex-row` |
| `fxLayout="column"` | `flex flex-col` |
| `fxLayout="row wrap"` | `flex flex-row flex-wrap` |
| `fxLayoutAlign="center center"` | `justify-center items-center` |
| `fxLayoutGap="16px"` | `gap-[16px]` |
| `fxFlex` | `flex-[1_1_0%] box-border` |
| `fxFlex="auto"` | `flex-[1_1_auto] box-border` |
| `fxFlex="10%"` | `flex-[1_1_10%] box-border` |
| `fxFlex="grow"` | `flex-[1_1_100%] box-border` |
| `fxFlex="none"` | `flex-[0_0_auto] box-border` |
| `fxFlex="1 1 20rem"` | `flex-[1_1_20rem]` |
| `fxFill` | `min-w-[100%] w-[100%] min-h-[100%] h-[100%] m-0` |

## What it does not do

- It does not convert responsive directives such as `fxLayout.md`. It adds a `TODO: Ngnomads` comment so you can find them.
- It does not convert `fxFlexAlign`. It leaves the attribute as it is.
- It does not change inline templates in `.ts` files. It reads only `.html` files.
- Conditional values (ternaries) get a `TODO: Ngnomads` comment. Check them by hand.
- Self-closing tags (`img`, `input`, `br`, `hr`) can change shape. Review them in `git diff`.
- The tool is in beta. Expect some bugs and review every change.

## Requirements

- Node.js 18 or later.
- Tailwind CSS must be set up in your project. The tool does not install it.

## License

ISC

Contributing: see the [GitHub repo](https://github.com/ng-nomads/ngflex2tailwind).
