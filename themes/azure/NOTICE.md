# Azure theme: licences

The theme (`theme.yaml`) is MIT, © 2026 Gergely Nagy, from https://github.com/webhejj/ivory-themes. The icons
(`icons.json`) are not:

## The icons: Microsoft's terms

© Microsoft. From [Azure architecture icons](https://learn.microsoft.com/azure/architecture/icons/), V25. The page says:

> Microsoft permits the use of these icons in architectural diagrams, training materials, or documentation. You can
> copy, distribute, and display the icons only for the permitted use unless granted explicit permission by Microsoft.
> Microsoft reserves all other rights.

The set is here for that use only: drawing architecture diagrams, training material and documentation. For anything
else, ask Microsoft. Its rules for the icons:

- don't crop, flip, rotate or distort them
- don't use them to represent a product or service of your own
- write the service's name near the icon

The drawings are as Microsoft made them. The build script (`build/azure.ts`) puts the SVG files into one JSON file: it
leaves out titles and comments, and writes style classes onto the elements they style.

This theme is not affiliated with or endorsed by Microsoft.
