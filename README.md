# ivory-themes

Themes for Ivory's architecture diagrams, and the icon sets they use. The sets are [Iconify JSON](https://iconify.design/docs/types/iconify-json.html),
so any tool that reads that format can use them; the themes are for Ivory.

Each folder in `themes/` is one theme with its own icon set: `theme.yaml` says which icon and colour each of Ivory's types gets,
`icons.json` holds the drawings. A project names the themes it needs, so what two of them would share is a theme of its own.

| Theme         | For                                                                            | Icons                                                                                                                                               | Version | Licence of the icons                                      |
|---------------|--------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------|---------|-----------------------------------------------------------|
| `azure/`      | Azure                                                                          | 646, [Azure architecture icons](https://learn.microsoft.com/azure/architecture/icons/)                                                              | V25     | [Microsoft's terms](themes/azure/NOTICE.md)                      |
| `kubernetes/` | What runs in a Kubernetes cluster                                              | 41, [@iconify-json/k8s](https://www.npmjs.com/package/@iconify-json/k8s)                                                                            | 1.2.3   | [Apache-2.0](themes/kubernetes/NOTICE.md)                        |
| `homelab/`    | Proxmox, virtual machines, LXC and Docker containers, storage and network gear | 54, [selfh.st/icons](https://github.com/selfhst/icons), from [@iconify-json/selfhst](https://www.npmjs.com/package/@iconify-json/selfhst)            | 1.2.43  | [CC BY 4.0](themes/homelab/NOTICE.md)                            |

See all the icons with their names: [Azure](themes/azure/README.md), [Kubernetes](themes/kubernetes/README.md),
[homelab](themes/homelab/README.md). After changing a set, `bun build/preview.ts` draws these pages again.

The themes and build scripts are [MIT](LICENSE). **The icons are not:** each set keeps its owner's terms, in the `NOTICE.md`
beside it. Microsoft allows the Azure icons only in architecture diagrams, training material and documentation. If you
own an icon and want it changed or removed, open an issue.

## Use in an Ivory project

From the project's folder, once for each theme it needs:

```
ivory theme add ../ivory-themes/themes/azure
ivory theme add ../ivory-themes/themes/kubernetes
```

This copies the folders to `looks/` with their licences, and names them in `ivory.yaml`:

```yaml
themes: [looks/azure, looks/kubernetes]
```

Where two themes say something about the same type, the later one wins. `ivory theme icons <word>` finds an icon, and
`ivory set Grafana --prop icon=homelab:grafana` gives it to one element.

It is a copy on purpose: the project's diagrams draw without this repository, and change only when it copies again.

## A theme of your own

A folder with a `theme.yaml` and its icons, which can be a folder of plain SVG files, each icon named after its file:

```yaml
sets: { own: icons/ }
icons: { DockerContainer: own:box }
```

What it doesn't mention keeps the icon of the themes before it, or Ivory's own. A category's
colour (`Compute`) also reaches types of other themes; a type's colour also colours its frame.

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
bun build/pick.ts <unpacked>/package themes/homelab/icons.json minio forgejo
```

It keeps the icons the set has, taken anew from the package; without names it only updates them. Not in selfh.st 1.2.43:
Dolt, Tdarr, Knot DNS, external-dns, Samba.
