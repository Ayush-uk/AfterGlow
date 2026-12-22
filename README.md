# Afterglow

**Code late. Stay inspired.**

A calm dark theme with soft lavender light: deep blue-violet surfaces, pastel syntax and quiet chrome.

![Afterglow preview](images/preview.png)

*Preview rendered from the theme with TextMate grammars. It is a mock-up, not a VS Code screenshot.*

## Install

- **From the VSIX:** Extensions view, `…` menu, **Install from VSIX…**
- Then run **Preferences: Color Theme** and choose **Afterglow**.

## Color roles

| Role | Color |
|---|---|
| Keywords | `#C6A0F6` |
| Functions | `#89B4FA` |
| Built-ins | `#89DCEB` |
| Strings | `#A6E3A1` |
| Types and classes | `#F5C2E7` |
| Language constants and enum members | `#FAB387` |
| Numbers | `#F9E2AF` |
| Parameters | `#EBA0AC` |
| Operators | `#94E2D5` |
| HTML tags / attributes | `#F38BA8` / `#B4A0FF` |

Lavender marks where you are: cursor, active tab, active line number. Status and title bars stay dark.

`const` bindings use the normal variable color, including `ALL_CAPS` names, because the JavaScript and TypeScript grammars cannot tell them apart. `console.log` is cyan only with semantic highlighting on.

## Readability

Syntax colors, including comments, are at least 4.5:1 against the editor background. Comments were lifted from `#6C7086` (3.84:1) to `#7F849C` (5.07:1). Selected text has lower contrast (comments: 3.41:1).

## Optional settings

```json
{
  "editor.fontLigatures": true,
  "editor.lineHeight": 1.6,
  "editor.cursorBlinking": "smooth",
  "editor.bracketPairColorization.enabled": true
}
```

## Develop

```bash
npm install
npm test          # build, then check hex values, contrast and syntax colors
npm run preview   # regenerate images
npm run package   # create the .vsix
```

Press `F5` to open an Extension Development Host. Edit colors in `src/palette.js` and `scripts/build.js`; the theme JSON is generated.

## Publish

1. Create a publisher on the Visual Studio Marketplace and set `publisher` in `package.json`.
2. Add your `repository` URL.
3. Run `npx vsce login <publisher>` and `npx vsce publish`.
