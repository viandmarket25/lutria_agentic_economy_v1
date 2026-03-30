


export default {
    base: 'vs',
    inherit: true,
    rules: [
        { token: 'keyword', foreground: '#8338EC', fontStyle: 'bold' }, // Keywords like "function", "return"
        { token: 'number', foreground: '#C18401' }, // Numbers
        { token: 'string', foreground: '#22863A', fontStyle: 'italic' }, // Strings
        { token: 'variable', foreground: '#5C6BC0' }, // Variables
        { token: 'type.identifier', foreground: '#E91E63', fontStyle: 'bold' }, // Custom types or classes
        { token: 'function', foreground: '#1565C0', fontStyle: 'bold' }, // Function names
        { token: 'comment', foreground: '#A0A1A7', fontStyle: 'italic' }, // Comments
        { token: 'operator', foreground: '#616161' }, // Operators like +, -, =
        { token: 'delimiter', foreground: '#6A737D' }, // Delimiters like commas and semicolons
    ],
    colors: {
        'editor.background': '#FFFFFF', // White background
        'editor.foreground': '#2A2A2A', // Neutral dark text
        'editor.lineHighlightBackground': '#F5F5F5', // Subtle line highlight
        'editorCursor.foreground': '#FF4081', // Cursor color
        'editor.selectionBackground': '#D1E7FD', // Highlight for selected text
        'editor.lineNumber.foreground': '#C6C6C6', // Line numbers
        'editorIndentGuide.background': '#EFEFEF', // Indentation guides
        'editorWhitespace.foreground': '#ECECEC', // Invisible characters
    }
}