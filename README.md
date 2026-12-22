<h1 align="center">LLM4Bio</h1>

<p align="center">
  Jun Li’s reading list on AI for biology, protein design and drug discovery.
</p>

<p align="center">
  <a href="https://llm4bio.github.io/"><strong>Papers · 论文与项目</strong></a> &nbsp; · &nbsp;
  <a href="https://llm4bio.github.io/refs/"><strong>Refs · 参考资料</strong></a> &nbsp; · &nbsp;
  <a href="https://llm4bio.github.io/jun/">Jun Li · 学术主页</a>
</p>

<p align="center">
  <a href="https://llm4bio.github.io/"><img src="paper-collection/covers/community.webp" width="400" alt="Researchers discussing a protein structure and AI models"></a>
</p>

我用 LLM4Bio 整理蛋白质、多肽和抗体设计方面的研究，也追踪大模型在生命科学任务上的表现。打开一张卡片，就能找到这项工作的原文，以及我收集到的代码、数据集、评测报告或中文解读。

## 从研究问题出发 · Reading guide

| 想了解什么 | 直接打开站内卡片 |
| --- | --- |
| 大模型在生物学任务上的得分来自哪些评测？ | [Claude 5.6](https://llm4bio.github.io/?view=read&paper=94d252c179ad) 和 [GPT-Ada](https://llm4bio.github.io/?view=read&paper=9b8db670bd3e) 的生物学评测 PDF 与原始报告 |
| AI 提出的哪些生物学猜想已有初步实验支持？ | [Claude Conjectures 目录](https://llm4bio.github.io/?view=read&paper=63b7273cbd9c) 与 [四个案例的预印本](https://llm4bio.github.io/?view=read&paper=33a77c672720) |
| 如何评测智能体在蛋白质设计和候选筛选中的表现？ | [PDBench 论文与任务数据集](https://llm4bio.github.io/?view=read&paper=b5bb61831c2b) |
| 如何预测多结构域蛋白和复合物的构象集合？ | [IDPFold2 论文、代码与补充数据](https://llm4bio.github.io/?view=read&paper=75caef0d54a5) |
| 如何用大规模实验数据预测环肽的细胞膜通透性？ | [PEGASUS 原文与微信解读](https://llm4bio.github.io/refs/?view=read&paper=a649a3ea685a) |
| 如何判断小分子、抗体和 VHH 的性质预测有多可靠？ | [Lilly TuneLab 技术白皮书与创新日演示文稿](https://llm4bio.github.io/refs/?view=read&paper=bd2ea9df98f0) |

## 浏览与检索 · Search

Search by title, source or tag within each collection. Select a year and combine tags to narrow the results. Click a title for related resources or the source for the original work.

首页与 Refs 分别检索。输入标题关键词、来源或标签，也可以按年份筛选。选中多个标签时，只显示同时匹配所有标签的条目。

- **Papers** 收录论文、模型、研究项目和基准评测。选择 `Biology` 和 `Benchmark`，再搜索 `Claude`，即可查看 Claude 的生物学评测。
- **Refs** 收录专题论文、技术资料和行业动态。选择 `Cyclic Peptide` 和 `Cell Permeability`，即可找到 PEGASUS 的环肽透膜性研究。

点击标题查看卡片，点击来源直达原文。页脚可以切换中英文界面和深浅色主题。

想和研究者交流蛋白质语言模型的论文和想法，欢迎填写 [LLM4Bio 社区问卷](https://my.feishu.cn/share/base/form/shrcneR6NvNe1gB3AKNJmbBIJIh)。

## 本地预览 · Local preview

网站由 GitHub Pages 托管。要在本地预览，先在仓库根目录运行以下命令，再打开 [本地首页](http://127.0.0.1:8000/) 或 [本地 Refs](http://127.0.0.1:8000/refs/)。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

<details>
<summary><strong>维护收藏 · Adding and updating entries</strong></summary>

两个页面共用 [papers.json](paper-collection/papers.json)，按数组顺序展示。以 Refs 里的 PEGASUS 为例，下面保留了条目的主要字段。

```json
{
  "id": "a649a3ea685a",
  "date": "2026-03-12",
  "title": "PEGASUS: Unlocking Polarity in Cell-Permeable Cyclic Peptides Using AI Models Built on Massively Parallel Biological Assays",
  "source": "Journal of Medicinal Chemistry",
  "tags": ["Cyclic Peptide", "Cell Permeability"],
  "url": "https://doi.org/10.1021/acs.jmedchem.5c01836",
  "links": [],
  "related": [
    { "label": "微信解读", "url": "https://mp.weixin.qq.com/s/zswvY32DSUqxPgd2eHlopg" }
  ],
  "collection": "refs"
}
```

- 为新条目分配唯一的 12 位十六进制 `id`，按日期从新到旧插入。首页条目省略 `collection`，Refs 条目使用 `"collection": "refs"`。更新或移动条目时保留原 ID。
- 把原文完整网址放进 `url`，其他网址放进 `links` 数组。`related` 支持带名称的外链，也可以用 `{ "id": "已有条目的 ID" }` 关联另一项工作的原文。站内 PDF 保存在 [paper-collection/pdfs/](paper-collection/pdfs/)。
- 将封面保存为 `paper-collection/covers/<id>.webp`（800 × 450），缩略图保存为 `paper-collection/thumbs/<id>.webp`（512 × 288）。列表缺少缩略图时会加载封面。
- 修改标签前先检查 [tags.json](paper-collection/tags.json)。如果其中有相同 ID，这里的整组标签会覆盖 `papers.json` 中的 `tags`。

分享卡片时，在对应的首页或 Refs 网址后加上 `?view=read&paper=<id>`。移动条目后，记得同步更新指向它的页面路径。

</details>
