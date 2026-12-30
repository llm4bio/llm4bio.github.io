<h1 align="center">LLM4Bio</h1>

<p align="center">
  A curated reading list on AI for biology, protein design, and drug discovery.
</p>

<p align="center">
  <a href="https://llm4bio.github.io/"><strong>Browse papers</strong></a> &nbsp; · &nbsp;
  <a href="https://llm4bio.github.io/refs/"><strong>Explore Refs</strong></a> &nbsp; · &nbsp;
  <a href="https://llm4bio.github.io/skills/"><strong>Browse skills</strong></a> &nbsp; · &nbsp;
  <a href="https://my.feishu.cn/share/base/form/shrcneR6NvNe1gB3AKNJmbBIJIh">Join the community</a>
</p>

<p align="center">
  <a href="https://llm4bio.github.io/"><img src="paper-collection/covers/community.webp" width="400" alt="Researchers discussing a protein structure and AI models"></a>
</p>

Select a title to find the paper, code, datasets, and related reading collected for that project. Select the source to go straight to the original work.

## Reading guide

| Research question | Selected resources |
| --- | --- |
| How do language models perform on biology tasks? | Life sciences evaluations for [Claude 5.6](https://llm4bio.github.io/?view=read&paper=94d252c179ad) and [GPT-Ada](https://llm4bio.github.io/?view=read&paper=9b8db670bd3e) |
| Which AI-generated hypotheses have preliminary experimental support? | [Claude Conjectures](https://llm4bio.github.io/?view=read&paper=63b7273cbd9c) and the [preprint on four findings](https://llm4bio.github.io/?view=read&paper=33a77c672720) |
| How can we evaluate agents that design and screen proteins? | [PDBench paper and task dataset](https://llm4bio.github.io/?view=read&paper=b5bb61831c2b) |
| How can we predict conformational ensembles for multidomain proteins and complexes? | [IDPFold2 paper, code, and data](https://llm4bio.github.io/?view=read&paper=75caef0d54a5) |
| How can large-scale assays help predict cell permeability in cyclic peptides? | [PEGASUS paper and commentary](https://llm4bio.github.io/refs/?view=read&paper=a649a3ea685a) |
| How reliable are property predictions for small molecules, antibodies, and VHHs? | [Lilly TuneLab white papers and Innovation Day slides](https://llm4bio.github.io/refs/?view=read&paper=bd2ea9df98f0) |

## Skills

[LLM4Bio skills](https://llm4bio.github.io/skills/) groups research skills by task. Select a card to inspect its purpose, publisher, source file and license. URLs such as [structure search](https://llm4bio.github.io/skills/?tag=search) preserve filters.

The public [directory.json](skills/directory.json) is a copy of [the repository catalog](https://github.com/llm4bio/BioSkills/blob/main/directory.json). To refresh the site, copy that file into `skills/` and check the source and license links. [Third-party notices](https://github.com/llm4bio/BioSkills/blob/main/THIRD_PARTY_NOTICES.md) describe the license for each collection.

Classify a guide by the inputs and outputs it covers. A sequence can yield [embeddings](https://llm4bio.github.io/skills/?tag=embedding) or a [predicted structure](https://llm4bio.github.io/skills/?tag=fold). A fixed backbone can yield a sequence through [inverse folding](https://llm4bio.github.io/skills/?tag=inverse). Supplying both the sequence and the backbone allows [compatibility scoring](https://llm4bio.github.io/skills/?tag=compat). Select **Primary only** to focus on the main uses of each guide.

### [GitHub star rankings](https://llm4bio.github.io/skills/?group=all&rank=stars)

Choose an area or task to rank the original tool repositories linked to the filtered entries. Each repository has one position per view, even when several guides use it. Equal counts share a rank. A workflow can cover several tools. The coverage line counts each linked directory entry once. Guides without a verified public tool repository stay in the directory. [Binder design](https://llm4bio.github.io/skills/?tag=bind&rank=stars) shows BindCraft and BindCraft2 separately.

On macOS, double-click [Update-Skills-Stars.command](scripts/Update-Skills-Stars.command) in a local checkout with Python 3.9+ and Git push access. It checks out the latest site in a temporary folder, refreshes [stars.json](skills/stars.json), pushes just the snapshot to `main` and checks the deployed file. For a local refresh, run `python3 scripts/update_skill_stars.py` in this repository.

The updater reads GitHub’s exact repository counts from the public page or uses the REST API when `GITHUB_TOKEN` or `GH_TOKEN` is set. A failed request, fork or repository ID mismatch stops publication. For new tools, add the canonical `owner/repository`, display name, numeric GitHub repository ID and directory entry IDs with their exact names to [skill_repositories.json](scripts/skill_repositories.json). Check the original software and version against the source guide first. For example, the two `alphafold` guides use different versions.

For repositories with several models or guides covering several tools, use `roles` to map each entry ID to model names and their task keys. For example, in the ESM archive, ESM-2 provides sequence representations, ESMFold predicts coordinates and ESM-IF1 predicts sequences from backbone coordinates. The updater checks each role against the tasks in that guide. Star counts belong to the repository and each matching guide is counted once.

## Search the collections

Search by title, source, or tag within either collection. Filter by year or select multiple tags to see entries that match all of them.

- **Papers** covers research projects, models, and benchmarks. Select `Biology` and `Benchmark`, then search for `Claude` to find its life sciences evaluations.
- **Refs** collects papers on specific topics, technical reports, and research news. Select `Cyclic Peptide` and `Cell Permeability` to find PEGASUS.

Use the footer to change the interface language or switch between light and dark themes.

## Repository layout

| Path | Contents |
| --- | --- |
| [skills/](skills/) | Skill directory and public catalog |
| [index.html](index.html) and [refs/](refs/) | Entry points for Papers and Refs |
| [assets/css/](assets/css/), [assets/js/](assets/js/), and [assets/fonts/](assets/fonts/) | Stylesheets, JavaScript modules, and fonts |
| [papers.json](paper-collection/papers.json) | Shared catalog of entries, sources, and related links |
| [tags.json](paper-collection/tags.json) | Tag overrides keyed by entry ID |
| [covers/](paper-collection/covers/) and [thumbs/](paper-collection/thumbs/) | Full-size card images and smaller previews |
| [pdfs/](paper-collection/pdfs/) | Locally hosted reports and excerpts |

## Local preview

GitHub Pages serves the site directly. Run this command from the repository root with Python 3, then open [Papers](http://127.0.0.1:8000/), [Refs](http://127.0.0.1:8000/refs/) or [Skills](http://127.0.0.1:8000/skills/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

<details>
<summary><strong>Adding and updating entries</strong></summary>

Both collections display entries in the order they appear in `paper-collection/papers.json`. This example comes from Refs.

```json
{
  "id": "db322a52a3db",
  "date": "2026-12-10",
  "title": "BenchBench-NanobodyDesign",
  "source": "Divergence Labs, Benchling",
  "tags": ["Antibody", "Nanobody", "Design", "Benchmark", "SPR"],
  "url": "https://divergencelabs.com/publications/vhh-benchmark.pdf",
  "links": ["https://github.com/Benchling-Labs/benchbench-nanobodydesign"],
  "collection": "refs"
}
```

1. Assign a unique 12-digit hexadecimal `id` and insert the entry in descending date order. Omit `collection` for Papers or set it to `"refs"` for Refs. Keep the same ID when editing or moving an entry.
2. Put the primary source in `url` and additional URLs in `links`. Use an empty array if there are no additional URLs. The optional `related` array accepts `{ "id": "a649a3ea685a" }` for an existing work or an object with `label` and `url` for a named link.
3. Add an 800 × 450 WebP to `paper-collection/covers/<id>.webp` and a 512 × 288 preview to `paper-collection/thumbs/<id>.webp`. The grid falls back to the full cover when a preview is missing.
4. Check `paper-collection/tags.json` before updating tags. An override replaces the entry's entire tag list.

To share a card, append `?view=read&paper=<id>` to its collection URL. Update the path in existing links if the entry moves between Papers and Refs.

</details>
