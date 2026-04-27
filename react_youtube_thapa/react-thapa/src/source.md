React does not render `false`, `null`, `undefined`, or `NaN` in the DOM. this values,when used in jsx, will result in nuthing being displayed.

However `0` and empty string (`""`) are exceptions:

- **`0`**  is render in the DOM because it is considered a valid React node. this means that if `0` is the result of an expression, it will appearin your UI.
- **EMPTY strings** (`""`) are also considered valid and are rendered as well.

Default Export -> A file can have only one default export

Default Import -> When Importing a default export, you can name the import whatever you like

Named Export :

A File can have multiple named exports.
Each named export must be explicitly exported.

Named Import :
When importing named exports, the import name must match the export names excactly.

Named imports must be enclosed in curly braces


#JavaScript Object Syntax

Inline Styles in react are specified using Javascript objects. property names are written in camelCase instead of the traditional css kebab-case,

const style = {
    backgroundColor: 'black',
    fontSize: '16px'
};

#units

For most numeric values, you need to specify units as a string (e.g., '16px'). Some propertices like zIndex, can take numeric values directly.

const style = {
    padding : '1.6rem',
    zIndex: 1,
};

#Performance Considerations

Defining inline styles directly within the JSX can lead to performance issues because a new object is created on every render. to avoid this, define styles outside of the render method or as constants.

const buttonStyle = {
    backgroundColor: 'blue',
    color: 'white',
};

function myButton() {
    return <Button style={buttonStyle}>Click me</Button>;
}