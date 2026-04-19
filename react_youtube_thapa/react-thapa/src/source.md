React does not render `false`, `null`, `undefined`, or `NaN` in the DOM. this values,when used in jsx, will result in nuthing being displayed.

However `0` and empty string (`""`) are exceptions:

- **`0`**  is render in the DOM because it is considered a valid React node. this means that if `0` is the result of an expression, it will appearin your UI.
- **EMPTY strings** (`""`) are also considered valid and are rendered as well.

Default Export -> A file can have only one default export

Default Import -> When Importing a default export, you can name the import whatever you like

