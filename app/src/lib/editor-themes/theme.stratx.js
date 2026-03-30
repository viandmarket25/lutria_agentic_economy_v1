
export default {

    base: 'vs', // Start with the base light theme
    inherit: true, // Inherit default VSCode light theme settings
    rules: [
        // Basic colors for JavaScript syntax
        { token: 'keyword', foreground: '#007ACC', fontStyle: 'bold' }, // Keywords like `const`, `let`, `function`
        { token: 'identifier', foreground: '#333333' }, // Variable and function names
        { token: 'type', foreground: '#22863A' }, // Type names, e.g., `String`, `Number`
        { token: 'string', foreground: '#A31515' }, // Strings
        { token: 'number', foreground: '#09885A' }, // Numbers
        { token: 'delimiter', foreground: '#393A34' }, // Symbols like `,`, `:`, `{`, `}`
        { token: 'comment', foreground: '#6A737D', fontStyle: 'italic' }, // Comments
        { token: 'operator', foreground: '#000000', fontStyle: 'bold' }, // Operators like `+`, `=`, `===`
        { token: 'function', foreground: '#795E26', fontStyle: 'italic' }, // Function calls

        // Special colors for constants and warnings
        { token: 'constant', foreground: '#FF6A00' }, // Constants like `true`, `false`, `null`
        { token: 'invalid', foreground: '#FF0000', fontStyle: 'underline' }, // Invalid tokens
        { token: 'variable.predefined', foreground: '#D16969' }, // Predefined variables like `this`

        // Highlighting for JSON and objects
        { token: 'attribute.name', foreground: '#D19A66' }, // Object keys in JSON
        { token: 'attribute.value', foreground: '#45AAB8' }, // Object values in JSON
    ],
    colors: {
        // Editor background and text
        'editor.background': '#17181b', // Light background
        'editor.foreground': '#333333', // Default text color
        'editor.lineHighlightBackground': '#F5F5F5', // Line highlight
        'editorCursor.foreground': '#007ACC', // Cursor color
        'editorLineNumber.foreground': '#C6C6C6', // Line number color
        'editor.selectionBackground': '#ADD6FF', // Selection color
        'editor.selectionHighlightBorder': '#ADD6FF', // Selection border

        // Bracket matching
        'editorBracketMatch.border': '#A5D6A7', // Bracket matching border
        'editorBracketMatch.background': '#E8F5E9', // Bracket matching background

        // Gutter colors
        'editorGutter.background': '#F3F3F3', // Gutter background
        'editorGutter.modifiedBackground': '#FFEB3B', // Modified marker
        'editorGutter.addedBackground': '#8BC34A', // Added marker
        'editorGutter.deletedBackground': '#E57373', // Deleted marker

        // Scrollbar colors
        'scrollbarSlider.background': '#D0D0D0',
        'scrollbarSlider.hoverBackground': '#B0B0B0',
        'scrollbarSlider.activeBackground': '#A0A0A0',
    }


}