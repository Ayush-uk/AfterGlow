const fs = require('fs');
const path = require('path');
const c = require('../src/palette');
const a = (hex, alpha) => hex + alpha;   // #RRGGBB + AA

const colors = {
  // base
  focusBorder: a(c.violet, '99'), foreground: c.fg, disabledForeground: c.faint,
  descriptionForeground: c.muted, errorForeground: c.rose, 'icon.foreground': c.muted,
  'selection.background': a(c.violet, '55'), 'widget.shadow': '#00000066',
  'sash.hoverBorder': c.violet, 'textLink.foreground': c.lavender, 'textLink.activeForeground': c.pink,
  'textPreformat.foreground': c.cyan, 'textBlockQuote.background': c.bg2, 'textBlockQuote.border': c.violet,
  'textCodeBlock.background': c.bg2,

  // controls
  'button.background': c.lavender, 'button.foreground': c.bg, 'button.hoverBackground': c.purple,
  'button.secondaryBackground': c.selection, 'button.secondaryForeground': c.fg,
  'button.secondaryHoverBackground': '#3C3C58',
  'checkbox.background': c.raised, 'checkbox.border': c.border,
  'dropdown.background': c.raised, 'dropdown.border': c.border, 'dropdown.foreground': c.fg,
  'input.background': c.bg2, 'input.border': c.border, 'input.foreground': c.fg,
  'input.placeholderForeground': c.comment,
  'inputOption.activeBackground': a(c.violet, '44'), 'inputOption.activeBorder': c.violet,
  'inputValidation.errorBackground': c.raised, 'inputValidation.errorBorder': c.rose,
  'inputValidation.warningBackground': c.raised, 'inputValidation.warningBorder': c.butter,
  'inputValidation.infoBackground': c.raised, 'inputValidation.infoBorder': c.blue,
  'badge.background': c.lavender, 'badge.foreground': c.bg,
  'progressBar.background': c.violet,
  'scrollbar.shadow': '#00000055', 'scrollbarSlider.background': a(c.muted, '22'),
  'scrollbarSlider.hoverBackground': a(c.muted, '44'), 'scrollbarSlider.activeBackground': a(c.lavender, '66'),

  // lists and trees
  'list.activeSelectionBackground': c.selection, 'list.activeSelectionForeground': c.fg,
  'list.inactiveSelectionBackground': c.raised, 'list.hoverBackground': a(c.selection, '80'),
  'list.focusOutline': a(c.violet, '99'), 'list.highlightForeground': c.lavender,
  'list.errorForeground': c.rose, 'list.warningForeground': c.butter,
  'tree.indentGuidesStroke': c.selection,

  // workbench
  'activityBar.background': c.sidebar, 'activityBar.foreground': c.lavender,
  'activityBar.inactiveForeground': c.faint, 'activityBar.border': c.border,
  'activityBar.activeBorder': c.lavender,
  'activityBarBadge.background': c.pink, 'activityBarBadge.foreground': c.bg,
  'sideBar.background': c.sidebar, 'sideBar.foreground': c.muted, 'sideBar.border': c.border,
  'sideBarTitle.foreground': c.fg, 'sideBarSectionHeader.background': c.sidebar,
  'sideBarSectionHeader.foreground': c.fg, 'sideBarSectionHeader.border': c.border,
  'titleBar.activeBackground': c.sidebar, 'titleBar.activeForeground': c.fg,
  'titleBar.inactiveBackground': c.sidebar, 'titleBar.inactiveForeground': c.comment,
  'titleBar.border': c.border, 'commandCenter.background': c.bg2, 'commandCenter.border': c.border,
  'commandCenter.foreground': c.muted,
  'menu.background': c.raised, 'menu.foreground': c.fg, 'menu.selectionBackground': c.selection,
  'menu.separatorBackground': c.selection, 'menu.border': c.border,
  'statusBar.background': c.sidebar, 'statusBar.foreground': c.muted, 'statusBar.border': c.border,
  'statusBar.noFolderBackground': c.sidebar,
  'statusBar.debuggingBackground': c.peach, 'statusBar.debuggingForeground': c.bg,
  'statusBarItem.hoverBackground': c.selection,
  'statusBarItem.remoteBackground': c.lavender, 'statusBarItem.remoteForeground': c.bg,
  'statusBarItem.errorBackground': c.rose, 'statusBarItem.errorForeground': c.bg,
  'statusBarItem.warningBackground': c.butter, 'statusBarItem.warningForeground': c.bg,

  // tabs and groups
  'editorGroupHeader.tabsBackground': c.bg2, 'editorGroupHeader.tabsBorder': c.border,
  'editorGroup.border': c.border, 'editorGroup.dropBackground': a(c.violet, '22'),
  'tab.activeBackground': c.bg, 'tab.activeForeground': c.fg, 'tab.activeBorderTop': c.lavender,
  'tab.inactiveBackground': c.bg2, 'tab.inactiveForeground': c.comment, 'tab.border': c.border,
  'tab.hoverBackground': c.raised, 'tab.activeModifiedBorder': c.peach,
  'breadcrumb.foreground': c.comment, 'breadcrumb.focusForeground': c.fg,
  'breadcrumb.activeSelectionForeground': c.lavender, 'breadcrumbPicker.background': c.raised,

  // editor
  'editor.background': c.bg, 'editor.foreground': c.fg,
  'editorLineNumber.foreground': c.faint, 'editorLineNumber.activeForeground': c.lavender,
  'editorCursor.foreground': c.lavender,
  'editor.selectionBackground': c.selection, 'editor.inactiveSelectionBackground': a(c.selection, '80'),
  'editor.selectionHighlightBackground': a(c.violet, '26'),
  'editor.wordHighlightBackground': a(c.blue, '26'), 'editor.wordHighlightStrongBackground': a(c.pink, '26'),
  'editor.findMatchBackground': a(c.peach, '55'), 'editor.findMatchBorder': c.peach,
  'editor.findMatchHighlightBackground': a(c.peach, '2B'),
  'editor.lineHighlightBackground': a(c.raised, '66'), 'editor.rangeHighlightBackground': a(c.violet, '1A'),
  'editor.hoverHighlightBackground': a(c.violet, '26'),
  'editorWhitespace.foreground': c.selection,
  'editorIndentGuide.background1': c.border, 'editorIndentGuide.activeBackground1': '#55557A',
  'editorRuler.foreground': c.border, 'editorCodeLens.foreground': c.comment,
  'editorBracketMatch.background': a(c.violet, '33'), 'editorBracketMatch.border': c.violet,
  'editorBracketHighlight.foreground1': c.lavender, 'editorBracketHighlight.foreground2': c.cyan,
  'editorBracketHighlight.foreground3': c.pink, 'editorBracketHighlight.foreground4': c.blue,
  'editorBracketHighlight.foreground5': c.mint, 'editorBracketHighlight.foreground6': c.peach,
  'editorBracketHighlight.unexpectedBracket.foreground': c.rose,
  'editorInlayHint.foreground': c.comment, 'editorInlayHint.background': c.bg2,
  'editorGhostText.foreground': c.comment,
  'editorStickyScroll.background': c.bg, 'editorStickyScrollHover.background': c.raised,
  'editorWidget.background': c.raised, 'editorWidget.border': c.border,
  'editorHoverWidget.background': c.raised, 'editorHoverWidget.border': c.selection,
  'editorSuggestWidget.background': c.raised, 'editorSuggestWidget.border': c.selection,
  'editorSuggestWidget.selectedBackground': c.selection, 'editorSuggestWidget.highlightForeground': c.lavender,
  'editorError.foreground': c.rose, 'editorWarning.foreground': c.butter,
  'editorInfo.foreground': c.blue, 'editorHint.foreground': c.teal,
  'editorGutter.addedBackground': c.mint, 'editorGutter.modifiedBackground': c.blue,
  'editorGutter.deletedBackground': c.rose,
  'editorOverviewRuler.border': '#00000000', 'editorOverviewRuler.errorForeground': c.rose,
  'editorOverviewRuler.warningForeground': c.butter, 'editorOverviewRuler.findMatchForeground': a(c.peach, '99'),
  'minimap.findMatchHighlight': c.peach, 'minimap.selectionHighlight': c.violet,

  // diff, merge, peek
  'diffEditor.insertedTextBackground': a(c.mint, '22'), 'diffEditor.removedTextBackground': a(c.rose, '22'),
  'diffEditor.insertedLineBackground': a(c.mint, '12'), 'diffEditor.removedLineBackground': a(c.rose, '12'),
  'merge.currentHeaderBackground': a(c.teal, '55'), 'merge.currentContentBackground': a(c.teal, '1F'),
  'merge.incomingHeaderBackground': a(c.violet, '66'), 'merge.incomingContentBackground': a(c.violet, '22'),
  'peekView.border': c.violet, 'peekViewEditor.background': c.bg2, 'peekViewResult.background': c.sidebar,
  'peekViewTitle.background': c.raised, 'peekViewResult.selectionBackground': c.selection,
  'peekViewEditor.matchHighlightBackground': a(c.peach, '40'),

  // palette and notifications
  'quickInput.background': c.raised, 'quickInput.foreground': c.fg,
  'quickInputList.focusBackground': c.selection, 'pickerGroup.foreground': c.lavender,
  'pickerGroup.border': c.selection, 'keybindingLabel.background': c.bg2,
  'keybindingLabel.foreground': c.fg, 'keybindingLabel.border': c.selection,
  'notifications.background': c.raised, 'notifications.border': c.border,
  'notificationCenterHeader.background': c.panel, 'notificationLink.foreground': c.lavender,
  'settings.headerForeground': c.fg, 'settings.modifiedItemIndicator': c.violet,
  'welcomePage.tileBackground': c.bg2,

  // panel and terminal
  'panel.background': c.panel, 'panel.border': c.border, 'panelTitle.activeForeground': c.fg,
  'panelTitle.activeBorder': c.lavender, 'panelTitle.inactiveForeground': c.comment,
  'terminal.background': c.panel, 'terminal.foreground': c.fg,
  'terminalCursor.foreground': c.lavender, 'terminal.selectionBackground': a(c.violet, '55'),
  'terminal.ansiBlack': c.selection, 'terminal.ansiBrightBlack': c.comment,
  'terminal.ansiRed': c.rose, 'terminal.ansiBrightRed': '#FFA6BD',
  'terminal.ansiGreen': c.mint, 'terminal.ansiBrightGreen': '#BDF0B8',
  'terminal.ansiYellow': c.butter, 'terminal.ansiBrightYellow': '#FFEFC9',
  'terminal.ansiBlue': c.blue, 'terminal.ansiBrightBlue': '#A9CAFF',
  'terminal.ansiMagenta': c.purple, 'terminal.ansiBrightMagenta': c.pink,
  'terminal.ansiCyan': c.cyan, 'terminal.ansiBrightCyan': '#ADEBF5',
  'terminal.ansiWhite': '#BAC2DE', 'terminal.ansiBrightWhite': '#E6E9FA',

  // git, debug, testing
  'gitDecoration.addedResourceForeground': c.mint, 'gitDecoration.untrackedResourceForeground': c.mint,
  'gitDecoration.modifiedResourceForeground': c.blue, 'gitDecoration.deletedResourceForeground': c.rose,
  'gitDecoration.conflictingResourceForeground': c.peach, 'gitDecoration.ignoredResourceForeground': c.faint,
  'debugToolBar.background': c.raised, 'editor.stackFrameHighlightBackground': a(c.butter, '22'),
  'testing.iconPassed': c.mint, 'testing.iconFailed': c.rose
};

const t = (name, scope, foreground, fontStyle) =>
  ({ name, scope, settings: { ...(foreground && { foreground }), ...(fontStyle !== undefined && { fontStyle }) } });

// Later, more specific rules win.
const tokenColors = [
  t('Comments', ['comment', 'punctuation.definition.comment'], c.comment, 'italic'),
  t('Punctuation', ['punctuation', 'meta.brace'], c.muted),
  t('Variables', ['variable', 'meta.definition.variable', 'punctuation.definition.variable'], c.fg),
  t('Properties', ['variable.other.property', 'variable.other.object.property', 'support.variable.property', 'meta.object-literal.key'], '#B7C3EE'),
  t('Keywords', ['keyword', 'storage', 'storage.type', 'storage.modifier', 'keyword.operator.new', 'keyword.operator.expression', 'keyword.operator.logical.python'], c.purple),
  t('Operators', ['keyword.operator', 'storage.type.function.arrow'], c.teal),
  t('Word operators', ['keyword.operator.new', 'keyword.operator.expression', 'keyword.operator.logical.python'], c.purple),
  t('Strings', ['string', 'punctuation.definition.string'], c.mint),
  t('Escapes and regex', ['constant.character.escape', 'string.regexp'], c.cyan),
  t('Interpolation', ['punctuation.definition.template-expression', 'punctuation.section.embedded'], c.pink),
  t('Interpolated code', ['meta.embedded', 'meta.template.expression'], c.fg),
  t('Numbers', ['constant.numeric', 'keyword.other.unit'], c.butter),
  t('Constants', ['constant', 'constant.language', 'variable.other.enummember', 'support.constant'], c.peach),
  t('Functions', ['entity.name.function', 'meta.function-call.generic', 'support.function', 'variable.function'], c.blue),
  t('Built-ins', ['support.function.builtin', 'support.function.console', 'support.class.console', 'support.class.builtin'], c.cyan),
  t('Types', ['entity.name.type', 'entity.name.class', 'entity.other.inherited-class', 'support.class', 'support.type'], c.blush),
  t('Primitive types', ['support.type.primitive', 'support.type.builtin'], c.blush, 'italic'),
  t('Parameters', ['variable.parameter'], c.coral, 'italic'),
  t('this and self', ['variable.language'], c.coral, 'italic'),
  t('Decorators', ['meta.decorator', 'entity.name.function.decorator', 'punctuation.decorator', 'punctuation.definition.decorator'], c.pink),
  t('Tags', ['entity.name.tag', 'punctuation.definition.tag'], c.rose),
  t('Components', ['support.class.component'], c.blush),
  t('Attributes', ['entity.other.attribute-name'], c.lavender),
  t('CSS selectors', ['entity.other.attribute-name.class.css', 'entity.other.attribute-name.id.css', 'entity.other.attribute-name.pseudo-class.css'], c.blush),
  t('CSS properties', ['support.type.property-name.css'], c.blue),
  t('CSS values', ['support.constant.property-value.css'], c.peach),
  t('JSON keys', ['support.type.property-name.json', 'support.type.property-name.json punctuation'], c.blue),
  t('YAML keys', ['entity.name.tag.yaml'], c.blue),
  t('Markdown headings', ['markup.heading', 'markup.heading entity.name', 'punctuation.definition.heading'], c.lavender, 'bold'),
  t('Markdown bold', ['markup.bold'], c.peach, 'bold'),
  t('Markdown italic', ['markup.italic'], c.pink, 'italic'),
  t('Markdown code', ['markup.inline.raw', 'markup.fenced_code'], c.mint),
  t('Markdown links', ['markup.underline.link'], c.cyan),
  t('Diff added', ['markup.inserted'], c.mint),
  t('Diff removed', ['markup.deleted'], c.rose),
  t('Invalid', ['invalid'], c.rose)
];

const semanticTokenColors = {
  parameter: { foreground: c.coral, italic: true },
  property: '#B7C3EE',
  'variable.readonly': c.fg,               // ordinary `const` stays calm
  'variable.defaultLibrary': c.cyan,
  'function.defaultLibrary': c.cyan,
  'method.defaultLibrary': c.cyan,
  class: c.blush, interface: c.blush, type: c.blush, enum: c.blush, typeParameter: c.blush,
  enumMember: c.peach,
  function: c.blue, method: c.blue,
  decorator: c.pink
};

const theme = { name: 'Afterglow', type: 'dark', semanticHighlighting: true, colors, semanticTokenColors, tokenColors };
fs.writeFileSync(path.join(__dirname, '../themes/afterglow-color-theme.json'), JSON.stringify(theme, null, 2) + '\n');
console.log(`Built: ${Object.keys(colors).length} UI colors, ${tokenColors.length} token rules`);
