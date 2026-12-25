# ivory-themes

Themes for Ivory's architecture diagrams, and the icon sets they use. The sets are [Iconify JSON](https://iconify.design/docs/types/iconify-json.html),
so any tool that reads that format can use them; the themes are for Ivory.

**Keep this repository private.** Microsoft allows its icons in architecture diagrams, training material and
documentation; whether they may be republished as a set is not clear from its terms.

| Set                 | Icons | Source                                                                                                                                                                            | Version | Licence                                                   |
|---------------------|-------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|---------|-----------------------------------------------------------|
| `sets/azure.json`   | 646   | [Azure architecture icons](https://learn.microsoft.com/azure/architecture/icons/)                                                                                                 | V25     | Microsoft's terms                                         |
| `sets/k8s.json`     | 41    | [@iconify-json/k8s](https://www.npmjs.com/package/@iconify-json/k8s), `icons.json` and `info.json` put together                                                                   | 1.2.3   | Apache-2.0                                                |
| `sets/selfhst.json` | 54    | [selfh.st/icons](https://github.com/selfhst/icons) by selfh.st, from [@iconify-json/selfhst](https://www.npmjs.com/package/@iconify-json/selfhst): only the icons used, unchanged | 1.2.43  | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |

| Theme                 | For                                                                            |
|-----------------------|--------------------------------------------------------------------------------|
| `themes/azure.yaml`   | Azure, and Kubernetes in it                                                    |
| `themes/homelab.yaml` | Proxmox, virtual machines, LXC and Docker containers, storage and network gear |

The logos in `sets/selfhst.json` are trademarks of their owners; the licence covers the drawings, not the marks. Use one
to name the product it stands for, and look up the owner's rules before publishing a diagram.

Microsoft's rules for its icons: don't crop, flip, rotate or distort them, don't use them for a product of your own, and
write the service's name near the icon (`serviceNames: true` in a theme).

## Use in an Ivory project

Copy `sets/` and `themes/` into the project, and name the theme in its `ivory.yaml`:

```
mkdir -p looks && cp -R ../ivory-themes/{sets,themes} looks/

theme: looks/themes/azure.yaml
```

It is a copy on purpose: the project's diagrams draw without this repository, and change only when it copies again.

## Update the Azure set

Download the zip from Microsoft (accepting its terms), unpack it outside this repository, then:

```
bun build/azure.ts <unpacked folder>/Icons V26
```

The zip of V25: `Azure_Public_Service_Icons_V25.zip`, sha256
`f293d99252b3638557dd08ccbff9f2529083473d39b373fb2af29a7200351339`.

## Add icons to the selfh.st set, or update it

Download the package from npm and unpack it outside this repository, then:

```
bun build/pick.ts <unpacked>/package sets/selfhst.json minio forgejo
```

It keeps the icons the set has, taken anew from the package; without names it only updates them. Not in selfh.st 1.2.43:
Dolt, Tdarr, Knot DNS, external-dns, Samba.
