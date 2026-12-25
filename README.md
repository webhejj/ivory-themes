# ivory-themes

Themes for Ivory's architecture diagrams, and the icon sets they use. The sets are [Iconify JSON](https://iconify.design/docs/types/iconify-json.html),
so any tool that reads that format can use them; the themes are for Ivory.

**Keep this repository private.** Microsoft allows its icons in architecture diagrams, training material and
documentation; whether they may be republished as a set is not clear from its terms.

| Set               | Icons | Source                                                                                                          | Version | Licence           |
|-------------------|-------|-----------------------------------------------------------------------------------------------------------------|---------|-------------------|
| `sets/azure.json` | 646   | [Azure architecture icons](https://learn.microsoft.com/azure/architecture/icons/)                               | V25     | Microsoft's terms |
| `sets/k8s.json`   | 41    | [@iconify-json/k8s](https://www.npmjs.com/package/@iconify-json/k8s), `icons.json` and `info.json` put together | 1.2.3   | Apache-2.0        |

Microsoft's rules for its icons: don't crop, flip, rotate or distort them, don't use them for a product of your own, and
write the service's name near the icon (`serviceNames: true` in a theme).

## Use in an Ivory project

Copy `sets/` and `themes/` into the project, and name the theme in its `ivory.yaml`:

    mkdir -p looks && cp -R ../ivory-themes/{sets,themes} looks/

    theme: looks/themes/azure.yaml

It is a copy on purpose: the project's diagrams draw without this repository, and change only when it copies again.

## Update the Azure set

Download the zip from Microsoft (accepting its terms), unpack it outside this repository, then:

    bun build/azure.ts <unpacked folder>/Icons V26

The zip of V25: `Azure_Public_Service_Icons_V25.zip`, sha256
`f293d99252b3638557dd08ccbff9f2529083473d39b373fb2af29a7200351339`.
