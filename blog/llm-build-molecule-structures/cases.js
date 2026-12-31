const molecularCases = [
  {
    "id": "01",
    "folder": "01_MariTide",
    "title": [
      "MariTide · AMG 133",
      "MariTide · AMG 133"
    ],
    "group": [
      "Mixed or simplified model",
      "混合与简化"
    ],
    "category": [
      "Conjugates",
      "偶联药物"
    ],
    "question": [
      "Spatial constraints",
      "空间约束"
    ],
    "scope": [
      "The GIPR ectodomain is paired with a reconstructed antibody. Two proxy peptides from 7KI0 are linked by beads. The Lys341 anchor and peptide chemistry are assumptions.",
      "抗体 H/L、K/M 按与 6DKJ 一致的 D13331 序列，采用 ChEMBL 所示 295–305 二硫键，C 为 GIPR 胞外域。P/Q 使用 7KI0 肽段代理，X/Y 为连接珠。K341 锚点、肽及连接化学为假设，未复原 cafraglutide 的确切结构。重链 68/278/426 和轻链 98 采用 KEGG 及 6DKJ 的 Phe。"
    ],
    "aliases": "maridebart / cafraglutide / AMG 133 / AMG133 / AMG-133 / MariTide",
    "sources": {
      "6DKJ": "https://www.rcsb.org/structure/6DKJ",
      "7KI0": "https://www.rcsb.org/structure/7KI0",
      "1HZH": "https://www.rcsb.org/structure/1HZH",
      "D13331": "https://www.kegg.jp/entry/D13331",
      "CHEMBL5314751": "https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL5314751"
    },
    "views": [
      {
        "file": "01_MariTide.pdb",
        "points": 11496,
        "gaps": 0,
        "chains": 9,
        "method": [
          "Restrained geometry refinement",
          "混合体系几何优化"
        ]
      },
      {
        "file": "01_MariTide_scaffold.pdb",
        "points": 11010,
        "gaps": 0,
        "chains": 5,
        "method": [
          "Restrained geometry refinement",
          "混合体系几何优化"
        ]
      }
    ],
    "background": [
      "MariTide couples GIPR blockade to GLP-1R activation for weight management.",
      "MariTide 将阻断 GIPR 与激活 GLP-1R 两种作用组合起来，用于体重管理研究。"
    ],
    "limit": [
      "The Fab–GIPR structure leaves the membrane orientation and the reach of the attached peptides toward GLP-1R unresolved.",
      "Fab 与 GIPR 的复合物只显示局部界面。膜面朝向和两条肽能否触及 GLP-1R 仍待确定。"
    ],
    "check": [
      "6DKJ supports the Fab interface. The discovery paper identifies conjugate 28 with engineered E384C and a (G₄S)₃K linker, so the Lys341 proxy here illustrates architecture only.",
      "6DKJ 支持 Fab 的局部结合方式。发现论文将 AMG 133 列为 28 号偶联物，采用工程化 E384C 和 (G₄S)₃K 连接肽，本图采用 Lys341 占位，仅示意整体架构。"
    ],
    "ref": "https://doi.org/10.1021/acs.jmedchem.6c00032",
    "af3": [
      "AF3 has no native input for the two seven-bead tethers used here. The illustrative Lys341 anchors also differ from the engineered E384C sites reported for AMG 133, so this assembly cannot establish the drug’s actual reach.",
      "AF3 没有原生输入项可指定这里两段各含 7 个珠子的连接臂。示意模型采用 Lys341，文献报道 AMG 133 使用工程化 E384C，因此该构象无法确定真实药物的可达范围。"
    ]
  },
  {
    "id": "02",
    "folder": "02_Semaglutide",
    "title": [
      "Semaglutide · GLP-1R",
      "司美格鲁肽 · GLP-1R"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Peptides and insulins",
      "多肽与胰岛素"
    ],
    "question": [
      "Conformational ensembles",
      "构象集合"
    ],
    "scope": [
      "The peptide retains Aib8 and gains Gly37. Chain X models the Lys26 side arm with two AEEA units, γ-glutamate and a C18 diacid. Its orientation is one possibility.",
      "GLP-1R，保留 Aib8，补 Gly37，按 Lys26 重新建双 AEEA–γGlu–C18 二酸臂，替代部分可见的 WF1。X 链为计算生成的脂肪酸臂。按空间避碰选择初始构象，再进行分阶段约束优化。"
    ],
    "aliases": "",
    "sources": {
      "7KI0": "https://www.rcsb.org/structure/7KI0",
      "D10025": "https://www.kegg.jp/entry/D10025"
    },
    "views": [
      {
        "file": "02_Semaglutide_7KI0.pdb",
        "points": 3472,
        "gaps": 2,
        "chains": 3,
        "method": [
          "MMFF94s",
          "MMFF94s"
        ]
      }
    ],
    "background": [
      "Semaglutide activates GLP-1R. Its fatty diacid promotes reversible albumin binding and prolongs exposure.",
      "司美格鲁肽激活 GLP-1R，脂肪二酸侧臂有助于可逆结合白蛋白，延长体内暴露。"
    ],
    "limit": [
      "7KI0 resolves 30 peptide residues and only part of the modification, labeled WF1. The lipid can adopt multiple poses around Lys26.",
      "7KI0 中可见 30 个肽残基及部分修饰片段 WF1，Lys26 上的脂链还可以采取多种方向。"
    ],
    "check": [
      "The nearest heavy atoms of the rebuilt arm and receptor are 3.77 Å apart. This pose fits beside the receptor, but its frequency and albumin-bound orientation remain unknown.",
      "补建侧臂与受体之间最近的重原子相距 3.77 Å，这个构象能容纳在受体旁。它出现的频率及与白蛋白结合时的方向仍待确定。"
    ],
    "ref": "https://doi.org/10.1016/j.celrep.2021.109374",
    "af3": [
      "AlphaFold Server omits Aib from its allowed modifications and cannot specify the custom Lys26 lipid arm. Local AF3 can encode both, but the partial WF1 coordinates in 7KI0 leave the distal lipid pose uncertain.",
      "AlphaFold Server 的修饰清单不含 Aib，也无法自定义 Lys26 上的脂链。本地 AF3 可以描述两者，但 7KI0 中仅有部分 WF1 坐标，脂链远端的姿态仍不确定。"
    ]
  },
  {
    "id": "03",
    "folder": "03_T-DM1",
    "title": [
      "T-DM1 · Trastuzumab emtansine",
      "T-DM1 · 恩美曲妥珠单抗"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Conjugates",
      "偶联药物"
    ],
    "question": [
      "Composition",
      "组成异质性"
    ],
    "scope": [
      "One DAR 4 hypothesis places MCC–DM1 on Lys329 of H, Lys169 of L, Lys343 of K and Lys169 of M. Chain A is the HER2 ectodomain. Fc glycans are omitted.",
      "H/L 与 K/M 分别为两臂。A 为 HER2 胞外域。曲妥珠单抗骨架，选取四个表面 Lys 连接 MCC–DM1，DAR4 的一种假设异构体。载荷 P 起按字母顺序对应 H329, L169, K343, M169。新增立体中心与载荷构象仅作示例。抗体按序列重建，未加 Fc 糖链。重链采用 449 aa 版本。"
    ],
    "aliases": "trastuzumab emtansine / Kadcyla / T-DM1 / TDM1 / emtansine",
    "sources": {
      "1HZH": "https://www.rcsb.org/structure/1HZH",
      "1N8Z": "https://www.rcsb.org/structure/1N8Z",
      "PubChem:11343137": "https://pubchem.ncbi.nlm.nih.gov/compound/11343137",
      "CHEMBL1743082": "https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL1743082"
    },
    "views": [
      {
        "file": "03_T-DM1.pdb",
        "points": 15160,
        "gaps": 0,
        "chains": 9,
        "method": [
          "Restrained geometry refinement",
          "混合体系几何优化"
        ]
      }
    ],
    "background": [
      "T-DM1 uses trastuzumab to deliver the microtubule inhibitor DM1 to HER2-positive cells.",
      "T-DM1 通过曲妥珠单抗将微管抑制剂 DM1 递送至 HER2 阳性细胞。"
    ],
    "limit": [
      "A mean drug-to-antibody ratio of 3.5 does not identify an integer load or which lysines carry payloads on the same molecule.",
      "平均载药比 3.5 无法确定单个抗体携带的整数载荷，也无法确定哪些赖氨酸在同一分子上同时被修饰。"
    ],
    "check": [
      "All four modeled lysine–MCC bonds measure 1.348–1.351 Å, consistent with amide links. Site co-occurrence requires independent evidence from the conjugate population.",
      "模型中 4 条赖氨酸与 MCC 之间的键长为 1.348–1.351 Å，符合酰胺键的几何特征。四个位点能否在同一抗体上共存仍需样品证据。"
    ],
    "ref": "https://doi.org/10.1021/acsomega.9b00430",
    "af3": [
      "AlphaFold Server cannot attach four custom MCC–DM1 groups at selected lysines. Local AF3 can encode a chosen isomer, but the mean drug load of 3.5 cannot identify the four sites that coexist on any one antibody.",
      "AlphaFold Server 无法在选定的赖氨酸上自定义 4 个 MCC–DM1 接点。本地 AF3 可以描述指定异构体，但平均载药比 3.5 无法确定哪四个位点会在同一抗体上共存。"
    ]
  },
  {
    "id": "04",
    "folder": "04_T-DXd",
    "title": [
      "T-DXd · Trastuzumab deruxtecan",
      "T-DXd · 德曲妥珠单抗"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Conjugates",
      "偶联药物"
    ],
    "question": [
      "Composition",
      "组成异质性"
    ],
    "scope": [
      "Eight cysteines exposed by reduction of interchain disulfides carry linker–DXd groups. This HER2-bound DAR 8 model proposes one set of linker conformations and omits Fc glycans.",
      "H/L 与 K/M 分别为两臂。A 为 HER2 胞外域。链间二硫键还原后，八个 Cys 接入开双键后的 linker–DXd，DAR8。载荷 P 起按字母顺序对应 H223, H229, H232, L214, K223, K229, K232, M214。新增立体中心与载荷构象仅作示例。抗体按序列重建，未加 Fc 糖链。重链采用 450 aa 版本。"
    ],
    "aliases": "trastuzumab deruxtecan / Enhertu / DS-8201a / T-DXd / deruxtecan",
    "sources": {
      "1HZH": "https://www.rcsb.org/structure/1HZH",
      "1N8Z": "https://www.rcsb.org/structure/1N8Z",
      "PubChem:118305111": "https://pubchem.ncbi.nlm.nih.gov/compound/118305111",
      "CHEMBL4297844": "https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL4297844"
    },
    "views": [
      {
        "file": "04_T-DXd.pdb",
        "points": 15514,
        "gaps": 0,
        "chains": 13,
        "method": [
          "Restrained geometry refinement",
          "混合体系几何优化"
        ]
      }
    ],
    "background": [
      "T-DXd delivers a topoisomerase I inhibitor to HER2-expressing cells through a cleavable linker.",
      "T-DXd 利用可切割连接臂将拓扑异构酶 I 抑制剂递送至表达 HER2 的细胞。"
    ],
    "limit": [
      "The HER2–Fab interface in 1N8Z leaves the hinge, the reduced interchain disulfides and eight mobile payloads to be specified.",
      "1N8Z 只给出 HER2 与 Fab 的界面，还需确定铰链构象、链间二硫键的还原状态及 8 个可动载荷的位置。"
    ],
    "check": [
      "The eight sulfur–carbon links measure 1.818–1.829 Å. Each site uses a separate cysteine with its former disulfide removed, while payload exposure remains pose-dependent.",
      "8 条硫碳键长为 1.818–1.829 Å，每个接点使用一个已解除原二硫键的半胱氨酸。载荷暴露程度仍随构象变化。"
    ],
    "ref": "https://doi.org/10.1158/1078-0432.ccr-15-2822",
    "af3": [
      "AlphaFold Server lacks a field for attaching eight linker–DXd groups to cysteines exposed by disulfide reduction. Local AF3 accepts ligand attachments once the chemistry is defined, while 1N8Z leaves all eight payload orientations unresolved.",
      "AlphaFold Server 无法直接指定将 8 个连接臂–DXd 基团接到二硫键还原后暴露的半胱氨酸上。本地 AF3 支持化学结构明确的配体偶联，但 1N8Z 未解析这 8 个载荷的方向。"
    ]
  },
  {
    "id": "05",
    "folder": "05_Pegcetacoplan",
    "title": [
      "Pegcetacoplan · C3b and PEG",
      "Pegcetacoplan · 双端 PEG 与 C3"
    ],
    "group": [
      "Mixed or simplified model",
      "混合与简化"
    ],
    "category": [
      "Polymers and glycans",
      "聚合物与糖链"
    ],
    "question": [
      "Conformational ensembles",
      "构象集合"
    ],
    "scope": [
      "Two peptides follow the CP40 binding geometry. The PEG chain uses 909 beads. Gly represents AEEA, with approximate ring closure, methylation and end groups.",
      "A/B 为 C3b，C/D 两个末端肽按 CP40 结合框架重建。P 为 909 个 EG 珠。AEEA 以 Gly 占位，甲基化、端基与环键为近似。每个 PEG 珠代表一个乙二醇重复单元。柔性链以随机游走初始化。"
    ],
    "aliases": "pegcetacoplan / APL-2",
    "sources": {
      "7BAG": "https://www.rcsb.org/structure/7BAG",
      "D11613": "https://www.kegg.jp/entry/D11613",
      "EMPAVELI": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c23d89e9-b00b-4520-e053-2995a90a95af"
    },
    "views": [
      {
        "file": "05_Pegcetacoplan.pdb",
        "points": 13470,
        "gaps": 0,
        "chains": 5,
        "method": [
          "Restrained geometry refinement",
          "混合体系几何优化"
        ]
      }
    ],
    "background": [
      "Pegcetacoplan inhibits complement C3 using two compstatin-derived peptides joined by PEG.",
      "Pegcetacoplan 用 PEG 连接两条源自 compstatin 的肽，抑制补体 C3。"
    ],
    "limit": [
      "The C3b complex in 7BAG constrains a local peptide interface. A flexible 40 kDa polymer permits many distances between the two ends.",
      "7BAG 提供一处 C3b 与肽的局部结合界面。40 kDa 柔性聚合物的两端可以相隔很远，也可以靠近。"
    ],
    "check": [
      "Peptide C comes within 2.71 Å of C3b, while peptide D stays more than 325 Å away in this pose. The structure illustrates single occupancy and leaves binding of a second target open.",
      "该构象中 C 链肽与 C3b 的最近距离为 2.71 Å，D 链肽距它超过 325 Å。图中只有一端结合，另一端能否招募第二个靶分子仍待验证。"
    ],
    "ref": "https://doi.org/10.1038/s41467-022-33003-7",
    "af3": [
      "AF3 lacks a native representation for the 909-bead PEG joining these peptides. The C3b interface in 7BAG constrains one bound end, leaving the position of the free end and the likelihood of double occupancy uncertain.",
      "AF3 无法原生表示连接两条肽的 由 909 个珠子表示的 PEG 链。7BAG 中的 C3b 界面约束了已结合的一端，游离端的位置和两端同时结合的概率仍不确定。"
    ]
  },
  {
    "id": "06",
    "folder": "06_Mim8",
    "title": [
      "Mim8 · Denecimig",
      "Mim8 · Denecimig"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Bispecific and multivalent antibodies",
      "BsAb 与多价抗体"
    ],
    "question": [
      "Spatial constraints",
      "空间约束"
    ],
    "scope": [
      "The arms draw on separate Fab complexes. C/D and E/F represent FIXa and FXa fragments, respectively. Their relative orientation in the combined model is hypothetical.",
      "H/L 与 K/M 分别为两臂。C/D 为 FIXa 片段，E/F 为 FXa 片段。两臂参考各自 Fab 复合物，双结合角度为假设。抗体按序列重建，未加 Fc 糖链。"
    ],
    "aliases": "",
    "sources": {
      "1HZH": "https://www.rcsb.org/structure/1HZH",
      "7AHV+": "https://www.rcsb.org/structure/7AHV",
      "7AHU+": "https://www.rcsb.org/structure/7AHU",
      "CHEMBL5314670": "https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL5314670"
    },
    "views": [
      {
        "file": "06_Mim8.pdb",
        "points": 14730,
        "gaps": 0,
        "chains": 8,
        "method": [
          "Restrained geometry refinement",
          "混合体系几何优化"
        ]
      }
    ],
    "background": [
      "Mim8 mimics the cofactor role of factor VIIIa by bringing factor IXa and factor X together in hemophilia A.",
      "Mim8 通过拉近凝血因子 IXa 与 X，模拟因子 VIIIa 的辅因子作用，用于甲型血友病研究。"
    ],
    "limit": [
      "7AHV and 7AHU resolve separate arms. The latter contains activated factor Xa, leaving substrate factor X and membrane alignment unresolved.",
      "7AHV 和 7AHU 分别解析两只抗体臂，后者含已活化的因子 Xa。底物因子 X 的姿态和膜面取向仍缺少约束。"
    ],
    "check": [
      "The H/L arm approaches IXa to 2.60 Å and K/M approaches Xa to 2.59 Å. These local contacts support the assembled interfaces, while catalytic alignment of IXa and X remains untested.",
      "H/L 臂与 IXa 最近相距 2.60 Å，K/M 臂与 Xa 最近相距 2.59 Å。这些局部接触支持两侧界面的摆放，IXa 与底物 X 能否形成催化所需的排列仍待检验。"
    ],
    "ref": "https://doi.org/10.1182/blood.2020010331",
    "af3": [
      "AF3 can model both antibody arms, but 7AHV and 7AHU give separate interfaces and no shared membrane orientation. The second template contains activated factor Xa, leaving the position of substrate factor X in the catalytic assembly uncertain.",
      "AF3 可以建模两只抗体臂，但 7AHV 和 7AHU 分别提供局部界面，缺少统一的膜面朝向。第二个模板含已活化的因子 Xa，催化复合物中底物因子 X 的位置仍不确定。"
    ]
  },
  {
    "id": "07",
    "folder": "07_BIVV001",
    "title": [
      "BIVV001 · Efanesoctocog alfa",
      "BIVV001 · Efanesoctocog alfa"
    ],
    "group": [
      "Mixed or simplified model",
      "混合与简化"
    ],
    "category": [
      "Fusion proteins",
      "融合蛋白"
    ],
    "question": [
      "Conformational ensembles",
      "构象集合"
    ],
    "scope": [
      "A Cα trace uses resolved core and Fc coordinates and interpolates the missing XTEN regions. Tyr stands in for sulfated Tyr. The 7KWO model is a separate reference.",
      "主文件为成熟片段 Cα 模型，按实体序列编号 A20–1965、V764–1646。实验核心与 Fc 提供坐标约束，XTEN 等缺口插值，硫酸化 Tyr 简化为 Tyr。另附 7KWO 原始实验参照。"
    ],
    "aliases": "",
    "sources": {
      "7KWO": "https://www.rcsb.org/structure/7KWO",
      "1E4K": "https://www.rcsb.org/structure/1E4K"
    },
    "views": [
      {
        "file": "07_BIVV001.pdb",
        "points": 2829,
        "gaps": 0,
        "chains": 2,
        "method": [
          "Coarse-grained refinement",
          "粗粒优化"
        ]
      },
      {
        "file": "07_BIVV001_7KWO.pdb",
        "points": 13469,
        "gaps": 12,
        "chains": 3,
        "method": [
          "Locally revised experimental coordinates",
          "实验坐标局部修订"
        ]
      }
    ],
    "background": [
      "Efanesoctocog alfa combines factor VIII with a von Willebrand factor fragment, Fc and flexible XTEN segments to extend replacement therapy in hemophilia A.",
      "Efanesoctocog alfa 将凝血因子 VIII、血管性血友病因子片段、Fc 和柔性 XTEN 片段组合起来，延长甲型血友病替代治疗的作用时间。"
    ],
    "limit": [
      "The two polymer entities in 7KWO lack coordinates at 1,933 of 3,611 positions. Several unresolved regions contribute to this count.",
      "7KWO 两个聚合物实体的 3,611 个位置中有 1,933 个缺少坐标，这些缺口分布在多个片段。"
    ],
    "check": [
      "Adjacent Cα sites along both reconstructed chains are 3.80–3.83 Å apart. This supports backbone continuity, while the positions of the flexible segments remain illustrative.",
      "补建的两条链上，相邻 Cα 间距为 3.80–3.83 Å，支持骨架连续性。柔性片段的具体空间路径仍为示意。"
    ],
    "ref": "https://doi.org/10.1182/blood.2020009197",
    "af3": [
      "AF3 cannot prescribe the interpolated Cα paths used to span unresolved regions of 7KWO. The flexible XTEN segments can occupy many volumes, and the resolved factor VIII core gives limited information about their conformational distribution.",
      "AF3 无法直接指定本模型跨越 7KWO 未解析区域的 Cα 插值路径。柔性 XTEN 片段可以占据不同空间，已解析的因子 VIII 核心对其构象分布提供的约束有限。"
    ]
  },
  {
    "id": "08",
    "folder": "08_SpyTag",
    "title": [
      "SpyTag–SpyCatcher ring",
      "SpyTag–SpyCatcher 多组分闭环"
    ],
    "group": [
      "Mixed or simplified model",
      "混合与简化"
    ],
    "category": [
      "Topology and assemblies",
      "拓扑与大组装"
    ],
    "question": [
      "Covalent topology",
      "共价拓扑"
    ],
    "scope": [
      "Two Lys31–Asp117 isopeptide bonds are retained. Two coarse linkers close the proposed assembly. The original interface is also available.",
      "保留 A–B、C–D 的两组 Lys31–Asp117 异肽键。用两条示意连接链 X/Y 分别跨接 A–D 和 C–B，形成闭环假说。另附原始界面。"
    ],
    "aliases": "",
    "sources": {
      "4MLI": "https://www.rcsb.org/structure/4MLI"
    },
    "views": [
      {
        "file": "08_SpyTag.pdb",
        "points": 1490,
        "gaps": 0,
        "chains": 6,
        "method": [
          "Restrained geometry refinement",
          "混合体系几何优化"
        ]
      },
      {
        "file": "08_SpyTag_4MLI.pdb",
        "points": 1698,
        "gaps": 0,
        "chains": 4,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      }
    ],
    "background": [
      "SpyTag and SpyCatcher create a spontaneous isopeptide linkage that can join protein modules covalently.",
      "SpyTag 和 SpyCatcher 能自发形成异肽键，可用于共价连接蛋白模块。"
    ],
    "limit": [
      "The public AlphaFold 3 input format cannot explicitly require a side-chain bond between the two partners while both retain polymer identities.",
      "在保留两条聚合物链身份的条件下，公开版 AlphaFold 3 的输入格式无法直接指定这条跨链侧链键。"
    ],
    "check": [
      "The two Lys31 NZ–Asp117 CG distances are 1.3475 and 1.3483 Å, compatible with the amide geometry at the 4MLI interface. The two bead linkers leave the overall ring shape uncertain.",
      "两处 Lys31 NZ 与 Asp117 CG 间距分别为 1.3475 和 1.3483 Å，符合 4MLI 界面异肽键的酰胺几何特征。两个连接段采用粗粒度表示，完整环形仍有不确定性。"
    ],
    "ref": "https://doi.org/10.1016/j.jmb.2013.10.021",
    "af3": [
      "Local AF3 cannot explicitly require the two Lys31–Asp117 isopeptide bonds while keeping SpyTag and SpyCatcher as polymer chains. The two coarse linkers closing the ring also require a representation outside the native input format.",
      "保留 SpyTag 和 SpyCatcher 的聚合物链身份时，本地 AF3 无法显式指定两条 Lys31–Asp117 异肽键。闭环所用的两条粗粒度连接链也超出了原生输入格式。"
    ]
  },
  {
    "id": "09",
    "folder": "09_Tirzepatide",
    "title": [
      "Tirzepatide · GIPR and GLP-1R",
      "替尔泊肽 · GIPR 与 GLP-1R"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Peptides and insulins",
      "多肽与胰岛素"
    ],
    "question": [
      "Conformational ensembles",
      "构象集合"
    ],
    "scope": [
      "The GIPR and GLP-1R models extend the peptide to amidated Ser39. The C20 diacid connects to Lys20 through two AEEA units and γ-glutamate.",
      "7RBT 为 GIPR 结合态，7RGP 为 GLP-1R 结合态，Lys20 双 AEEA–γGlu–C20 二酸，补肽尾至酰胺化 Ser39。X 链为计算生成的脂肪酸臂。按空间避碰选择初始构象，再进行分阶段约束优化。"
    ],
    "aliases": "",
    "sources": {
      "7RGP": "https://www.rcsb.org/structure/7RGP",
      "7RBT": "https://www.rcsb.org/structure/7RBT",
      "D11360": "https://www.kegg.jp/entry/D11360"
    },
    "views": [
      {
        "file": "09_Tirzepatide_7RBT.pdb",
        "label": [
          "7RBT · GIPR",
          "7RBT · GIPR"
        ],
        "points": 3424,
        "gaps": 1,
        "chains": 3,
        "method": [
          "MMFF94s",
          "MMFF94s"
        ]
      },
      {
        "file": "09_Tirzepatide_7RGP.pdb",
        "label": [
          "7RGP · GLP-1R",
          "7RGP · GLP-1R"
        ],
        "points": 3477,
        "gaps": 3,
        "chains": 3,
        "method": [
          "MMFF94s",
          "MMFF94s"
        ]
      }
    ],
    "background": [
      "Tirzepatide activates both GIPR and GLP-1R. The same lipidated peptide meets different receptor surfaces.",
      "替尔泊肽能激活 GIPR 和 GLP-1R，同一条脂化肽在两种受体上面对不同的表面环境。"
    ],
    "limit": [
      "The resolved cores in 7RBT and 7RGP leave a flexible C-terminal tail and much of the lipid arm unconstrained.",
      "7RBT 和 7RGP 显示了结合核心，柔性 C 端尾部及大部分脂链仍缺少坐标约束。"
    ],
    "check": [
      "The Lys20 NZ–arm C2 bond measures 1.35 Å in the GIPR model and 1.37 Å in the GLP-1R model. The consistent attachment permits a pose comparison, while receptor selectivity requires functional data.",
      "GIPR 和 GLP-1R 模型中 Lys20 NZ 与侧臂 C2 的键长分别为 1.35 和 1.37 Å。相同接点便于比较构象，受体选择性还要结合功能数据判断。"
    ],
    "ref": "https://doi.org/10.1073/pnas.2116506119",
    "af3": [
      "AlphaFold Server omits the Aib modification needed at positions 2 and 13 and lacks a custom Lys20 lipid attachment. Local AF3 can encode these features, while 7RBT and 7RGP leave the flexible tail and lipid poses underdetermined.",
      "AlphaFold Server 的修饰清单不含第 2、13 位的 Aib，也无法自定义 Lys20 上的脂化连接。本地 AF3 可描述这些特征，但 7RBT 和 7RGP 对柔性尾部及脂链姿态的约束仍有限。"
    ]
  },
  {
    "id": "10",
    "folder": "10_Retatrutide",
    "title": [
      "Retatrutide · Three receptors",
      "Retatrutide · 三种受体"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Peptides and insulins",
      "多肽与胰岛素"
    ],
    "question": [
      "Conformational ensembles",
      "构象集合"
    ],
    "scope": [
      "GLP-1R, GIPR and GCGR complexes retain 2ML13. A C20 diacid is attached at Lys17 via AEEA and γ-glutamate. The peptide ends at amidated Ser39.",
      "分别为 GLP-1R、GIPR、GCGR 结合态，保留 2ML13，Lys17 单 AEEA–γGlu–C20 二酸，补肽尾至酰胺化 Ser39。X 链为计算生成的脂肪酸臂。按空间避碰选择初始构象，再进行分阶段约束优化。"
    ],
    "aliases": "",
    "sources": {
      "8YW3": "https://www.rcsb.org/structure/8YW3",
      "8YW4": "https://www.rcsb.org/structure/8YW4",
      "8YW5": "https://www.rcsb.org/structure/8YW5",
      "D12430": "https://www.kegg.jp/entry/D12430"
    },
    "views": [
      {
        "file": "10_Retatrutide_8YW3.pdb",
        "label": [
          "8YW3 · GLP-1R",
          "8YW3 · GLP-1R"
        ],
        "points": 3508,
        "gaps": 2,
        "chains": 3,
        "method": [
          "MMFF94s",
          "MMFF94s"
        ]
      },
      {
        "file": "10_Retatrutide_8YW4.pdb",
        "label": [
          "8YW4 · GIPR",
          "8YW4 · GIPR"
        ],
        "points": 2772,
        "gaps": 3,
        "chains": 3,
        "method": [
          "MMFF94s",
          "MMFF94s"
        ]
      },
      {
        "file": "10_Retatrutide_8YW5.pdb",
        "label": [
          "8YW5 · GCGR",
          "8YW5 · GCGR"
        ],
        "points": 3421,
        "gaps": 2,
        "chains": 3,
        "method": [
          "MMFF94s",
          "MMFF94s"
        ]
      }
    ],
    "background": [
      "Retatrutide engages GLP-1R, GIPR and the glucagon receptor in separate binding events.",
      "Retatrutide 可分别激活 GLP-1R、GIPR 和胰高血糖素受体 GCGR。"
    ],
    "limit": [
      "The three deposits resolve different portions of the peptide. Inconsistent residue numbering would put the same chemical modification on different sites.",
      "三份实验结构解析出的肽段长度不同。若未对齐残基编号，同一个修饰就可能被接到不同位置。"
    ],
    "check": [
      "All three models attach the arm at Lys17. Its nearest heavy-atom distance to GLP-1R, GIPR and GCGR is 2.79, 3.20 and 2.98 Å respectively, a comparison of single poses with no potency ranking.",
      "三份模型都从 Lys17 接出侧臂，分别与 GLP-1R、GIPR 和 GCGR 的最近重原子距离为 2.79、3.20 和 2.98 Å。每种受体只取了一个构象，无法据此排列激动活性。"
    ],
    "ref": "https://doi.org/10.1038/s41421-024-00700-0",
    "af3": [
      "AlphaFold Server excludes Aib and 2ML from its modification list. Local AF3 can encode those residues and the Lys17 arm, but each receptor requires a separate binding model because 8YW3, 8YW4 and 8YW5 resolve different peptide segments.",
      "AlphaFold Server 的修饰清单不含 Aib 和 2ML。本地 AF3 可以描述这些残基和 Lys17 支链，但 8YW3、8YW4、8YW5 解析出的肽段不同，需要为三种受体分别建立结合模型。"
    ]
  },
  {
    "id": "11",
    "folder": "11_Icodec",
    "title": [
      "Insulin icodec",
      "Icodec · 周制剂胰岛素"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Peptides and insulins",
      "多肽与胰岛素"
    ],
    "question": [
      "Conformational ensembles",
      "构象集合"
    ],
    "scope": [
      "The model uses insulin A and B chains and adds a C20 diacid arm at LysB29 via two AEEA units and γ-glutamate. The arm has one modeled pose.",
      "取胰岛素 A/B 链，补 B29 Lys 双 AEEA–γGlu–C20 二酸。X 链为计算生成的脂肪酸臂。按空间避碰选择初始构象，再进行分阶段约束优化。"
    ],
    "aliases": "",
    "sources": {
      "8RRP": "https://www.rcsb.org/structure/8RRP",
      "D12358": "https://www.kegg.jp/entry/D12358"
    },
    "views": [
      {
        "file": "11_Icodec_8RRP.pdb",
        "points": 444,
        "gaps": 0,
        "chains": 3,
        "method": [
          "MMFF94s",
          "MMFF94s"
        ]
      }
    ],
    "background": [
      "Insulin icodec uses reversible albumin binding as part of its once-weekly basal insulin design.",
      "依柯胰岛素利用与白蛋白的可逆结合来延长作用时间，是每周一次的基础胰岛素。"
    ],
    "limit": [
      "8RRP describes B29 acylation, but the deposited coordinates leave the fatty acid arm unresolved. Albumin and the insulin receptor impose different binding environments.",
      "8RRP 的条目说明写明 B29 酰化，坐标中缺少脂肪酸臂。白蛋白与胰岛素受体又各自提供了不同的结合环境。"
    ],
    "check": [
      "The model retains three insulin disulfides and places the LysB29 NZ–arm C2 bond at 1.37 Å. It supports inspection of the tether, while albumin pocket selection remains open.",
      "模型保留胰岛素的 3 条二硫键，LysB29 NZ 与侧臂 C2 的键长为 1.37 Å。可以检查接点几何，白蛋白上的具体结合口袋仍待确定。"
    ],
    "ref": "https://doi.org/10.1021/acs.jmedchem.1c00257",
    "af3": [
      "AlphaFold Server cannot specify the C20 diacid and spacers attached to LysB29. Local AF3 can describe this chemistry, but 8RRP leaves the arm unresolved and cannot determine its orientations in albumin-bound and receptor-bound insulin.",
      "AlphaFold Server 无法指定 LysB29 上的 C20 二酸和间隔基团。本地 AF3 能描述这套化学结构，但 8RRP 未解析侧臂，无法据此确定胰岛素分别结合白蛋白和受体时的脂链方向。"
    ]
  },
  {
    "id": "12",
    "folder": "12_Degludec",
    "title": [
      "Insulin degludec · Multihexamers",
      "德谷胰岛素 · 多六聚体"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Peptides and insulins",
      "多肽与胰岛素"
    ],
    "question": [
      "Large assemblies",
      "超大体系"
    ],
    "scope": [
      "Three hexamers repeat along the 4AJX crystal axis. Only two resolved 16E arms per hexamer are included. The arrangement reflects the crystal lattice.",
      "沿 4AJX 晶胞 a 轴展开三个六聚体，18 对 A/B 链。每六聚体仅保留两个有实验坐标的 16E 侧臂，省去溶剂和离子。晶格重复为几何参照，未确定皮下聚集态。另附原始六聚体和 4AJZ 三聚体。"
    ],
    "aliases": "",
    "sources": {
      "4AJX": "https://www.rcsb.org/structure/4AJX",
      "4AJX+": "https://www.rcsb.org/structure/4AJX",
      "4AJZ+": "https://www.rcsb.org/structure/4AJZ"
    },
    "views": [
      {
        "file": "12_Degludec.pdb",
        "points": 7242,
        "gaps": 0,
        "chains": 42,
        "method": [
          "Restrained geometry refinement",
          "混合体系几何优化"
        ]
      },
      {
        "file": "12_Degludec_4AJX_bio1.pdb",
        "points": 5212,
        "gaps": 0,
        "chains": 39,
        "method": [
          "Locally revised experimental coordinates",
          "实验坐标局部修订"
        ]
      },
      {
        "file": "12_Degludec_4AJZ_bio1.pdb",
        "points": 1299,
        "gaps": 0,
        "chains": 15,
        "method": [
          "Connectivity or occupancy revision",
          "连接或占位修订"
        ]
      }
    ],
    "background": [
      "Insulin degludec can form chains of hexamers that contribute to slow release after subcutaneous injection.",
      "德谷胰岛素可以形成串联的多六聚体，有助于皮下注射后缓慢释放。"
    ],
    "limit": [
      "Ligands and zinc influence assembly. Crystal packing alone leaves the length distribution of the subcutaneous depot unknown.",
      "配体和锌离子会影响组装。晶体堆积方式无法给出皮下储库中多六聚体的长度分布。"
    ],
    "check": [
      "The 18 insulin molecules carry 54 disulfides, consistent with three per molecule. Only six acyl arms have coordinates in the repeat, which limits conclusions about contacts between hexamers.",
      "18 份胰岛素共保留 54 条二硫键，符合每份 3 条的计量。整个重复单元中只有 6 条酰基侧臂有坐标，六聚体之间的接触仍有缺失。"
    ],
    "ref": "https://doi.org/10.1021/bi3008609",
    "af3": [
      "AF3 can accept multiple insulin chains, but its inputs do not impose the 4AJX lattice translation used to repeat three hexamers. Only two acyl arms per hexamer have coordinates, leaving many possible contacts between neighboring hexamers.",
      "AF3 可以接收多条胰岛素链，但输入格式无法强制按 4AJX 的晶格平移关系重复排列三个六聚体。每个六聚体只有两条酰基侧臂有坐标，相邻六聚体间的接触仍有多种可能。"
    ]
  },
  {
    "id": "13",
    "folder": "13_Dulaglutide",
    "title": [
      "Dulaglutide · GLP-1–Fc",
      "度拉糖肽 · Dulaglutide"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Fusion proteins",
      "融合蛋白"
    ],
    "question": [
      "Spatial constraints",
      "空间约束"
    ],
    "scope": [
      "Two 275-residue chains carry GLP-1 analogs on glycine-rich linkers. Linker conformations and domain placement are modeled. Glycans are omitted.",
      "双 GLP-1 类似肽–Fc，含两条富 Gly 连接肽。每链 275 aa。保留序列，缺失区和结构域之间的摆放为计算假设，省略糖链。"
    ],
    "aliases": "dulaglutide / Trulicity / LY2189265",
    "sources": {
      "1E4K": "https://www.rcsb.org/structure/1E4K",
      "7KI0": "https://www.rcsb.org/structure/7KI0",
      "D09889": "https://www.kegg.jp/entry/D09889"
    },
    "views": [
      {
        "file": "13_Dulaglutide.pdb",
        "points": 4204,
        "gaps": 0,
        "chains": 2,
        "method": [
          "Amber ff14SB",
          "Amber ff14SB"
        ]
      }
    ],
    "background": [
      "Dulaglutide presents two GLP-1 analogs on an Fc dimer to prolong glucose-lowering activity.",
      "度拉糖肽把两条 GLP-1 类似肽接在 Fc 二聚体上，延长降糖作用。"
    ],
    "limit": [
      "The glycine-rich linkers allow many opening angles. A single GLP-1R complex cannot establish whether both arms can bind membrane receptors simultaneously.",
      "富甘氨酸连接肽允许两臂以不同角度张开。单个 GLP-1R 复合物无法确定两臂能否同时接触膜上受体。"
    ],
    "check": [
      "Two interchain disulfides hold the Fc together, while the two N-terminal Cα atoms are 159.6 Å apart in this open model. That value describes one linker arrangement and leaves receptor occupancy unresolved.",
      "两条链间二硫键维系 Fc 二聚体，在这个开放构象中两端首个 Cα 相距 159.6 Å。该距离取决于连接肽的摆放，双受体占位仍待验证。"
    ],
    "ref": "https://doi.org/10.2337/dc13-2761",
    "af3": [
      "AF3 can predict the GLP-1–Fc dimer, but the glycine-rich linkers permit many opening angles. The sequences alone cannot enforce this model’s 159.6 Å separation between N-terminal Cα atoms or establish simultaneous binding to two membrane receptors.",
      "AF3 可以预测 GLP-1–Fc 二聚体，但富甘氨酸连接肽允许两臂以不同角度张开。仅凭序列无法锁定该模型中两个 N 端 Cα 相距 159.6 Å 的构象，也无法确认两个膜受体能否同时结合。"
    ]
  },
  {
    "id": "14",
    "folder": "14_Efsitora",
    "title": [
      "Efsitora alfa · Insulin–Fc",
      "Efsitora alfa · 胰岛素–Fc"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Fusion proteins",
      "融合蛋白"
    ],
    "question": [
      "Spatial constraints",
      "空间约束"
    ],
    "scope": [
      "A 299-residue chain containing insulin B, linker, insulin A and Fc forms a homodimer. Domain orientations are modeled and glycans omitted.",
      "单链胰岛素 B 段、连接肽、A 段和 Fc 的同源二聚体。每链 299 aa。保留序列，缺失区和结构域之间的摆放为计算假设，省略糖链。"
    ],
    "aliases": "insulin efsitora / efsitora / LY3209590 / Onswik",
    "sources": {
      "1E4K": "https://www.rcsb.org/structure/1E4K",
      "8RRP": "https://www.rcsb.org/structure/8RRP",
      "D13028": "https://www.kegg.jp/entry/D13028"
    },
    "views": [
      {
        "file": "14_Efsitora.pdb",
        "points": 4500,
        "gaps": 0,
        "chains": 2,
        "method": [
          "Amber ff14SB",
          "Amber ff14SB"
        ]
      }
    ],
    "background": [
      "Insulin efsitora alfa is a basal insulin fusion designed for weekly dosing.",
      "Efsitora alfa 是一种按每周给药目标设计的基础胰岛素融合蛋白。"
    ],
    "limit": [
      "Joining the insulin B and A segments into one chain and tethering it to Fc changes the accessible orientations relative to a free insulin template.",
      "将胰岛素 B 段和 A 段连成单链，再接入 Fc，会改变它相对游离胰岛素模板可采取的方向。"
    ],
    "check": [
      "The two N-terminal Cα atoms are separated by 92.7 Å, and two hinge disulfides connect the Fc chains. This defines one bivalent geometry, with receptor engagement still to be tested.",
      "两条链首个 Cα 相距 92.7 Å，Fc 铰链由两条链间二硫键相连。这是一种可供检查的二价布局，结合受体时的姿态仍需验证。"
    ],
    "ref": "https://doi.org/10.1111/dom.14956",
    "af3": [
      "AF3 accepts the two 299-residue chains, but linking insulin B to A and then to Fc changes the domain geometry. The isolated insulin template cannot specify this model’s 92.7 Å separation between the two N-terminal Cα atoms.",
      "AF3 可接收两条各含 299 个残基的链，但将胰岛素 B 段、A 段和 Fc 串联会改变结构域布局。游离胰岛素模板无法指定本模型两个 N 端 Cα 相距 92.7 Å 的排列。"
    ]
  },
  {
    "id": "15",
    "folder": "15_Romiplostim",
    "title": [
      "Romiplostim · Four peptide modules",
      "Romiplostim · 四个肽结合模块"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Fusion proteins",
      "融合蛋白"
    ],
    "question": [
      "Spatial constraints",
      "空间约束"
    ],
    "scope": [
      "Each 269-residue Fc fusion chain bears two thrombopoietin mimetics. The model uses one open arrangement of the flexible tails.",
      "Fc 两条链各含两份 TPO 模拟肽，尾部取一组开放构象。每链 269 aa。保留序列，缺失区和结构域之间的摆放为计算假设，省略糖链。"
    ],
    "aliases": "romiplostim / Nplate / AMG 531 / AMG531 / AMG-531",
    "sources": {
      "1E4K": "https://www.rcsb.org/structure/1E4K",
      "CHEMBL1201832": "https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL1201832"
    },
    "views": [
      {
        "file": "15_Romiplostim.pdb",
        "points": 4164,
        "gaps": 0,
        "chains": 2,
        "method": [
          "Amber ff14SB",
          "Amber ff14SB"
        ]
      }
    ],
    "background": [
      "Romiplostim stimulates platelet production by activating the thrombopoietin receptor MPL.",
      "罗普司亭通过激活血小板生成素受体 MPL，促进血小板生成。"
    ],
    "limit": [
      "Two tandem mimetic peptides on each Fc chain create four potential binding modules. Competition for space between receptor ectodomains can limit simultaneous binding.",
      "每条 Fc 链末端串联两份模拟肽，共有 4 个潜在结合模块。受体胞外域之间的空间竞争会限制同时结合的数量。"
    ],
    "check": [
      "The Fc chains retain two hinge disulfides and the terminal Cα atoms of the two tails are 37.1 Å apart. Occupancy of all four modules would require explicit MPL interfaces.",
      "Fc 两条链保留两对铰链二硫键，两条尾部的末端 Cα 相距 37.1 Å。判断 4 个模块能否同时被占据，还需加入 MPL 的结合界面。"
    ],
    "ref": "https://doi.org/10.2147/dddt.s299591",
    "af3": [
      "AF3 can model the Fc fusion sequence, but four thrombopoietin mimetics on flexible tails permit multiple arrangements. The sequence specifies module count and leaves both the selected open pose and the number of simultaneously bound MPL receptors uncertain.",
      "AF3 可以处理 Fc 融合序列，但柔性尾部的 4 个血小板生成素模拟肽有多种排列方式。序列给出了模块数，无法唯一确定这里的开放构象和可同时结合的 MPL 受体数。"
    ]
  },
  {
    "id": "16",
    "folder": "16_Icotrokinra",
    "title": [
      "Icotrokinra · Free macrocycle",
      "Icotrokinra · 游离大环肽"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Specialized peptides",
      "特殊多肽"
    ],
    "question": [
      "Covalent topology",
      "共价拓扑"
    ],
    "scope": [
      "A single RDKit conformer contains an intramolecular disulfide. See the SDF for bond orders and stereochemistry. The IL-23R binding pose remains open.",
      "Icotrokinra 游离大环肽，含分子内二硫键。未确定 IL-23R 结合姿势。RDKit ETKDG 单构象，分子式 C90H120N20O22S2。键级和立体标记见 SDF。"
    ],
    "aliases": "icotrokinra / Icotyde / JNJ-2113 / JNJ-77242113 / PN-235",
    "sources": {
      "PubChem:162462321": "https://pubchem.ncbi.nlm.nih.gov/compound/162462321"
    },
    "views": [
      {
        "file": "16_Icotrokinra.pdb",
        "points": 134,
        "gaps": 0,
        "chains": 1,
        "method": [
          "MMFF94s",
          "MMFF94s"
        ]
      }
    ],
    "background": [
      "Icotrokinra is an oral macrocyclic peptide that targets IL-23R to inhibit IL-23 signaling.",
      "Icotrokinra 是一种靶向 IL-23R、抑制 IL-23 信号的口服大环肽。"
    ],
    "limit": [
      "An ordinary amino acid sequence omits noncanonical groups and stereochemical details. Even a complete chemical graph leaves the receptor-bound conformation open.",
      "普通氨基酸序列会遗漏非天然基团和立体化学细节。即使给出完整化学结构，受体结合态仍有多种可能。"
    ],
    "check": [
      "The modeled S–S distance is 2.06 Å and the 134 heavy atoms match the count from C₉₀H₁₂₀N₂₀O₂₂S₂. This checks ring closure and composition, while IL-23R contacts remain untested.",
      "模型的硫硫间距为 2.06 Å，134 个重原子与分子式 C₉₀H₁₂₀N₂₀O₂₂S₂ 相符。这两项可以核查成环和组成，与 IL-23R 的接触仍待验证。"
    ],
    "ref": "https://doi.org/10.1038/s41598-024-67371-5",
    "af3": [
      "AlphaFold Server cannot accept this custom macrocycle as a ligand. Local AF3 can encode its stereochemistry and internal disulfide in one chemical component, but the graph alone cannot identify the free conformer shown here or its IL-23R binding pose.",
      "AlphaFold Server 无法接收这一自定义大环配体。本地 AF3 可将立体化学和分子内二硫键写入一个化学组分，但仅凭分子图无法唯一确定图中的游离构象或与 IL-23R 的结合姿势。"
    ]
  },
  {
    "id": "17",
    "folder": "17_Sacituzumab-Govitecan",
    "title": [
      "Sacituzumab govitecan · TROP2",
      "Sacituzumab govitecan · TROP-2"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Conjugates",
      "偶联药物"
    ],
    "question": [
      "Composition",
      "组成异质性"
    ],
    "scope": [
      "A TROP2 ectodomain dimer accompanies the reconstructed antibody. Eight cysteines carry CL2A–SN38 groups. Payload poses and new stereocenters are illustrative.",
      "H/L 与 K/M 分别为两臂。E/F 为 TROP2 胞外二聚体。链间二硫键还原后接入八份 CL2A–SN38，DAR8。载荷 P 起按字母顺序对应 H224, H230, H233, L214, K224, K230, K233, M214。新增立体中心与载荷构象仅作示例。抗体按序列重建，未加 Fc 糖链。"
    ],
    "aliases": "sacituzumab govitecan / Trodelvy / IMMU-132",
    "sources": {
      "1HZH": "https://www.rcsb.org/structure/1HZH",
      "9PI9": "https://www.rcsb.org/structure/9PI9",
      "PubChem:179459401": "https://pubchem.ncbi.nlm.nih.gov/compound/179459401",
      "CHEMBL3707405": "https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL3707405"
    },
    "views": [
      {
        "file": "17_Sacituzumab-Govitecan.pdb",
        "points": 14844,
        "gaps": 0,
        "chains": 14,
        "method": [
          "Restrained geometry refinement",
          "混合体系几何优化"
        ]
      }
    ],
    "background": [
      "Sacituzumab govitecan targets TROP2 to deliver SN-38, a topoisomerase I inhibitor.",
      "戈沙妥珠单抗靶向 TROP2，将拓扑异构酶 I 抑制剂 SN-38 递送至靶细胞。"
    ],
    "limit": [
      "9PI9 contains two Fab fragments on a TROP2 dimer. Whether a single loaded IgG can supply both arms depends on hinge reach and flexibility.",
      "9PI9 显示两个 Fab 结合在一个 TROP2 二聚体上。一个带载荷的 IgG 能否贡献这两只臂，取决于铰链的长度和柔性。"
    ],
    "check": [
      "In this model H/L contacts TROP2 at 2.62 Å, whereas K/M remains at least 67.7 Å away. The structure supports a one-arm binding scenario and leaves bivalent engagement open.",
      "模型中 H/L 臂与 TROP2 最近相距 2.62 Å，K/M 臂距抗原至少 67.7 Å。该构象支持单臂结合的情形，双臂能否同时结合仍待验证。"
    ],
    "ref": "https://doi.org/10.1016/j.str.2025.11.002",
    "af3": [
      "AlphaFold Server cannot attach eight CL2A–SN-38 groups to selected cysteines. Local AF3 can represent the attachments, but the two Fabs in 9PI9 lack a common Fc, leaving the single-arm binding arrangement shown here uncertain.",
      "AlphaFold Server 无法将 8 个 CL2A–SN-38 基团接到选定的半胱氨酸上。本地 AF3 可描述这些接点，但 9PI9 的两个 Fab 缺少共同的 Fc，无法据此唯一确定图中的单臂结合姿态。"
    ]
  },
  {
    "id": "18",
    "folder": "18_Del-desiran",
    "title": [
      "Del-desiran · AOC 1001",
      "Del-desiran · AOC 1001"
    ],
    "group": [
      "Mixed or simplified model",
      "混合与简化"
    ],
    "category": [
      "Conjugates",
      "偶联药物"
    ],
    "question": [
      "Composition",
      "组成异质性"
    ],
    "scope": [
      "An 18/21-nt duplex is tethered to an antibody through a bead linker. The strand register, attachment site and ratio are hypotheses. Some bases remain unpaired.",
      "按 ChEMBL 文本序列建 18/21 nt 双链，糖修饰和连接臂化学未指定。按向导链第 3 位起排布，部分碱基不互补。抗体加一份 RNA，L 链 Lys 与乘客链 3′ 端之间使用连接珠示意，位点与比例为假设。由 1RNA 螺旋步长构造。未加入反离子。修饰见 sequence.txt。"
    ],
    "aliases": "delpacibart / del-desiran / AOC 1001 / AOC1001 / AOC-1001",
    "sources": {
      "1RNA": "https://www.rcsb.org/structure/1RNA",
      "CHEMBL5314669": "https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL5314669",
      "1HZH": "https://www.rcsb.org/structure/1HZH",
      "CHEMBL5314668": "https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL5314668"
    },
    "views": [
      {
        "file": "18_Del-desiran.pdb",
        "points": 10994,
        "gaps": 0,
        "chains": 7,
        "method": [
          "Restrained geometry refinement",
          "混合体系几何优化"
        ]
      },
      {
        "file": "18_Del-desiran_scaffold.pdb",
        "points": 10168,
        "gaps": 0,
        "chains": 4,
        "method": [
          "Restrained geometry refinement",
          "混合体系几何优化"
        ]
      }
    ],
    "background": [
      "Del-desiran uses an anti-TfR1 antibody to deliver an RNA duplex targeting DMPK in myotonic dystrophy type 1.",
      "Del-desiran 利用抗 TfR1 抗体递送靶向 DMPK 的双链 RNA，用于 1 型强直性肌营养不良的治疗研究。"
    ],
    "limit": [
      "The antibody and RNA sequences alone leave the attachment chemistry, drug loading and duplex register uncertain. TfR1 recognition and intracellular RNA targeting occur in different settings.",
      "仅凭抗体与 RNA 序列难以确定偶联化学、载量和双链配对位置。识别 TfR1 与靶向细胞内 RNA 还发生在不同环境中。"
    ],
    "check": [
      "The closest RNA and antibody atoms are 9.0 Å apart with the five-bead tether in place. This separates the two components in the chosen pose, while TfR1 access and the partially paired duplex need independent checks.",
      "在 5 个连接珠的设定下，RNA 与抗体最近的原子相距 9.0 Å，这一姿态给两个组分留出了间隔。TfR1 能否接近抗体以及局部未配对的双链仍需核查。"
    ],
    "ref": "https://doi.org/10.1056/nejmoa2407326",
    "af3": [
      "AF3 accepts antibody and RNA sequences, but they leave the conjugation site, duplex register and loading ratio ambiguous. The five-bead bridge from a light-chain lysine to the passenger strand also lacks a native AF3 representation.",
      "AF3 可接收抗体和 RNA 序列，但这些序列无法确定偶联位点、双链配对位置和载量。连接轻链赖氨酸与乘客链的 5 个示意珠也缺少 AF3 原生表示。"
    ]
  },
  {
    "id": "19",
    "folder": "19_Inclisiran",
    "title": [
      "Inclisiran · GalNAc–siRNA",
      "Inclisiran · GalNAc–siRNA"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "siRNA and nucleic acids",
      "siRNA 与核酸"
    ],
    "question": [
      "Spatial constraints",
      "空间约束"
    ],
    "scope": [
      "A 21/23-nt duplex carries triantennary GalNAc on the 3′ end of the sense strand. A separate ASGPR model aligns one sugar branch to 9G76.",
      "21/23 nt 双链，S 链 3′ 端连接三价 GalNAc，另附 ASGPR 单分支叠合假说。以 X 链 C47 所在糖环为参照，近似叠合至 9G76 的 NGA。未进行多价对接。由 1RNA 螺旋步长构造。硫代位点采用单一示意方向，未加入反离子。修饰见 sequence.txt。"
    ],
    "aliases": "inclisiran / Leqvio",
    "sources": {
      "1RNA": "https://www.rcsb.org/structure/1RNA",
      "LEQVIO": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6fc0afca-4513-4c35-b594-6544aee29a44",
      "9G76": "https://www.rcsb.org/structure/9G76"
    },
    "views": [
      {
        "file": "19_Inclisiran.pdb",
        "points": 1082,
        "gaps": 0,
        "chains": 3,
        "method": [
          "Nucleic acid refinement",
          "核酸几何优化"
        ]
      },
      {
        "file": "19_Inclisiran_ASGPR.pdb",
        "points": 2162,
        "gaps": 0,
        "chains": 4,
        "method": [
          "Nucleic acid refinement",
          "核酸几何优化"
        ]
      }
    ],
    "background": [
      "Inclisiran lowers LDL cholesterol by silencing hepatic PCSK9. Its GalNAc groups target the hepatocyte receptor ASGPR.",
      "英克司兰通过沉默肝脏 PCSK9 降低 LDL 胆固醇，GalNAc 基团负责识别肝细胞受体 ASGPR。"
    ],
    "limit": [
      "The 9G76 sugar-binding pocket anchors one branch. Three-way occupancy depends on the spacing and orientation of additional receptor domains.",
      "9G76 的糖结合口袋能定位一个分支。三个分支能否同时结合，取决于其余受体识别域的间距与朝向。"
    ],
    "check": [
      "The sense-strand O3′–P2 bond measures 1.60 Å in the free model, consistent with a phosphate linkage. The receptor view tests only one sugar alignment and leaves avidity unmeasured.",
      "游离模型中正义链 O3′ 与 P2 相距 1.60 Å，符合磷酸酯键的几何特征。受体模型仅考察一个糖头的叠合，多价结合强度仍需测量。"
    ],
    "ref": "https://doi.org/10.3389/fphar.2023.1260921",
    "af3": [
      "AlphaFold Server cannot specify this custom triantennary GalNAc linkage to the sense strand. Local AF3 can encode the ligand attachment, but aligning one branch to 9G76 leaves the number and orientation of additional ASGPR domains uncertain.",
      "AlphaFold Server 无法自定义正义链上的三分支 GalNAc 连接。本地 AF3 可以描述这条配体连接，但仅将一个糖头叠合到 9G76，无法确定其余 ASGPR 识别域的数量与方向。"
    ]
  },
  {
    "id": "20",
    "folder": "20_Lu-PSMA617",
    "title": [
      "¹⁷⁷Lu–PSMA-617",
      "Lu-177–PSMA-617 · 放射配体"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Conjugates",
      "偶联药物"
    ],
    "question": [
      "Covalent topology",
      "共价拓扑"
    ],
    "scope": [
      "A PSMA-binding head is retained. Four nitrogen and four oxygen distances constrain Lu coordination. The PDB element field records Lu, leaving isotope identity in the annotation.",
      "保留 PSMA 结合头。A807 为 QYF，在螯合端按四 N、四 O 距离约束加入 Lu（Z 链），配位仅为几何假设。177 为同位素标签，PDB 元素列记 Lu。"
    ],
    "aliases": "",
    "sources": {
      "8BOW": "https://www.rcsb.org/structure/8BOW",
      "PLUVICTO": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=14908037-2892-4d98-a053-253ce35afb1a"
    },
    "views": [
      {
        "file": "20_Lu-PSMA617.pdb",
        "points": 5837,
        "gaps": 1,
        "chains": 7,
        "method": [
          "MMFF94s",
          "MMFF94s"
        ]
      }
    ],
    "background": [
      "¹⁷⁷Lu–PSMA-617 directs a beta-emitting radionuclide to PSMA-expressing prostate cancer cells.",
      "¹⁷⁷Lu–PSMA-617 将发射 β 射线的核素递送至表达 PSMA 的前列腺癌细胞。"
    ],
    "limit": [
      "The inhibitor in 8BOW lacks Lu coordinates. Adding an ion requires a choice of donor atoms and coordination geometry at the DOTA end.",
      "8BOW 中的抑制剂缺少 Lu 坐标，加入金属离子需要确定 DOTA 端的配位原子和配位几何。"
    ],
    "check": [
      "The four modeled Lu–O distances are about 2.35 Å and the four Lu–N distances about 2.57 Å. They reproduce the imposed restraints, leaving metal-binding energetics and dosimetry untested.",
      "模型中 4 条 Lu–O 距离约 2.35 Å，4 条 Lu–N 距离约 2.57 Å。结果符合施加的几何约束，金属结合能和辐射剂量仍需独立评估。"
    ],
    "ref": "https://doi.org/10.1056/nejmoa2107322",
    "af3": [
      "AF3 can receive ligand and ion descriptions, but its input lacks explicit distance restraints for four Lu–N and four Lu–O contacts. The inhibitor in 8BOW lacks Lu coordinates, so the illustrated coordination geometry requires additional assumptions.",
      "AF3 可接收配体和离子信息，但输入格式无法显式约束 4 条 Lu–N 和 4 条 Lu–O 的配位距离。8BOW 中的抑制剂缺少 Lu 坐标，图中的配位几何还需额外假设。"
    ]
  },
  {
    "id": "21",
    "folder": "21_Certolizumab",
    "title": [
      "Certolizumab pegol · TNF",
      "Certolizumab pegol · TNF"
    ],
    "group": [
      "Mixed or simplified model",
      "混合与简化"
    ],
    "category": [
      "Polymers and glycans",
      "聚合物与糖链"
    ],
    "question": [
      "Conformational ensembles",
      "构象集合"
    ],
    "scope": [
      "A Fab binds a TNF trimer. Three beads approximate the missing hinge and branch point, with two PEG arms of about 20 kDa each.",
      "H/L 为 Fab，E/F/G 为 TNF。X 三个珠近似缺失铰链与分叉点，P/Q 各约 20 kDa PEG。每个 PEG 珠代表一个乙二醇重复单元。柔性链以随机游走初始化。"
    ],
    "aliases": "",
    "sources": {
      "5WUX": "https://www.rcsb.org/structure/5WUX",
      "CIMZIA": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b4c2c9dc-a0bb-4d64-a667-a67ebe88392d"
    },
    "views": [
      {
        "file": "21_Certolizumab.pdb",
        "points": 7698,
        "gaps": 0,
        "chains": 8,
        "method": [
          "Restrained geometry refinement",
          "混合体系几何优化"
        ]
      }
    ],
    "background": [
      "Certolizumab pegol neutralizes TNF through a Fab fragment. A branched PEG prolongs systemic exposure.",
      "培塞利珠单抗通过 Fab 片段中和 TNF，分支 PEG 用于延长体内暴露。"
    ],
    "limit": [
      "5WUX defines a Fab–TNF interface. The missing hinge and motion of two long PEG arms leave the space available to adjacent Fabs uncertain.",
      "5WUX 给出了 Fab 与 TNF 的界面。缺失的铰链和两条长 PEG 臂的运动使相邻 Fab 可占据的空间难以确定。"
    ],
    "check": [
      "Both arms contain 455 repeat beads, yet their end-to-end spans are 107 and 62 Å in this pose. The difference illustrates how equal polymer masses can occupy different regions, with shielding frequency still unknown.",
      "两条臂各有 455 个重复单元珠，在这个构象中首尾间距分别为 107 和 62 Å。相同质量的链可以占据不同区域，遮挡邻近界面的频率仍需采样。"
    ],
    "ref": "https://doi.org/10.3390/ijms18010228",
    "af3": [
      "The 5WUX structure anchors the Fab–TNF interface. AF3 cannot directly prescribe the three-bead hinge and branch point or the two 455-bead PEG paths, whose different spans affect the space available to adjacent Fabs.",
      "5WUX 为 Fab 与 TNF 的结合界面提供参照。AF3 无法直接指定由 3 个珠子近似的铰链与分叉点，以及各含 455 个珠子的两条 PEG 路径。两臂跨度会影响相邻 Fab 可占据的空间。"
    ]
  },
  {
    "id": "22",
    "folder": "22_Pegfilgrastim",
    "title": [
      "Pegfilgrastim · G-CSF",
      "Pegfilgrastim · G-CSF"
    ],
    "group": [
      "Mixed or simplified model",
      "混合与简化"
    ],
    "category": [
      "Polymers and glycans",
      "聚合物与糖链"
    ],
    "question": [
      "Conformational ensembles",
      "构象集合"
    ],
    "scope": [
      "A 20 kDa PEG chain is tethered to the N terminus of G-CSF. One receptor domain is retained. Each bead stands for one ethylene glycol unit.",
      "N 端 20 kDa PEG 的 G-CSF。保留一个受体域。每个 PEG 珠代表一个乙二醇重复单元。柔性链以随机游走初始化。"
    ],
    "aliases": "pegfilgrastim / Neulasta",
    "sources": {
      "2D9Q+": "https://www.rcsb.org/structure/2D9Q",
      "D06889": "https://www.kegg.jp/entry/D06889"
    },
    "views": [
      {
        "file": "22_Pegfilgrastim.pdb",
        "points": 4152,
        "gaps": 0,
        "chains": 3,
        "method": [
          "Restrained geometry refinement",
          "混合体系几何优化"
        ]
      }
    ],
    "background": [
      "Pegfilgrastim extends G-CSF exposure to support neutrophil recovery after chemotherapy.",
      "聚乙二醇非格司亭延长 G-CSF 的体内暴露，帮助化疗后中性粒细胞恢复。"
    ],
    "limit": [
      "A defined N-terminal attachment fixes one end of the PEG. Its remaining segments can sweep across different areas of the G-CSF receptor interface.",
      "N 端接点只能固定 PEG 的一端，其余链段可以扫过 G-CSF 受体界面的不同区域。"
    ],
    "check": [
      "The 455 repeat beads span 65 Å from first to last. The nearest bead center is 8.36 Å from the retained receptor domain in this snapshot, so estimating coverage requires additional poses.",
      "455 个重复单元珠首尾相距 65 Å，该构象中最近的珠心距保留的受体域 8.36 Å。判断受体界面被遮挡的频率还需考察更多构象。"
    ],
    "ref": "https://doi.org/10.1007/s40259-015-0127-4",
    "af3": [
      "Local AF3 can represent a defined ligand attachment at the G-CSF N terminus. Its native input cannot prescribe this 455-bead PEG trajectory, and the fixed attachment site alone cannot determine how often PEG covers the receptor interface.",
      "本地 AF3 能指定 G-CSF 的 N 端与化学结构明确的配体相连，但原生输入无法指定这里 455 个 PEG 珠的空间路径。固定接点也无法确定 PEG 遮挡受体界面的频率。"
    ]
  },
  {
    "id": "23",
    "folder": "23_Pegaspargase",
    "title": [
      "Pegaspargase · Enzyme tetramer",
      "Pegaspargase · 四聚体酶"
    ],
    "group": [
      "Mixed or simplified model",
      "混合与简化"
    ],
    "category": [
      "Polymers and glycans",
      "聚合物与糖链"
    ],
    "question": [
      "Large assemblies",
      "超大体系"
    ],
    "scope": [
      "The tetramer has 18 illustrative Lys attachment sites on each subunit, giving 72 PEG arms. Each run of 114 beads in chain P represents one arm.",
      "大肠杆菌天冬酰胺酶四聚体，每条链选 18 个 Lys，共 72 条约 5 kDa PEG。共用 P 链编号，每 114 珠为一臂。每个 PEG 珠代表一个乙二醇重复单元。柔性链以随机游走初始化。"
    ],
    "aliases": "pegaspargase / Oncaspar",
    "sources": {
      "3ECA+": "https://www.rcsb.org/structure/3ECA",
      "ONCASPAR": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ac7b6a6f-6ddb-48c6-8088-d8a8e3fea6ce"
    },
    "views": [
      {
        "file": "23_Pegaspargase.pdb",
        "points": 17932,
        "gaps": 0,
        "chains": 5,
        "method": [
          "Restrained geometry refinement",
          "混合体系几何优化"
        ]
      }
    ],
    "background": [
      "Pegaspargase depletes asparagine in the treatment of acute lymphoblastic leukemia. Many PEG chains surround the enzyme tetramer.",
      "培门冬酶通过消耗天冬酰胺治疗急性淋巴细胞白血病，多条 PEG 链包围酶四聚体。"
    ],
    "limit": [
      "The product label gives approximately 69–82 PEG chains per tetramer. It leaves the particular occupied lysines and their distribution across subunits open.",
      "说明书给出每个四聚体约 69–82 条 PEG，具体修饰哪些赖氨酸、如何分配到各亚基仍有多种可能。"
    ],
    "check": [
      "The selected 72 arms fall within that range and account for all 8,208 repeat beads. Equal loading across the four subunits is an assumption that affects predicted access to the enzyme surface.",
      "72 条臂落在说明书范围内，合计 8,208 个重复单元珠。四个亚基平均分配的假设会影响对酶表面可及性的判断。"
    ],
    "ref": "https://doi.org/10.1007/s40265-019-01120-1",
    "af3": [
      "AF3 can model the asparaginase tetramer. The product’s range of 69–82 PEG chains leaves the 72 chosen sites undetermined, and AF3 has no native input for the 8,208 beads that represent those chains here.",
      "AF3 可以建模天冬酰胺酶四聚体。制剂中每个四聚体连接约 69–82 条 PEG，这一范围无法确定模型选取的 72 个接点，AF3 也没有原生输入项来表示这 8,208 个聚合物珠。"
    ]
  },
  {
    "id": "24",
    "folder": "24_Pegvisomant",
    "title": [
      "Pegvisomant · Growth hormone analog",
      "Pegvisomant · 生长激素类似物"
    ],
    "group": [
      "Mixed or simplified model",
      "混合与简化"
    ],
    "category": [
      "Polymers and glycans",
      "聚合物与糖链"
    ],
    "question": [
      "Composition",
      "组成异质性"
    ],
    "scope": [
      "The growth hormone sequence follows D05394 with one receptor copy. Five modeled PEG chains occupy Lys38, Lys115, Lys140, Lys145 and Lys158.",
      "按 D05394 置换 GH 序列，保留一份受体。5 × 5 kDa PEG，示例 Lys 位点 38, 140, 145, 115, 158。每个 PEG 珠代表一个乙二醇重复单元。柔性链以随机游走初始化。"
    ],
    "aliases": "pegvisomant / Somavert",
    "sources": {
      "3HHR": "https://www.rcsb.org/structure/3HHR",
      "D05394": "https://www.kegg.jp/entry/D05394"
    },
    "views": [
      {
        "file": "24_Pegvisomant.pdb",
        "points": 3780,
        "gaps": 0,
        "chains": 7,
        "method": [
          "Restrained geometry refinement",
          "混合体系几何优化"
        ]
      }
    ],
    "background": [
      "Pegvisomant antagonizes the growth hormone receptor to reduce excess IGF-1 in acromegaly.",
      "培维索孟通过拮抗生长激素受体，降低肢端肥大症患者过高的 IGF-1 水平。"
    ],
    "limit": [
      "The product contains several mass classes. The native hormone complex in 3HHR cannot specify which lysines carry PEG on an individual antagonist molecule.",
      "制剂含多个分子量组分，3HHR 中天然激素与受体的复合物无法确定单个拮抗剂分子的 PEG 修饰位点。"
    ],
    "check": [
      "The PEG arm at Lys38 comes within 4.9 Å of the receptor, while the other four arms stay more than 19 Å away by bead-center distance. Linker motion can change this ordering.",
      "按珠心与受体原子的最近距离计算，Lys38 上的 PEG 臂可接近至 4.9 Å，其余 4 臂均超过 19 Å。链段运动可能改变这一顺序。"
    ],
    "ref": "https://doi.org/10.1007/s40618-017-0614-1",
    "af3": [
      "AF3 cannot infer which five lysines carry PEG from a product mass class. The growth hormone template 3HHR leaves the antagonist’s attachment pattern open, and the five coarse polymer paths here require additional modeling.",
      "AF3 无法根据制剂的分子量组分推断哪 5 个赖氨酸带有 PEG。生长激素模板 3HHR 未给出该拮抗剂的修饰分布，图中 5 条粗粒度聚合物的路径也需另行建模。"
    ]
  },
  {
    "id": "25",
    "folder": "25_Darbepoetin",
    "title": [
      "Darbepoetin alfa · EPO glycans",
      "Darbepoetin alfa · EPO 糖型"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Polymers and glycans",
      "聚合物与糖链"
    ],
    "question": [
      "Composition",
      "组成异质性"
    ],
    "scope": [
      "The erythropoietin variant binds two receptor chains. Man3GlcNAc2 cores occupy Asn24, 30, 38, 83 and 88. Outer branches, sialic acids and O-glycans are omitted.",
      "A 为促红素变体，B/C 为受体。D–H 分别在 N24、N30、N38、N83、N88 放置 Man3GlcNAc2 核心，外枝、唾液酸和 O 糖省略。"
    ],
    "aliases": "darbepoetin / Aranesp",
    "sources": {
      "1EER": "https://www.rcsb.org/structure/1EER",
      "1E4K": "https://www.rcsb.org/structure/1E4K",
      "CHEMBL1201566": "https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL1201566"
    },
    "views": [
      {
        "file": "25_Darbepoetin.pdb",
        "points": 4910,
        "gaps": 0,
        "chains": 8,
        "method": [
          "Restrained geometry refinement",
          "混合体系几何优化"
        ]
      }
    ],
    "background": [
      "Darbepoetin alfa extends erythropoietin exposure through additional glycosylation and stimulates red blood cell production.",
      "达依泊汀 α 通过增加糖基化延长促红素的体内暴露，促进红细胞生成。"
    ],
    "limit": [
      "The EPO–receptor structure 1EER constrains the protein interface. Glycan branching and sialylation vary across molecules at each site.",
      "1EER 提供促红素与受体的蛋白界面，各位点的糖链分支和唾液酸修饰则会随分子而变化。"
    ],
    "check": [
      "The five Asn–GlcNAc links measure 1.45–1.46 Å. The core at Asn24 comes within 2.61 Å of a receptor chain, and adding outer branches could change the contact surface.",
      "5 条 Asn 与 GlcNAc 之间的键长为 1.45–1.46 Å。Asn24 的核心糖与受体链最近相距 2.61 Å，补入外侧分支可能改变接触面。"
    ],
    "ref": "https://doi.org/10.1371/journal.pone.0231830",
    "af3": [
      "Local AF3 can encode each glycan and its Asn linkage. The EPO sequence and 1EER interface cannot establish the five specific glycan poses shown here or the extent of branching and sialylation in a production lot.",
      "本地 AF3 能描述每条糖链及其与 Asn 的连接。EPO 序列和 1EER 界面无法确定图中 5 条糖链的具体姿态，也无法给出实际批次的分支及唾液酸化程度。"
    ]
  },
  {
    "id": "26",
    "folder": "26_Avalglucosidase",
    "title": [
      "Avalglucosidase alfa · Multivalent M6P",
      "Avalglucosidase alfa · 多价 M6P"
    ],
    "group": [
      "Mixed or simplified model",
      "混合与简化"
    ],
    "category": [
      "Polymers and glycans",
      "聚合物与糖链"
    ],
    "question": [
      "Composition",
      "组成异质性"
    ],
    "scope": [
      "Five visible glycans carry illustrative branches with ten terminal M6P beads. The Asn882–NAG1013 link is restored. Other modifications are omitted.",
      "GAA 的 5 个可见糖链（B–F）各示意一份双 M6P 枝臂，末端 M6P 珠共 10 个。位置和数目为假设，省略其余修饰。另恢复 A 链 Asn882 与 NAG1013 的连接。"
    ],
    "aliases": "avalglucosidase / Nexviazyme",
    "sources": {
      "5KZW": "https://www.rcsb.org/structure/5KZW",
      "NEXVIAZYME": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=80eb3c9c-01d3-44fe-90ef-81df101b954d"
    },
    "views": [
      {
        "file": "26_Avalglucosidase.pdb",
        "points": 7045,
        "gaps": 0,
        "chains": 11,
        "method": [
          "Restrained geometry refinement",
          "混合体系几何优化"
        ]
      }
    ],
    "background": [
      "Avalglucosidase alfa replaces acid α-glucosidase in Pompe disease. Mannose 6-phosphate (M6P) promotes uptake through its receptor.",
      "阿伐葡糖苷酶 α 用于庞贝病的酸性 α-葡糖苷酶替代治疗，甘露糖 6-磷酸（M6P）帮助受体介导的摄取。"
    ],
    "limit": [
      "The label reports about 15 M6P groups per enzyme on average. The 5KZW scaffold leaves their site-specific distribution and receptor accessibility open.",
      "说明书给出每个酶分子平均约 15 个 M6P。5KZW 骨架无法确定各个位点的修饰分布及受体能否接近这些糖头。"
    ],
    "check": [
      "The restored Asn882–GlcNAc bond measures 1.46 Å. Five illustrative branches present ten M6P heads, below the product mean, so this model covers a subset of possible modifications.",
      "恢复的 Asn882 与 GlcNAc 之间的键长为 1.46 Å。5 个示意分支共展示 10 个 M6P 糖头，低于制剂平均值，模型只覆盖部分可能的修饰。"
    ],
    "ref": "https://doi.org/10.1016/j.nmd.2018.12.004",
    "af3": [
      "AF3 cannot infer the occupied glycan branches from an average of about 15 M6P groups per enzyme. Local AF3 can describe defined glycans, but the ten terminal M6P beads assigned to five branches here require a separate coarse model.",
      "AF3 无法根据每个酶平均约 15 个 M6P 推断哪些糖链分支被修饰。本地 AF3 可以描述结构明确的糖链，图中分布在 5 个分支上的 10 个末端 M6P 珠还需单独建立粗粒度模型。"
    ]
  },
  {
    "id": "27",
    "folder": "27_Fc-Glycans",
    "title": [
      "Asymmetric Fc glycosylation",
      "抗体 Fc 不对称糖基化"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Polymers and glycans",
      "聚合物与糖链"
    ],
    "question": [
      "Composition",
      "组成异质性"
    ],
    "scope": [
      "A receptor accompanies the Fc dimer. Chain D retains nine sugars. Removal of two terminal sugars from chain E creates one asymmetric glycoform.",
      "A/B 为 Fc，C 为受体。D 保留九糖，E 删除原第 6、9 位末端糖，形成非对称示例。"
    ],
    "aliases": "",
    "sources": {
      "1E4K": "https://www.rcsb.org/structure/1E4K"
    },
    "views": [
      {
        "file": "27_Fc-Glycans.pdb",
        "points": 5021,
        "gaps": 0,
        "chains": 5,
        "method": [
          "Restrained geometry refinement",
          "混合体系几何优化"
        ]
      }
    ],
    "background": [
      "IgG Fc glycans influence interactions with Fcγ receptors. The two heavy chains can carry different glycans.",
      "IgG 的 Fc 糖链会影响与 Fcγ 受体的相互作用，两条重链可以携带不同的糖型。"
    ],
    "limit": [
      "1E4K fixes a receptor-bound orientation. The prevalence of each left–right glycan combination requires measurements that preserve the pairing of the two chains.",
      "1E4K 提供受体结合时的方向。要知道每种左右糖型组合的比例，测量时需要保留两条重链的配对信息。"
    ],
    "check": [
      "Both Asn297–GlcNAc links measure about 1.45 Å. The shorter glycan E comes closer to the receptor than D in this pose (2.96 versus 6.46 Å), showing why chain position matters when interpreting proximity.",
      "两处 Asn297 与 GlcNAc 之间的键长均约 1.45 Å。该构象中较短的 E 糖链反而更靠近受体，最近距离为 2.96 Å，D 糖链为 6.46 Å，判断接近程度还需考虑所在链的位置。"
    ],
    "ref": "https://doi.org/10.1038/35018508",
    "af3": [
      "Local AF3 can assign different glycans to each Fc chain. Identical heavy-chain sequences cannot determine which Asn297 retains nine sugars and which carries seven, or how frequently that pairing occurs in a sample.",
      "本地 AF3 支持为两条 Fc 链分别指定不同糖型。相同的重链序列无法确定哪一侧 Asn297 保留 9 个糖、哪一侧携带 7 个糖，也无法确定该组合在样品中的比例。"
    ]
  },
  {
    "id": "28",
    "folder": "28_Emicizumab",
    "title": [
      "Emicizumab · FIXa × FX",
      "Emicizumab · FIXa 与 FX"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Bispecific and multivalent antibodies",
      "BsAb 与多价抗体"
    ],
    "question": [
      "Spatial constraints",
      "空间约束"
    ],
    "scope": [
      "The unbound bispecific antibody has asymmetric heavy chains and a common light chain. Its variable domains use single ABodyBuilder2 models. Fc glycans are omitted.",
      "H/L 与 K/M 分别为两臂。共同轻链的非对称双抗。游离态，Fv 使用 ABodyBuilder2 单模型。抗体按序列重建，未加 Fc 糖链。"
    ],
    "aliases": "emicizumab / ACE910 / ACE-910 / Hemlibra / RO5534262",
    "sources": {
      "1HZH": "https://www.rcsb.org/structure/1HZH",
      "CHEMBL3833393": "https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL3833393"
    },
    "views": [
      {
        "file": "28_Emicizumab.pdb",
        "points": 10250,
        "gaps": 0,
        "chains": 4,
        "method": [
          "Amber ff14SB",
          "Amber ff14SB"
        ]
      }
    ],
    "background": [
      "Emicizumab helps restore clotting in hemophilia A by bringing activated factor IX and factor X together.",
      "艾美赛珠单抗让活化的凝血因子 IX 与凝血因子 X 靠近，帮助甲型血友病患者恢复凝血功能。"
    ],
    "limit": [
      "The two targets are known. The epitopes and the orientation of the factors on a phospholipid surface determine whether the antibody can support catalysis.",
      "两个靶点已知，但抗体能否促成催化还取决于表位位置及两个凝血因子在磷脂表面的朝向。"
    ],
    "check": [
      "Chains L and M share an identical 214-residue sequence and H and K differ, consistent with a common-light-chain design. The catalytic alignment of FIXa and FX remains untested.",
      "L 和 M 链的 214 个残基完全相同，H 和 K 链的长度与序列各异，符合共用轻链的设计。能否形成适合催化的相对位置仍需验证。"
    ],
    "ref": "https://doi.org/10.1160/th17-01-0030",
    "af3": [
      "AF3 can model the free antibody with its two distinct heavy chains and shared light chain. Its input cannot enforce a particular hinge opening that would align FIXa and FX on a phospholipid surface.",
      "AF3 可对含两种重链和共用轻链的游离抗体建模。原生输入无法强制指定铰链张角，让 FIXa 和 FX 在磷脂表面按特定方向排列。"
    ]
  },
  {
    "id": "29",
    "folder": "29_Teclistamab",
    "title": [
      "Teclistamab · BCMA × CD3",
      "Teclistamab · BCMA × CD3"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "T-cell engagers",
      "TCE"
    ],
    "question": [
      "Spatial constraints",
      "空间约束"
    ],
    "scope": [
      "The unbound bispecific IgG uses ABodyBuilder2 variable domains and a reconstructed antibody scaffold. Fc glycans are omitted.",
      "H/L 与 K/M 分别为两臂。BCMA × CD3 双抗。游离态，Fv 使用 ABodyBuilder2 单模型。抗体按序列重建，未加 Fc 糖链。"
    ],
    "aliases": "",
    "sources": {
      "1HZH": "https://www.rcsb.org/structure/1HZH",
      "CHEMBL4594505": "https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL4594505"
    },
    "views": [
      {
        "file": "29_Teclistamab.pdb",
        "points": 10121,
        "gaps": 0,
        "chains": 4,
        "method": [
          "Amber ff14SB",
          "Amber ff14SB"
        ]
      }
    ],
    "background": [
      "Teclistamab recruits CD3-positive T cells to BCMA-positive cells in multiple myeloma.",
      "Teclistamab通过 CD3 招募 T 细胞，使其接近表达 BCMA 的多发性骨髓瘤细胞。"
    ],
    "limit": [
      "The auxiliary Fab in 12ER helped resolve the BCMA interface. The antibody’s CD3 arm and the spacing between two cell surfaces still need separate constraints.",
      "12ER 中的辅助 Fab 帮助解析了 BCMA 结合界面。药物的 CD3 结合臂以及两侧细胞膜的间距还需要独立的结构依据。"
    ],
    "check": [
      "The model pairs H with L and K with M through two explicit heavy–light disulfides. This accounts for the two Fab arms, while simultaneous engagement of BCMA and CD3 remains open.",
      "模型中的两条重轻链间二硫键分别连接 H 与 L、K 与 M，支持双臂配对。两臂能否同时结合 BCMA 和 CD3 仍待检验。"
    ],
    "ref": "https://doi.org/10.1182/bloodadvances.2026020381",
    "af3": [
      "AF3 can accept the four antibody chains. The auxiliary Fab in 12ER provides no constraint on the CD3 arm, and AF3 cannot fix the gap between the BCMA-bearing cell and the T cell.",
      "AF3 可接收四条抗体链。12ER 中的辅助 Fab 无法约束药物的 CD3 结合臂，AF3 也无法直接锁定表达 BCMA 的细胞与 T 细胞之间的膜间距。"
    ]
  },
  {
    "id": "30",
    "folder": "30_Blinatumomab",
    "title": [
      "Blinatumomab · CD19 × CD3",
      "Blinatumomab · CD19 × CD3"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "T-cell engagers",
      "TCE"
    ],
    "question": [
      "Spatial constraints",
      "空间约束"
    ],
    "scope": [
      "Two scFvs are linked in a 504-residue construct including a terminal His tag. The scFv models come from ABodyBuilder2. Their relative angle is an assumption.",
      "串联 CD19 × CD3 scFv，采用含末端 His 标签的 ChEMBL 504 aa 版本。scFv 来自 ABodyBuilder2。域间角度为假设。"
    ],
    "aliases": "blinatumomab / AMG 103 / Blincyto",
    "sources": {
      "CHEMBL1742992": "https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL1742992"
    },
    "views": [
      {
        "file": "30_Blinatumomab.pdb",
        "points": 3807,
        "gaps": 0,
        "chains": 1,
        "method": [
          "Amber ff14SB",
          "Amber ff14SB"
        ]
      }
    ],
    "background": [
      "Blinatumomab redirects T cells toward CD19-positive B-cell precursors in acute lymphoblastic leukemia.",
      "贝林妥欧单抗引导 T 细胞识别急性淋巴细胞白血病中表达 CD19 的 B 系前体细胞。"
    ],
    "limit": [
      "The short junction between the two binding modules permits several angles. The heights of CD19 and CD3 above their membranes would narrow this range.",
      "两个结合模块之间的短连接肽允许多种夹角。CD19 和 CD3 表位各自高出膜面的距离可进一步限制这些夹角。"
    ],
    "check": [
      "The GGGGS junction is continuous, and the four variable domains each carry a disulfide. These checks support the tandem fold while leaving the cell-to-cell gap undetermined.",
      "GGGGS 接头处的肽链连续，四个可变域各有一条二硫键，符合串联结构的预期。两细胞之间的间距仍无法由此确定。"
    ],
    "ref": "https://doi.org/10.1200/jco.2014.56.3247",
    "af3": [
      "AF3 can predict a pose for the 504-residue tandem scFv. The GGGGS junction permits several interdomain angles, and the input cannot prescribe the heights of both CD19 and CD3 above their respective membranes.",
      "AF3 可为这条 504 残基的串联 scFv 预测一种姿态。GGGGS 接头允许多种域间夹角，原生输入无法指定 CD19 和 CD3 表位各自高出膜面的距离。"
    ]
  },
  {
    "id": "31",
    "folder": "31_Glofitamab",
    "title": [
      "Glofitamab · CD20 × CD3",
      "Glofitamab · CD20 × CD3"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "T-cell engagers",
      "TCE"
    ],
    "question": [
      "Spatial constraints",
      "空间约束"
    ],
    "scope": [
      "The proposed 2+1 architecture combines two CD20 Fabs and a CD3 CrossFab. The exchanged region and tandem Fab orientation are modeled.",
      "2+1 构型。H/L 与 K 的 N 端/M 为两个 CD20 Fab，K 中段与 N 为 CD3 CrossFab。单模型 Fv，交换区和串联 Fab 取向是计算假说。"
    ],
    "aliases": "glofitamab / Columvi",
    "sources": {
      "CHEMBL4298092": "https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL4298092",
      "1HZH": "https://www.rcsb.org/structure/1HZH"
    },
    "views": [
      {
        "file": "31_Glofitamab.pdb",
        "points": 13687,
        "gaps": 0,
        "chains": 5,
        "method": [
          "Amber ff14SB",
          "Amber ff14SB"
        ]
      }
    ],
    "background": [
      "Glofitamab uses two binding sites for CD20 on B cells and one for CD3 on T cells in the treatment of B-cell lymphoma.",
      "格菲妥单抗用于治疗 B 细胞淋巴瘤，两个位点结合 B 细胞上的 CD20，另一个位点结合 T 细胞上的 CD3。"
    ],
    "limit": [
      "Binding two CD20 molecules constrains the tandem arm. The remaining reach toward CD3 depends on how far apart those CD20 molecules sit.",
      "两个 CD20 分子同时结合会限制串联臂的姿态。第三个结合位点还能否够到 CD3，取决于两分子在膜上的间距。"
    ],
    "check": [
      "The 674-residue K chain links to M at Cys222 and N at Cys447, consistent with two Fab modules on that chain. Triple occupancy remains a hypothesis.",
      "674 个残基的 K 链分别通过 Cys222 和 Cys447 与 M、N 链连接，符合一条链上有两个 Fab 模块的设计。三个位点能否同时被占用仍待验证。"
    ],
    "ref": "https://doi.org/10.1200/jco.20.03175",
    "af3": [
      "AF3 can accept all five chains of the 2+1 construct. Specifying two CD20 copies and one CD3 complex still leaves their membrane spacing and simultaneous occupancy of the three intended binding sites unconstrained.",
      "AF3 可接收这款 2+1 构型的全部五条链。即便加入两个 CD20 分子和一个 CD3 复合物，也无法直接限定膜面间距或强制三个预定位点同时结合。"
    ]
  },
  {
    "id": "32",
    "folder": "32_Zanidatamab",
    "title": [
      "Zanidatamab · Biparatopic HER2",
      "Zanidatamab · HER2 双表位"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Bispecific and multivalent antibodies",
      "BsAb 与多价抗体"
    ],
    "question": [
      "Spatial constraints",
      "空间约束"
    ],
    "scope": [
      "The unbound model contains a Fab–Fc chain, its light chain and an scFv–Fc chain. A separate 8FFJ structure shows the resolved HER2-bound domains.",
      "重建游离三链药物，H/L 为 Fab–Fc 与轻链，K 为 scFv–Fc。另附 HER2 结合态 8FFJ，只有部分可见域。"
    ],
    "aliases": "",
    "sources": {
      "8FFJ": "https://www.rcsb.org/structure/8FFJ",
      "1N8Z": "https://www.rcsb.org/structure/1N8Z",
      "1HZH": "https://www.rcsb.org/structure/1HZH",
      "CHEMBL4650256": "https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL4650256"
    },
    "views": [
      {
        "file": "32_Zanidatamab.pdb",
        "points": 8797,
        "gaps": 0,
        "chains": 3,
        "method": [
          "Amber ff14SB",
          "Amber ff14SB"
        ]
      },
      {
        "file": "32_Zanidatamab_8FFJ.pdb",
        "points": 17582,
        "gaps": 1,
        "chains": 4,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      }
    ],
    "background": [
      "Zanidatamab recognizes two distinct sites on HER2. Its ability to cluster receptors makes the relative positions of its binding domains important.",
      "Zanidatamab识别 HER2 的两个不同表位。它能诱导受体聚集，因此两个结合域的相对位置尤其重要。"
    ],
    "limit": [
      "The bound domains in 8FFJ leave flexible segments unresolved. Connecting them to Fc while preserving both interfaces constrains how neighboring receptors can be bridged.",
      "8FFJ 中仍有柔性片段未解析。把两个结合域接回 Fc 时，需要同时保留两个局部界面，才能判断哪些相邻受体可以被桥接。"
    ],
    "check": [
      "The H–L disulfide supports the Fab arm and two H–K links join the Fc-bearing chains. The arrangement of the free arms alone gives no receptor cluster size.",
      "H–L 二硫键支持 Fab 配对，两条 H–K 二硫键连接带 Fc 的两条链。游离双臂的位置不足以确定受体簇大小。"
    ],
    "ref": "https://doi.org/10.1038/s41467-023-37029-3",
    "af3": [
      "AF3 can model the three-chain antibody or include HER2 molecules. The partially resolved 8FFJ template cannot force the flexible arms into a chosen arrangement that bridges two neighboring receptors at a specified distance.",
      "AF3 可对三链抗体建模，也可加入 HER2 分子。部分解析的 8FFJ 模板无法强制柔性双臂采用指定姿态，跨接相距特定距离的两个相邻受体。"
    ]
  },
  {
    "id": "33",
    "folder": "33_Etanercept",
    "title": [
      "Etanercept · TNFR2–Fc",
      "Etanercept · TNFR2–Fc"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Fusion proteins",
      "融合蛋白"
    ],
    "question": [
      "Spatial constraints",
      "空间约束"
    ],
    "scope": [
      "The model links the TNFR2 ectodomain to Fc and interpolates the membrane-proximal segment. The 467-residue chains follow the ChEMBL sequence. Glycans are omitted.",
      "TNFR2 胞外区与 Fc，膜近端缺失段为插值链。每链 467 aa。保留序列，缺失区和结构域之间的摆放为计算假设，省略糖链。采用 ChEMBL 序列，其中 292/303/314/332/335 为 Q/Q/Q/N/D，与 KEGG D00742 有差异。"
    ],
    "aliases": "etanercept / Enbrel",
    "sources": {
      "1E4K": "https://www.rcsb.org/structure/1E4K",
      "3ALQ+": "https://www.rcsb.org/structure/3ALQ",
      "CHEMBL1201572": "https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL1201572"
    },
    "views": [
      {
        "file": "33_Etanercept.pdb",
        "points": 7158,
        "gaps": 0,
        "chains": 2,
        "method": [
          "Amber ff14SB",
          "Amber ff14SB"
        ]
      }
    ],
    "background": [
      "Etanercept captures TNF through soluble receptor domains and limits TNF-driven inflammation.",
      "依那西普利用可溶性受体结构域捕获 TNF，抑制 TNF 驱动的炎症。"
    ],
    "limit": [
      "The TNF–TNFR2 interface in 3ALQ leaves open whether both receptor arms on one Fc can reach the same TNF trimer. The flexible receptor stalk is critical.",
      "3ALQ 给出了 TNF 与 TNFR2 的局部界面。同一 Fc 上的两个受体臂能否够到同一个 TNF 三聚体，取决于柔性受体柄段的姿态。"
    ],
    "check": [
      "Identical chains linked by disulfides at positions 240, 246 and 249 support a dimeric scaffold. TNF binding stoichiometry requires solution measurements.",
      "两链序列相同，第 240、246 和 249 位均形成链间二硫键，支持二聚体的连接方式。与 TNF 结合的化学计量还需溶液实验测定。"
    ],
    "ref": "https://doi.org/10.1038/s41598-017-04320-5",
    "af3": [
      "AF3 can model the TNFR2–Fc dimer. A local TNF–receptor template such as 3ALQ cannot fix the path of the flexible stalks or require both arms to engage the same TNF trimer.",
      "AF3 可以预测 TNFR2–Fc 二聚体。3ALQ 这样的局部 TNF–受体模板无法固定柔性柄段的路径，也不能强制两臂同时结合一个 TNF 三聚体。"
    ]
  },
  {
    "id": "34",
    "folder": "34_Aflibercept",
    "title": [
      "Aflibercept · VEGF trap",
      "Aflibercept · VEGF Trap"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Fusion proteins",
      "融合蛋白"
    ],
    "question": [
      "Spatial constraints",
      "空间约束"
    ],
    "scope": [
      "Each chain fuses FLT1 D2 and KDR D3 to Fc, using 1FLT and 3V2A as domain references. The relative domain orientations are modeled.",
      "FLT1 D2 以 1FLT 校正，KDR D3 采用 3V2A。每链 430 aa。保留序列，缺失区和结构域之间的摆放为计算假设，省略糖链。"
    ],
    "aliases": "",
    "sources": {
      "1E4K": "https://www.rcsb.org/structure/1E4K",
      "3V2A": "https://www.rcsb.org/structure/3V2A",
      "1FLT": "https://www.rcsb.org/structure/1FLT",
      "D09574": "https://www.kegg.jp/entry/D09574"
    },
    "views": [
      {
        "file": "34_Aflibercept.pdb",
        "points": 6810,
        "gaps": 0,
        "chains": 2,
        "method": [
          "Amber ff14SB",
          "Amber ff14SB"
        ]
      }
    ],
    "background": [
      "Aflibercept sequesters VEGF through a hybrid receptor surface, limiting the signal for vascular growth and leakage.",
      "阿柏西普通过嵌合受体表面捕获 VEGF，减少促进血管生长和渗漏的信号。"
    ],
    "limit": [
      "The receptor domains come from different proteins. Their separate experimental structures leave the angle across the engineered junction undetermined.",
      "两个受体结构域来自不同蛋白，各自的实验结构无法确定人工拼接处的夹角。"
    ],
    "check": [
      "The two identical 430-residue chains are continuous and joined at Cys211 and Cys214. This supports the dimeric scaffold, while the geometry around a bound VEGF dimer remains to be tested.",
      "两条相同的 430 残基多肽链均连续，在 Cys211 和 Cys214 处形成链间连接，支持二聚骨架。两个受体臂如何围合 VEGF 二聚体仍待验证。"
    ],
    "ref": "https://doi.org/10.1007/s11912-013-0368-7",
    "af3": [
      "AF3 accepts the engineered FLT1–KDR–Fc sequence. Templates 1FLT and 3V2A describe separate receptor fragments, so they cannot lock the angle at the fusion junction or require both arms to surround one VEGF dimer.",
      "AF3 可接收人工融合的 FLT1–KDR–Fc 序列。1FLT 和 3V2A 分别描述不同的受体片段，无法锁定拼接处的夹角，也无法要求两臂共同围合一个 VEGF 二聚体。"
    ]
  },
  {
    "id": "35",
    "folder": "35_Luspatercept",
    "title": [
      "Luspatercept · ActRIIB–Fc",
      "Luspatercept · ActRIIB–Fc"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Fusion proteins",
      "融合蛋白"
    ],
    "question": [
      "Spatial constraints",
      "空间约束"
    ],
    "scope": [
      "The free dimer contains two 335-residue chains carrying an ActRIIB variant and Fc. The model proposes one domain arrangement and omits glycans.",
      "ActRIIB 类似物与 Fc 融合的游离二聚体。每链 335 aa。保留序列，缺失区和结构域之间的摆放为计算假设，省略糖链。"
    ],
    "aliases": "sotatercept / ACE-011 / Winrevair 。luspatercept / ACE-536 / Reblozyl",
    "sources": {
      "1E4K": "https://www.rcsb.org/structure/1E4K",
      "1S4Y": "https://www.rcsb.org/structure/1S4Y",
      "CHEMBL3039545": "https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL3039545"
    },
    "views": [
      {
        "file": "35_Luspatercept.pdb",
        "points": 5338,
        "gaps": 0,
        "chains": 2,
        "method": [
          "Amber ff14SB",
          "Amber ff14SB"
        ]
      }
    ],
    "background": [
      "Luspatercept traps selected TGF-β family ligands and promotes late-stage red blood cell maturation in some anemias.",
      "罗特西普捕获部分 TGF-β 家族配体，在某些贫血中促进红细胞晚期成熟。"
    ],
    "limit": [
      "The activin complex in 1S4Y provides a receptor reference. The engineered ActRIIB sequence and Fc tether alter the constraints on how a ligand can bind.",
      "1S4Y 提供了激活素与受体的复合物参照。经过改造的 ActRIIB 序列和 Fc 连接方式会改变配体结合时的几何约束。"
    ],
    "check": [
      "Disulfides at Cys114 and Cys117 hold the two receptor–Fc chains together in one modeled arrangement. Ligand selectivity requires binding data.",
      "Cys114 和 Cys117 处的链间二硫键将两条受体–Fc 链连在一起。游离二聚体展示了一种姿态下的伸展范围，配体选择性需由结合实验判断。"
    ],
    "ref": "https://doi.org/10.1111/jcmm.15243",
    "af3": [
      "AF3 can propose an unbound luspatercept dimer. The activin complex in 1S4Y does not specify how the engineered ActRIIB arms move relative to Fc or which two-arm arrangement predominates for a particular ligand.",
      "AF3 可预测罗特西普游离二聚体的候选构象。1S4Y 的激活素复合物无法确定改造后的 ActRIIB 双臂如何相对 Fc 运动，也无法判定遇到某种配体时哪种双臂姿态占优。"
    ]
  },
  {
    "id": "36",
    "folder": "36_Branched-Ub",
    "title": [
      "K48/K63-branched ubiquitin",
      "K48/K63 分支多聚泛素"
    ],
    "group": [
      "Experimental reference",
      "实验坐标"
    ],
    "category": [
      "Topology and assemblies",
      "拓扑与大组装"
    ],
    "question": [
      "Covalent topology",
      "共价拓扑"
    ],
    "scope": [
      "A recognition complex retains resolved chains and two explicit isopeptide links at Lys48 and Lys63.",
      "分支泛素识别复合物，按原条目可见链与连接记录。显式标注 K48、K63 两条异肽键。"
    ],
    "aliases": "",
    "sources": {
      "7NBB+": "https://www.rcsb.org/structure/7NBB"
    },
    "views": [
      {
        "file": "36_Branched-Ub_7NBB_bio1.pdb",
        "points": 3057,
        "gaps": 0,
        "chains": 16,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      }
    ],
    "background": [
      "A single ubiquitin can accept branches at Lys48 and Lys63, creating a recognition surface for proteins that bind or remove branched chains.",
      "同一泛素可在 Lys48 和 Lys63 接上两条分支，形成供分支识别蛋白或去分支酶结合的表面。"
    ],
    "limit": [
      "The current AlphaFold 3 input format cannot require these two isopeptide bonds while retaining all three ubiquitins as separate polymers.",
      "在保留三个泛素各自聚合物身份的前提下，当前 AlphaFold 3 输入格式无法强制指定这两条异肽键。"
    ],
    "check": [
      "In 7NBB the Gly76 carbonyls of chains C and E connect to Lys48 and Lys63 on chain A at 1.327 and 1.321 Å. The two links establish the branch pattern in this bound state.",
      "7NBB 中，C、E 链的 Gly76 羰基碳分别与 A 链 Lys48、Lys63 的侧链氮相连，键长为 1.327 和 1.321 Å。这两条连接确定了该结合态的分支拓扑。"
    ],
    "ref": "https://doi.org/10.1038/s41594-024-01354-y",
    "af3": [
      "AF3 can accept three ubiquitin chains. With all three represented as polymers, its bondedAtomPairs field cannot require one Gly76 terminus to connect to Lys48 and the other to Lys63 on the same acceptor, as in 7NBB.",
      "AF3 可接收三条泛素链。三者都以聚合物表示时，bondedAtomPairs 无法像 7NBB 那样，要求两个 Gly76 末端分别连接同一受体泛素的 Lys48 和 Lys63。"
    ]
  },
  {
    "id": "37",
    "folder": "37_Benenodin",
    "title": [
      "Benenodin-1 · Two threaded states",
      "套索肽 Benenodin-1 · 双穿环态"
    ],
    "group": [
      "Experimental reference",
      "实验坐标"
    ],
    "category": [
      "Topology and assemblies",
      "拓扑与大组装"
    ],
    "question": [
      "Covalent topology",
      "共价拓扑"
    ],
    "scope": [
      "Two threaded states of benenodin-1-dC5 are available. Each PDB contains its first conformer. The original mmCIF files contain the NMR ensembles.",
      "Benenodin-1-dC5 两个穿环态。各 PDB 取首个构象，CIF 含完整 NMR 集合。"
    ],
    "aliases": "",
    "sources": {
      "5TJ1": "https://www.rcsb.org/structure/5TJ1",
      "6B5W": "https://www.rcsb.org/structure/6B5W"
    },
    "views": [
      {
        "file": "37_Benenodin_5TJ1.pdb",
        "points": 282,
        "gaps": 0,
        "chains": 1,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      },
      {
        "file": "37_Benenodin_6B5W.pdb",
        "points": 282,
        "gaps": 0,
        "chains": 1,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      }
    ],
    "background": [
      "Benenodin-1 is a lasso peptide whose tail can slide through its ring between two experimentally observed positions.",
      "Benenodin-1 是一种套索肽，其尾部可以在环内滑动，实验观察到两种穿环位置。"
    ],
    "limit": [
      "Both states share the Gly1–Asp8 ring closure. Specifying that covalent bond leaves the position of the tail inside the ring ambiguous.",
      "两个状态都由 Gly1 与 Asp8 闭环。即使指定这条共价键，仍无法确定尾部的哪一段位于环内。"
    ],
    "check": [
      "In the first NMR models, the tail Cα nearest the centroid of the eight ring Cα atoms shifts from Gln15 in 5TJ1 to Ala16 in 6B5W. Each archive contains 20 conformers, so this comparison describes two snapshots.",
      "在两套 NMR 的首个构象中，距环上八个 Cα 质心最近的尾部 Cα 分别属于 5TJ1 的 Gln15 和 6B5W 的 Ala16。两套归档各含 20 个构象，此处只比较了其中两个。"
    ],
    "ref": "https://doi.org/10.1021/jacs.7b04830",
    "af3": [
      "AF3 may generate a threaded peptide conformation. Even a custom chemical component encoding the Gly1–Asp8 ring leaves the threading position unspecified, so the input cannot directly select between the two NMR states of benenodin-1-dC5.",
      "AF3 可能生成穿环构象。即使用自定义化学组分描述 Gly1–Asp8 闭环，也没有指定尾部的穿环位置，因此无法从输入端直接选定 benenodin-1-dC5 的两种 NMR 状态之一。"
    ]
  },
  {
    "id": "38",
    "folder": "38_TfR1-Bicycle",
    "title": [
      "Bicyclic peptide · TfR1",
      "多环肽–载荷 · TfR1"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Topology and assemblies",
      "拓扑与大组装"
    ],
    "question": [
      "Covalent topology",
      "共价拓扑"
    ],
    "scope": [
      "The peptide retains a three-point crosslink. A hydrophilic spacer connects an illustrative fluorescein payload to the N terminus. The original complex is included.",
      "TfR1 与双环肽。P 链重编号为 1–15，保留三点交联，N 端外接带亲水连接臂的荧光素作示例载荷。原始复合物另附。末端按游离酸补 OXT。"
    ],
    "aliases": "",
    "sources": {
      "9GH7": "https://www.rcsb.org/structure/9GH7"
    },
    "views": [
      {
        "file": "38_TfR1-Bicycle.pdb",
        "points": 5189,
        "gaps": 0,
        "chains": 3,
        "method": [
          "MMFF94s",
          "MMFF94s"
        ]
      },
      {
        "file": "38_TfR1-Bicycle_9GH7.pdb",
        "points": 5290,
        "gaps": 0,
        "chains": 4,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      }
    ],
    "background": [
      "Transferrin receptor 1 binds a bicyclic peptide used in studies of targeted oligonucleotide delivery. Here a fluorescent label illustrates a possible attachment site.",
      "结合转铁蛋白受体 1 的双环肽已用于靶向递送寡核苷酸的研究。这里用荧光标记展示一种可能的连接位置。"
    ],
    "limit": [
      "The parent complex in 9GH7 constrains the peptide’s two loops. The added fluorescent arm can adopt many poses near the receptor surface.",
      "9GH7 中的母体复合物限定了两个肽环的形状。新增荧光臂在受体表面附近仍有多种可选姿态。"
    ],
    "check": [
      "The three scaffold bonds to Cys2, Cys10 and Cys14 measure 1.811–1.818 Å, consistent with thioethers. The effect of the fluorescent arm on binding is unknown.",
      "支架与 Cys2、Cys10、Cys14 的三条连接长 1.811–1.818 Å，符合硫醚键的尺度。荧光臂是否影响结合仍需测定。"
    ],
    "ref": "https://doi.org/10.1093/nar/gkaf270",
    "af3": [
      "Local AF3 can describe the crosslinking scaffold and fluorescent arm through custom chemical components and ligand bonds. Encoding the three cysteine attachments still leaves the new dye’s orientation relative to TfR1 uncertain.",
      "本地版 AF3 可通过自定义化学组分与配体连接描述交联支架和荧光臂。即使明确指定三个半胱氨酸与支架的连接，也无法确定新增荧光基团相对 TfR1 的朝向。"
    ]
  },
  {
    "id": "39",
    "folder": "39_IgM",
    "title": [
      "Secretory IgM core",
      "分泌型 IgM 核心"
    ],
    "group": [
      "Experimental reference",
      "实验坐标"
    ],
    "category": [
      "Topology and assemblies",
      "拓扑与大组装"
    ],
    "question": [
      "Large assemblies",
      "超大体系"
    ],
    "scope": [
      "The core contains the J chain and secretory component. The full set of Fab arms is unresolved.",
      "分泌型 IgM 核心，包含 J 链与分泌组分，不含完整 Fab 阵列。"
    ],
    "aliases": "",
    "sources": {
      "7K0C": "https://www.rcsb.org/structure/7K0C"
    },
    "views": [
      {
        "file": "39_IgM_7K0C.pdb",
        "points": 22540,
        "gaps": 7,
        "chains": 13,
        "method": [
          "Locally revised experimental coordinates",
          "实验坐标局部修订"
        ]
      }
    ],
    "background": [
      "Secretory IgM protects mucosal surfaces. Its pentameric core supports multiple antigen-binding arms and associates with a secretory component.",
      "分泌型 IgM 参与黏膜防御。其五聚体核心支撑多个抗原结合臂，并与分泌组分结合。"
    ],
    "limit": [
      "The J chain and secretory component break the symmetry of the core. Flexible Fab arms add uncertainty to how many sites can reach an antigen array at once.",
      "J 链和分泌组分使核心呈现不对称性。Fab 臂具有柔性，因此很难仅凭核心判断有多少位点可以同时接触抗原阵列。"
    ],
    "check": [
      "The 7K0C coordinates show ten heavy-chain fragments arranged around a single J chain. Seven gaps remain in the protein coordinates, and the number of occupied antigen sites is undetermined.",
      "7K0C 坐标显示十段重链围绕一条 J 链排列。蛋白坐标中仍有七处缺口，实际占用的抗原位点数尚无法确定。"
    ],
    "ref": "https://doi.org/10.1016/j.str.2021.01.002",
    "af3": [
      "AF3 can model components of the secretory IgM core. The 7K0C coordinates leave the Fab array unresolved, and the input cannot specify a pattern of simultaneous Fab contacts across a mucosal antigen surface.",
      "AF3 可对分泌型 IgM 核心的组成部分建模。7K0C 未解析完整的 Fab 阵列，原生输入也无法指定多个 Fab 同时接触黏膜表面抗原的空间排布。"
    ]
  },
  {
    "id": "40",
    "folder": "40_Fc6-C1q",
    "title": [
      "Six Fc dimers · C1q heads",
      "六个 Fc 二聚体与 C1q 头部"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Topology and assemblies",
      "拓扑与大组装"
    ],
    "question": [
      "Large assemblies",
      "超大体系"
    ],
    "scope": [
      "Six Fc dimers each receive a trimeric gC1q head by alignment to 6FCZ. This layer omits collagen stalks, Fab arms and the membrane.",
      "A–L 为 6 个 Fc。每个二聚体按 6FCZ 叠合一个三链 gC1q 头部。仅重建头部结合层，未加入 C1q 胶原柄、Fab 或膜。"
    ],
    "aliases": "",
    "sources": {
      "7X13+": "https://www.rcsb.org/structure/7X13",
      "6FCZ": "https://www.rcsb.org/structure/6FCZ"
    },
    "views": [
      {
        "file": "40_Fc6-C1q.pdb",
        "points": 39938,
        "gaps": 0,
        "chains": 30,
        "method": [
          "Restrained geometry refinement",
          "混合体系几何优化"
        ]
      }
    ],
    "background": [
      "IgG molecules bound on a cell surface can form an Fc ring that recruits C1q to initiate classical complement activation.",
      "细胞表面的 IgG 可以通过 Fc 形成环状排列，招募 C1q，启动经典补体途径。"
    ],
    "limit": [
      "A local C1q–Fc interface leaves the relative angles of six heads uncertain. The collagen-like stalks and surface-bound IgG arms would constrain those angles.",
      "局部 C1q–Fc 结合界面无法确定六个头部的相对夹角。胶原样柄部和固定在细胞表面的 IgG 臂都会限制这些角度。"
    ],
    "check": [
      "All six modeled heads make local contacts with their assigned Fc dimers, with heavy atoms within 4 Å. Whether the complete C1 complex can adopt this arrangement remains open.",
      "六个建模头部与各自对应的 Fc 二聚体之间均存在 4 Å 以内的重原子接触，说明局部可接触。完整 C1 复合物能否采用这一排布仍待验证。"
    ],
    "ref": "https://doi.org/10.1126/science.aao4988",
    "af3": [
      "The six Fc dimers and six C1q heads contain at least 5,032 visible standard residues, exceeding the 5,000-token AlphaFold Server limit. Local AF3 can handle larger inputs given enough hardware. The six head placements still require external constraints.",
      "六个 Fc 二聚体和六个 C1q 头部至少含 5,032 个可见标准氨基酸残基，已超过 AlphaFold Server 的 5,000 token 上限。本地版 AF3 在硬件充足时可处理更大输入，仍无法强制锁定六个头部的指定位置。"
    ]
  },
  {
    "id": "41",
    "folder": "41_Ferritin",
    "title": [
      "Ferritin · Partial receptor occupancy",
      "铁蛋白 · 部分占用的 24 聚体"
    ],
    "group": [
      "Experimental reference",
      "实验坐标"
    ],
    "category": [
      "Topology and assemblies",
      "拓扑与大组装"
    ],
    "question": [
      "Large assemblies",
      "超大体系"
    ],
    "scope": [
      "The reference structure contains a 24-subunit ferritin assembly with partial occupancy by transferrin receptor.",
      "铁蛋白 24 聚体与部分占据的转铁蛋白受体。"
    ],
    "aliases": "",
    "sources": {
      "6GSR+": "https://www.rcsb.org/structure/6GSR"
    },
    "views": [
      {
        "file": "41_Ferritin_6GSR_bio1.pdb",
        "points": 45308,
        "gaps": 2,
        "chains": 26,
        "method": [
          "Locally revised experimental coordinates",
          "实验坐标局部修订"
        ]
      }
    ],
    "background": [
      "Human heavy-chain ferritin stores iron in a protein cage and can bind transferrin receptor 1 at the cell surface.",
      "人重链铁蛋白在蛋白笼中储存铁，并可在细胞表面结合转铁蛋白受体 1。"
    ],
    "limit": [
      "The much larger receptor spans neighboring subunits of the 24-mer. Cage symmetry alone cannot specify receptor occupancy.",
      "蛋白笼由 24 个相同亚基组成，体积更大的受体会横跨相邻亚基。仅凭笼体对称性无法推断受体占用情况。"
    ],
    "check": [
      "In the B/Q receptor dimer of 6GSR, chain B comes within 4 Å of ferritin chains M and N, supporting an interface shared by adjacent subunits. Saturation remains undetermined.",
      "6GSR 受体二聚体的 B、Q 两链中，B 链与铁蛋白 M、N 两链均有 4 Å 以内的接触，支持相邻亚基共同形成结合面。饱和占用量仍待测定。"
    ],
    "ref": "https://doi.org/10.1038/s41467-019-09098-w",
    "af3": [
      "The ferritin cage and receptor in 6GSR contain at least 5,394 modeled standard residues, above the 5,000-token AlphaFold Server cap. AF3 can model smaller interfaces, while the complete assembly requires a specific pattern of partial occupancy.",
      "6GSR 中的铁蛋白笼和受体至少含 5,394 个已建模的标准氨基酸残基，超过 AlphaFold Server 的 5,000 token 上限。AF3 可模拟较小的局部界面，完整装配还需指定受体部分占用的位置。"
    ]
  },
  {
    "id": "42",
    "folder": "42_AAV2",
    "title": [
      "AAV2 · Capsid assembly",
      "AAV2 · 壳体装配回放"
    ],
    "group": [
      "Experimental reference",
      "实验坐标"
    ],
    "category": [
      "Topology and assemblies",
      "拓扑与大组装"
    ],
    "question": [
      "Large assemblies",
      "超大体系"
    ],
    "scope": [
      "The deposited biological assembly contains resolved regions of 60 capsid subunits. Its 249,120 atoms are available together in mmCIF or across three PDB parts.",
      "AAV2 生物装配 1，60 个亚基的已解析壳体区域。完整 CIF 含 249,120 个原子，PDB 分为 3 片。"
    ],
    "aliases": "",
    "sources": {
      "1LP3+": "https://www.rcsb.org/structure/1LP3"
    },
    "views": [
      {
        "file": "42_AAV2_1LP3_bio1.cif",
        "points": 249120,
        "label": [
          "Full assembly · mmCIF",
          "完整装配 · mmCIF"
        ]
      },
      {
        "file": "42_AAV2_1LP3_bio1_part01.pdb",
        "points": 87192,
        "gaps": 0,
        "chains": 21,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      },
      {
        "file": "42_AAV2_1LP3_bio1_part02.pdb",
        "points": 87192,
        "gaps": 0,
        "chains": 21,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      },
      {
        "file": "42_AAV2_1LP3_bio1_part03.pdb",
        "points": 74736,
        "gaps": 0,
        "chains": 18,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      }
    ],
    "background": [
      "The experimental AAV2 capsid entry 1LP3 is an example of a large assembly in the Protein Data Bank.",
      "AAV2 衣壳实验结构 1LP3 是蛋白质结构数据库中大型装配体的一个例子。"
    ],
    "limit": [
      "The atom count exceeds the five-digit serial field of the legacy PDB format. Viewing one file fragment hides most of the deposited structure.",
      "该条目的原子数超出传统 PDB 五位原子编号的容量。单独查看一个分片只能看到部分归档结构。"
    ],
    "check": [
      "The complete view covers all 60 subunits listed in biological assembly 1. The display is limited to the capsid regions resolved in that entry.",
      "完整视图覆盖生物装配 1 列出的全部 60 个亚基，显示范围限于该条目中已解析的衣壳区域。"
    ],
    "ref": "https://doi.org/10.1073/pnas.162250899",
    "af3": [
      "The archived 1LP3 capsid assembly contains 60 copies of 519 resolved residues each. Its 31,140 modeled residues alone exceed the 5,000-token submission limit of AlphaFold Server. The archive lists 249,120 atoms.",
      "1LP3 归档衣壳装配体含 60 个亚基，每个亚基有 519 个已解析残基。仅这 31,140 个残基就超出 AlphaFold Server 的 5,000 token 提交上限。归档记录共含 249,120 个原子。"
    ]
  },
  {
    "id": "43",
    "folder": "43_Nucleosome",
    "title": [
      "Nucleosome array · H2B ubiquitination",
      "核小体阵列 · 指定位点组蛋白修饰"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Topology and assemblies",
      "拓扑与大组装"
    ],
    "question": [
      "Covalent topology",
      "共价拓扑"
    ],
    "scope": [
      "Gly76 of ubiquitin connects to H2B Lys117 in chain K of a tetranucleosome. The model uses 6JMA as an alignment reference, with four reconstructed Ser128–Lys129 junctions.",
      "四核小体阵列中，将 6JMA 的泛素按 H2B 叠合到 K 链 Lys117（模板编号），小写 z 链 Gly76 连接。局部取向为假说。附两个独立实验参照。I、J、Y、Z 链的 Ser128–Lys129 已重建，泛素 Gly76 成键后删去 OXT。"
    ],
    "aliases": "",
    "sources": {
      "1ZBB+": "https://www.rcsb.org/structure/1ZBB",
      "6JMA": "https://www.rcsb.org/structure/6JMA"
    },
    "views": [
      {
        "file": "43_Nucleosome.pdb",
        "points": 55051,
        "gaps": 0,
        "chains": 37,
        "method": [
          "Restrained geometry refinement",
          "混合体系几何优化"
        ]
      },
      {
        "file": "43_Nucleosome_1ZBB_bio1.pdb",
        "points": 53702,
        "gaps": 24,
        "chains": 36,
        "method": [
          "Locally revised experimental coordinates",
          "实验坐标局部修订"
        ]
      },
      {
        "file": "43_Nucleosome_6JMA.pdb",
        "points": 14060,
        "gaps": 0,
        "chains": 12,
        "method": [
          "Locally revised experimental coordinates",
          "实验坐标局部修订"
        ]
      }
    ],
    "background": [
      "Ubiquitin attached to histone H2B changes the surface that chromatin-binding proteins encounter. An array also brings neighboring nucleosomes into view.",
      "组蛋白 H2B 连接泛素后，会改变染色质结合蛋白接触到的表面。核小体阵列还可显示相邻核小体的位置。"
    ],
    "limit": [
      "The single nucleosome in 6JMA gives a local reference. AlphaFold 3 cannot directly require the isopeptide bond with both proteins kept as polymer chains, and the array may restrict ubiquitin orientation.",
      "6JMA 中的单个核小体提供了局部参照。将两种蛋白都保留为聚合物链时，AlphaFold 3 无法直接指定这条异肽键，阵列中的相邻核小体还会限制泛素朝向。"
    ],
    "check": [
      "The distance from chain K Lys117 NZ to chain z Gly76 C is 1.348 Å after removal of the terminal OXT. This supports an amide junction, while the orientation of ubiquitin remains a modeling choice.",
      "移除末端 OXT 后，K 链 Lys117 的 NZ 与小写 z 链 Gly76 的羰基碳相距 1.348 Å，符合酰胺键的尺度。泛素的整体朝向仍是建模假设。"
    ],
    "ref": "https://doi.org/10.1101/gad.323790.118",
    "af3": [
      "AF3 accepts protein and DNA chains. When H2B and ubiquitin retain separate polymer identities, bondedAtomPairs cannot require the isopeptide bond between Lys117 of chain K and Gly76 of chain z in the tetranucleosome.",
      "AF3 可接收蛋白链和 DNA 链。在保留 H2B 与泛素各自聚合物身份时，bondedAtomPairs 无法指定四核小体中 K 链 Lys117 与小写 z 链 Gly76 之间的异肽键。"
    ]
  },
  {
    "id": "44",
    "folder": "44_Collagen",
    "title": [
      "Collagen fibril · Crosslink geometry",
      "胶原原纤维 · 特定交联状态"
    ],
    "group": [
      "Mixed or simplified model",
      "混合与简化"
    ],
    "category": [
      "Topology and assemblies",
      "拓扑与大组装"
    ],
    "question": [
      "Covalent topology",
      "共价拓扑"
    ],
    "scope": [
      "A translated triple helix places the two selected Lys Cα sites roughly 12 Å apart. Chain X sketches a possible crosslink path, with chemistry unspecified.",
      "以晶格平移 (−5, −1, −4) 生成相邻三螺旋。C 链 Lys9 到 E 链 Lys942 的 Cα 间隔约 12 Å，X 为交联路径假说。未指定交联化学。另附原始低分辨率坐标。"
    ],
    "aliases": "",
    "sources": {
      "3HR2": "https://www.rcsb.org/structure/3HR2"
    },
    "views": [
      {
        "file": "44_Collagen.pdb",
        "points": 6271,
        "gaps": 0,
        "chains": 7,
        "method": [
          "Coarse-grained refinement",
          "粗粒优化"
        ]
      },
      {
        "file": "44_Collagen_3HR2.pdb",
        "points": 3134,
        "gaps": 0,
        "chains": 3,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      }
    ],
    "background": [
      "Crosslinks between neighboring collagen triple helices contribute to the mechanical properties of fibrils. The axial offset determines which sites can approach each other.",
      "相邻胶原三螺旋之间的交联影响原纤维的力学性质。沿轴向的错位决定哪些位点可以靠近。"
    ],
    "limit": [
      "The low-resolution 3HR2 trace leaves lysine side-chain orientations and crosslink chemistry unresolved. A backbone distance can test only an initial geometric condition.",
      "低分辨率的 3HR2 骨架未给出赖氨酸侧链朝向与交联化学。骨架距离只能检验初步的空间条件。"
    ],
    "check": [
      "The modeled Cα separation between Lys9 on chain C and Lys942 on E is 12.02 Å. A sample-specific crosslink assignment and its permitted span would be needed to judge this pairing.",
      "模型中 C 链 Lys9 与 E 链 Lys942 的 Cα 距离为 12.02 Å。判断该配对是否成立，还需样品中实际交联位点及相应交联化学允许的跨度。"
    ],
    "ref": "https://doi.org/10.1073/pnas.0502718103",
    "af3": [
      "AF3 can model collagen fragments. The chosen lattice offset between neighboring triple helices and the illustrative path between Lys9 and Lys942 require external geometric constraints, while the 3HR2 trace leaves the crosslink chemistry unresolved.",
      "AF3 可以对胶原片段建模。相邻三螺旋之间选定的晶格错位和 Lys9 至 Lys942 的示意交联路径需要额外几何约束，3HR2 骨架也未给出交联的化学结构。"
    ]
  },
  {
    "id": "45",
    "folder": "45_MZ1",
    "title": [
      "MZ1 · Extended E3 assembly",
      "MZ1 · 从局部三元复合物到泛素转移几何"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Small molecules and metals",
      "小分子与金属药物"
    ],
    "question": [
      "Spatial constraints",
      "空间约束"
    ],
    "scope": [
      "Alignment on Elongin B/C and VHL adds CUL2 and RBX1 to the ternary complex. E2–ubiquitin is absent, so the transfer site remains uncertain.",
      "按 Elongin B/C 与 VHL 共有区域对齐，接入 CUL2（K）和 RBX1（R）。I 为 MZ1。仅扩展 E3 骨架，缺少 E2–Ub，不能确定转移位置。"
    ],
    "aliases": "",
    "sources": {
      "5T35+": "https://www.rcsb.org/structure/5T35",
      "5N4W": "https://www.rcsb.org/structure/5N4W"
    },
    "views": [
      {
        "file": "45_MZ1.pdb",
        "points": 10591,
        "gaps": 0,
        "chains": 7,
        "method": [
          "Restrained geometry refinement",
          "混合体系几何优化"
        ]
      },
      {
        "file": "45_MZ1_5T35_bio1.pdb",
        "points": 3730,
        "gaps": 1,
        "chains": 9,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      }
    ],
    "background": [
      "The degrader MZ1 recruits BRD4 to the VHL ubiquitin ligase. Productive protein degradation also depends on how the target approaches the ubiquitin donor.",
      "降解剂 MZ1 将 BRD4 招募到 VHL 泛素连接酶附近。蛋白能否有效降解，还与靶蛋白如何接近泛素供体有关。"
    ],
    "limit": [
      "5T35 resolves the recognition complex. The relative motion of the cullin scaffold and the position of a ubiquitin-loaded E2 introduce additional degrees of freedom.",
      "5T35 解析了识别复合物。Cullin 骨架的相对运动和携带泛素的 E2 所处的位置又引入了额外自由度。"
    ],
    "check": [
      "MZ1 lies within 4 Å of both BRD4 and VHL, and CUL2 contacts Elongin C and RBX1, supporting continuity of the extended assembly. Productive ubiquitin transfer requires additional evidence.",
      "扩展模型中，MZ1 与 BRD4 和 VHL 均存在 4 Å 以内的接触，CUL2 同时接触 Elongin C 和 RBX1，支持各模块在空间上衔接。能否发生泛素转移还需其他证据。"
    ],
    "ref": "https://doi.org/10.1038/nchembio.2329",
    "af3": [
      "AF3 can accept MZ1 and the ligase proteins. Its templates cannot rigidly preserve the 5T35 ternary interface while placing CUL2 and RBX1 exactly as in 5N4W. The missing E2–ubiquitin also leaves transfer geometry unresolved.",
      "AF3 可接收 MZ1 和连接酶蛋白。模板无法同时刚性保留 5T35 三元结合界面，并让 CUL2 和 RBX1 严格采用 5N4W 中的位置。缺少 E2–泛素也限制了对转移几何的判断。"
    ]
  },
  {
    "id": "46",
    "folder": "46_Abraxane",
    "title": [
      "Abraxane · Albumin-bound paclitaxel",
      "白蛋白结合型紫杉醇颗粒"
    ],
    "group": [
      "Mixed or simplified model",
      "混合与简化"
    ],
    "category": [
      "Nanoformulations and cell therapies",
      "纳米制剂与细胞药物"
    ],
    "question": [
      "Large assemblies",
      "超大体系"
    ],
    "scope": [
      "An illustrative 130 nm particle uses points for albumin centers and drug-rich regions. Separate structures describe albumin and paclitaxel. Point counts encode display density.",
      "约 130 nm 颗粒，ALB 为白蛋白中心，PTX 为药物富集区标记。另附白蛋白与紫杉醇各自的原子坐标。采样点数量只控制图形密度，不能解读为实际化学计量。"
    ],
    "aliases": "",
    "sources": {
      "ABRAXANE": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=24d10449-2936-4cd3-b7db-a7683db721e4",
      "1AO6": "https://www.rcsb.org/structure/1AO6",
      "PubChem:36314": "https://pubchem.ncbi.nlm.nih.gov/compound/36314"
    },
    "views": [
      {
        "file": "46_Abraxane.pdb",
        "points": 5386,
        "gaps": 0,
        "chains": 12,
        "method": [
          "Coarse-grained refinement",
          "粗粒优化"
        ]
      },
      {
        "file": "46_Abraxane_albumin.pdb",
        "points": 4599,
        "gaps": 0,
        "chains": 1,
        "method": [
          "Restrained geometry refinement",
          "混合体系几何优化"
        ]
      },
      {
        "file": "46_Abraxane_paclitaxel.pdb",
        "points": 62,
        "gaps": 0,
        "chains": 1,
        "method": [
          "MMFF94s",
          "MMFF94s"
        ]
      }
    ],
    "background": [
      "Abraxane is a nanoparticle formulation that carries the anticancer drug paclitaxel with albumin. Its size describes a population of particles.",
      "Abraxane 是一种由白蛋白携带抗癌药物紫杉醇的纳米制剂。标示的粒径反映的是颗粒群体的特征。"
    ],
    "limit": [
      "Many arrangements of protein and amorphous drug can have the same diameter. The structures of isolated albumin and paclitaxel leave the internal distribution ambiguous.",
      "蛋白与无定形药物的多种排布都能产生相同粒径。单独的白蛋白和紫杉醇结构无法确定颗粒内部的分布。"
    ],
    "check": [
      "The points span about 129.9 nm along each axis, as expected from the size restraint. The locations of drug-rich regions remain illustrative.",
      "受粒径约束，采样点沿三个方向的跨度均约 129.9 nm，符合设定尺度。药物富集区的位置仅供示意。"
    ],
    "ref": "https://doi.org/10.1371/journal.pone.0131429",
    "af3": [
      "AF3 can model albumin with paclitaxel as a ligand. Its molecular inputs cannot directly encode a 130 nm particle envelope or the distribution of amorphous drug within the formulation, which the cutaway illustrates with sampling points.",
      "AF3 可以把紫杉醇作为配体与白蛋白一起建模。其分子输入无法直接描述直径 130 nm 的颗粒外形或制剂内部无定形药物的分布，剖视图用采样点示意这些特征。"
    ]
  },
  {
    "id": "47",
    "folder": "47_Microtubule",
    "title": [
      "Ciliary doublet microtubule",
      "纤毛双联微管 · 不规则重复"
    ],
    "group": [
      "Experimental reference",
      "实验坐标"
    ],
    "category": [
      "Topology and assemblies",
      "拓扑与大组装"
    ],
    "question": [
      "Large assemblies",
      "超大体系"
    ],
    "scope": [
      "The resolved repeat contains 1,358,547 atoms. The full assembly underwent local geometric refinement and is also divided into 16 PDB parts.",
      "纤毛双联微管的已解析重复单元。保留原装配的非等价组分。完整 CIF 含 1,358,547 个原子，PDB 分为 16 片。主文件为局部优化后的完整装配。主文件以 gzip 压缩。"
    ],
    "aliases": "",
    "sources": {
      "6U42+": "https://www.rcsb.org/structure/6U42"
    },
    "views": [
      {
        "file": "47_Microtubule_6U42_relaxed.cif.gz",
        "points": 1358547,
        "label": [
          "Full assembly · mmCIF",
          "完整装配 · mmCIF"
        ]
      },
      {
        "file": "47_Microtubule_6U42_bio1_part01.pdb",
        "points": 87538,
        "gaps": 19,
        "chains": 56,
        "method": [
          "Locally revised experimental coordinates",
          "实验坐标局部修订"
        ]
      },
      {
        "file": "47_Microtubule_6U42_bio1_part02.pdb",
        "points": 86794,
        "gaps": 24,
        "chains": 60,
        "method": [
          "Locally revised experimental coordinates",
          "实验坐标局部修订"
        ]
      },
      {
        "file": "47_Microtubule_6U42_bio1_part03.pdb",
        "points": 89945,
        "gaps": 18,
        "chains": 56,
        "method": [
          "Locally revised experimental coordinates",
          "实验坐标局部修订"
        ]
      },
      {
        "file": "47_Microtubule_6U42_bio1_part04.pdb",
        "points": 84809,
        "gaps": 14,
        "chains": 62,
        "method": [
          "Locally revised experimental coordinates",
          "实验坐标局部修订"
        ]
      },
      {
        "file": "47_Microtubule_6U42_bio1_part05.pdb",
        "points": 80591,
        "gaps": 9,
        "chains": 62,
        "method": [
          "Locally revised experimental coordinates",
          "实验坐标局部修订"
        ]
      },
      {
        "file": "47_Microtubule_6U42_bio1_part06.pdb",
        "points": 86888,
        "gaps": 14,
        "chains": 56,
        "method": [
          "Locally revised experimental coordinates",
          "实验坐标局部修订"
        ]
      },
      {
        "file": "47_Microtubule_6U42_bio1_part07.pdb",
        "points": 81121,
        "gaps": 13,
        "chains": 62,
        "method": [
          "Locally revised experimental coordinates",
          "实验坐标局部修订"
        ]
      },
      {
        "file": "47_Microtubule_6U42_bio1_part08.pdb",
        "points": 87777,
        "gaps": 16,
        "chains": 62,
        "method": [
          "Locally revised experimental coordinates",
          "实验坐标局部修订"
        ]
      },
      {
        "file": "47_Microtubule_6U42_bio1_part09.pdb",
        "points": 87799,
        "gaps": 13,
        "chains": 62,
        "method": [
          "Locally revised experimental coordinates",
          "实验坐标局部修订"
        ]
      },
      {
        "file": "47_Microtubule_6U42_bio1_part10.pdb",
        "points": 84569,
        "gaps": 18,
        "chains": 62,
        "method": [
          "Locally revised experimental coordinates",
          "实验坐标局部修订"
        ]
      },
      {
        "file": "47_Microtubule_6U42_bio1_part11.pdb",
        "points": 87409,
        "gaps": 17,
        "chains": 62,
        "method": [
          "Locally revised experimental coordinates",
          "实验坐标局部修订"
        ]
      },
      {
        "file": "47_Microtubule_6U42_bio1_part12.pdb",
        "points": 88497,
        "gaps": 11,
        "chains": 60,
        "method": [
          "Locally revised experimental coordinates",
          "实验坐标局部修订"
        ]
      },
      {
        "file": "47_Microtubule_6U42_bio1_part13.pdb",
        "points": 86275,
        "gaps": 15,
        "chains": 62,
        "method": [
          "Locally revised experimental coordinates",
          "实验坐标局部修订"
        ]
      },
      {
        "file": "47_Microtubule_6U42_bio1_part14.pdb",
        "points": 84241,
        "gaps": 10,
        "chains": 62,
        "method": [
          "Locally revised experimental coordinates",
          "实验坐标局部修订"
        ]
      },
      {
        "file": "47_Microtubule_6U42_bio1_part15.pdb",
        "points": 86011,
        "gaps": 11,
        "chains": 62,
        "method": [
          "Locally revised experimental coordinates",
          "实验坐标局部修订"
        ]
      },
      {
        "file": "47_Microtubule_6U42_bio1_part16.pdb",
        "points": 68283,
        "gaps": 18,
        "chains": 53,
        "method": [
          "Locally revised experimental coordinates",
          "实验坐标局部修订"
        ]
      }
    ],
    "background": [
      "Ciliary doublet microtubules form a scaffold for movement. Proteins bound along the tubulin lattice follow several different repeat patterns.",
      "纤毛双联微管为纤毛运动提供支架。沿微管蛋白晶格分布的附属蛋白有多种不同的重复周期。"
    ],
    "limit": [
      "Copying a single tubulin unit would erase the distinct positions of accessory proteins. Legacy PDB fields also limit chain identifiers in a large repeat.",
      "直接复制一个微管蛋白单元会丢失附属蛋白各自的位置差异。传统 PDB 的链标识字段也难以容纳这样的大型重复单元。"
    ],
    "check": [
      "The partition map preserves 961 distinct source chain identifiers, including nonpolymer entries, and the atom totals match the complete 6U42 repeat. The local edits still require validation against the density map.",
      "分片映射保留了 961 个不同的原始链标识，其中包括非聚合物条目，分片原子数之和也与完整的 6U42 重复单元一致。局部修整结果仍需对照密度图验证。"
    ],
    "ref": "https://doi.org/10.1016/j.cell.2019.09.030",
    "af3": [
      "The 6U42 doublet repeat contains at least 172,054 modeled standard amino acid residues, far beyond the 5,000-token AlphaFold Server limit. AF3 can address smaller subcomplexes, while the archived repeat also specifies distinct positions for hundreds of chains.",
      "6U42 双联微管重复单元至少含有 172,054 个已建模的标准氨基酸残基，远超 AlphaFold Server 的 5,000 token 上限。AF3 可以处理较小的子复合物，完整归档还记录了数百条链各自的位置。"
    ]
  },
  {
    "id": "48",
    "folder": "48_Ex3",
    "title": [
      "Ex3 · EGFR × CD3",
      "Ex3 · EGFR × CD3 双抗"
    ],
    "group": [
      "Experimental reference",
      "实验坐标"
    ],
    "category": [
      "T-cell engagers",
      "TCE"
    ],
    "question": [
      "Spatial constraints",
      "空间约束"
    ],
    "scope": [
      "Six ternary complexes cover the HL and LH domain orders in closed, middle and open states. The deposited models use simplified side chains, including polyalanine regions.",
      "Ex3 系列装配，保留各条目原有的多聚丙氨酸或简化侧链表示。"
    ],
    "aliases": "",
    "sources": {
      "9IP8": "https://www.rcsb.org/structure/9IP8",
      "9IP9": "https://www.rcsb.org/structure/9IP9",
      "9IPA": "https://www.rcsb.org/structure/9IPA",
      "9IPC": "https://www.rcsb.org/structure/9IPC",
      "9IPD": "https://www.rcsb.org/structure/9IPD",
      "9IPE": "https://www.rcsb.org/structure/9IPE"
    },
    "views": [
      {
        "file": "48_Ex3_9IP8.pdb",
        "label": [
          "9IP8 · HL closed",
          "9IP8 · HL 闭合"
        ],
        "points": 5610,
        "gaps": 9,
        "chains": 3,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      },
      {
        "file": "48_Ex3_9IP9.pdb",
        "label": [
          "9IP9 · HL middle",
          "9IP9 · HL 中间"
        ],
        "points": 5610,
        "gaps": 9,
        "chains": 3,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      },
      {
        "file": "48_Ex3_9IPA.pdb",
        "label": [
          "9IPA · HL open",
          "9IPA · HL 开放"
        ],
        "points": 5610,
        "gaps": 9,
        "chains": 3,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      },
      {
        "file": "48_Ex3_9IPC.pdb",
        "label": [
          "9IPC · LH closed",
          "9IPC · LH 闭合"
        ],
        "points": 5758,
        "gaps": 6,
        "chains": 3,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      },
      {
        "file": "48_Ex3_9IPD.pdb",
        "label": [
          "9IPD · LH middle",
          "9IPD · LH 中间"
        ],
        "points": 5753,
        "gaps": 6,
        "chains": 3,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      },
      {
        "file": "48_Ex3_9IPE.pdb",
        "label": [
          "9IPE · LH open",
          "9IPE · LH 开放"
        ],
        "points": 5753,
        "gaps": 6,
        "chains": 3,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      }
    ],
    "background": [
      "Ex3 links EGFR and CD3. Its two variable-domain orders provide an experimental comparison of how domain order changes antigen spacing.",
      "Ex3 同时结合 EGFR 和 CD3。两种可变域排列的实验结构可用于比较结构域顺序与抗原间距的关系。"
    ],
    "limit": [
      "A single structure misses the differences between conformational states. Different amounts of resolved antigen can also shift a calculated centroid.",
      "单个结构无法反映不同构象状态的差异。各条目中抗原的可见范围不同，也会使计算出的几何中心发生偏移。"
    ],
    "check": [
      "Using 508 shared EGFR and 168 shared CD3 Cα sites, LH exceeds HL in antigen centroid distance by 14.96, 13.15 and 8.50 Å in the closed, middle and open pairs. Membrane spacing remains unknown.",
      "取共同可见的 508 个 EGFR 和 168 个 CD3 的 Cα 位点，闭合、中间、开放三组中 LH 型抗原中心距分别比 HL 型大 14.96、13.15 和 8.50 Å。这项几何比较只涉及抗原，膜间距仍未知。"
    ],
    "ref": "https://doi.org/10.1016/j.celrep.2025.115965",
    "af3": [
      "AF3 can model Ex3 with EGFR and CD3 for either domain order. Sampling several predictions does not guarantee one structure for each deposited state, so a matched comparison of all six antigen separations requires the experimental coordinates.",
      "AF3 可以模拟两种域顺序的 Ex3 与 EGFR、CD3 形成的复合物。多次采样也未必能逐一覆盖归档的三种状态，因此这里配对比较六个抗原中心距时采用了实验坐标。"
    ]
  },
  {
    "id": "49",
    "folder": "49_Tarlatamab",
    "title": [
      "Tarlatamab · DLL3 × CD3",
      "Tarlatamab · DLL3 × CD3"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "T-cell engagers",
      "TCE"
    ],
    "question": [
      "Spatial constraints",
      "空间约束"
    ],
    "scope": [
      "A 982-residue fusion combines tandem scFvs with single-chain Fc. The scFv structures come from ABodyBuilder2. Relative domain orientations are modeled.",
      "DLL3 × CD3 串联 scFv 加单链 Fc，共 982 aa。scFv 来自 ABodyBuilder2。域间角度为假设。"
    ],
    "aliases": "tarlatamab / AMG 757 / AMG757 / Imdelltra",
    "sources": {
      "1E4K": "https://www.rcsb.org/structure/1E4K",
      "D12234": "https://www.kegg.jp/entry/D12234",
      "CHEMBL5095292": "https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL5095292"
    },
    "views": [
      {
        "file": "49_Tarlatamab.pdb",
        "points": 7411,
        "gaps": 0,
        "chains": 1,
        "method": [
          "Amber ff14SB",
          "Amber ff14SB"
        ]
      }
    ],
    "background": [
      "Tarlatamab recruits T cells to DLL3-expressing small-cell lung cancer cells. A single-chain Fc module extends its time in circulation.",
      "Tarlatamab 招募 T 细胞接近表达 DLL3 的小细胞肺癌细胞。单链 Fc 模块有助于延长药物在体内的循环时间。"
    ],
    "limit": [
      "The Fc module takes up space near the two binding modules. Its orientation relative to the two cell surfaces depends on the linkers and the DLL3 and CD3 epitopes.",
      "Fc 模块在两个结合模块附近占据一定空间。它相对两侧细胞膜的朝向取决于连接肽及 DLL3 和 CD3 的表位位置。"
    ],
    "check": [
      "Disulfides join Cys506 to Cys761 and Cys509 to Cys764 within the same chain, bringing the two Fc segments together. Whether this pose leaves room for both cell surfaces is untested.",
      "同一条链内，Cys506 与 Cys761、Cys509 与 Cys764 分别形成二硫键，使两段 Fc 靠在一起。该姿态能否容纳两侧细胞膜仍待检验。"
    ],
    "ref": "https://doi.org/10.1200/jco.22.02823",
    "af3": [
      "AF3 can process tarlatamab’s 982-residue chain. The input cannot lock the single-chain Fc orientation relative to both scFvs while enforcing the membrane clearance needed for the DLL3 and CD3 binding sites to engage simultaneously.",
      "AF3 可处理 Tarlatamab 的 982 残基长链。原生输入无法同时锁定单链 Fc 相对两个 scFv 的朝向，并限定双膜间的空间以容纳 DLL3 与 CD3 同时结合。"
    ]
  },
  {
    "id": "50",
    "folder": "50_Tebentafusp",
    "title": [
      "Tebentafusp · TCR–anti-CD3 fusion",
      "Tebentafusp · TCR–抗 CD3 融合物"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "T-cell engagers",
      "TCE"
    ],
    "question": [
      "Spatial constraints",
      "空间约束"
    ],
    "scope": [
      "A TCR α chain pairs with an anti-CD3 scFv–TCR β fusion. 6VM7 supplies the TCR fold only. The interdomain angle is hypothetical.",
      "TCR α 链与抗 CD3 scFv–TCR β 融合链。6VM7 仅提供 TCR 折叠参照，未引入异源肽。scFv 来自 ABodyBuilder2。域间角度为假设。"
    ],
    "aliases": "tebentafusp / Kimmtrak / ImmTAC / IMCgp100",
    "sources": {
      "6VM7": "https://www.rcsb.org/structure/6VM7",
      "CHEMBL4297990": "https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL4297990"
    },
    "views": [
      {
        "file": "50_Tebentafusp.pdb",
        "points": 5365,
        "gaps": 0,
        "chains": 2,
        "method": [
          "Amber ff14SB",
          "Amber ff14SB"
        ]
      }
    ],
    "background": [
      "Tebentafusp recruits T cells through CD3 while recognizing a gp100 peptide presented by HLA-A*02:01 on melanoma cells.",
      "Tebentafusp 识别黑色素瘤细胞表面由 HLA-A*02:01 呈递的 gp100 肽，并通过 CD3 招募 T 细胞。"
    ],
    "limit": [
      "The peptide and its presenting HLA jointly define the TCR binding surface. A TCR fold borrowed from another complex leaves peptide-specific contacts and the approach to CD3 uncertain.",
      "抗原肽与呈递它的 HLA 共同构成 TCR 识别面。来自其他复合物的 TCR 折叠参照无法确定肽特异性接触或接近 CD3 的方向。"
    ],
    "check": [
      "A 2.033 Å disulfide between Cys157 and Cys427 supports pairing of the 195-residue α chain and the 500-residue fusion chain. The gp100–HLA docking pose remains unresolved here.",
      "195 残基的 α 链与 500 残基的融合链通过 Cys157 和 Cys427 相连，硫原子间距 2.033 Å，符合链间配对的预期。模型尚未确定 gp100–HLA 的结合姿态。"
    ],
    "ref": "https://doi.org/10.1158/1078-0432.ccr-20-1247",
    "af3": [
      "AF3 accepts TCR chains, peptide and HLA. The unrelated 6VM7 template supplies a fold, while the gp100-specific docking pose and the orientation of the linked anti-CD3 module across a second membrane require independent constraints.",
      "AF3 能接收 TCR 链、肽和 HLA。来自另一复合物的 6VM7 只提供折叠参照，gp100 特异性结合姿态和相连抗 CD3 模块接近对侧细胞膜的方向仍需独立约束。"
    ]
  },
  {
    "id": "51",
    "folder": "51_Amivantamab",
    "title": [
      "Amivantamab · EGFR × MET",
      "Amivantamab · EGFR × MET"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Bispecific and multivalent antibodies",
      "BsAb 与多价抗体"
    ],
    "question": [
      "Spatial constraints",
      "空间约束"
    ],
    "scope": [
      "The unbound bispecific model contains two reconstructed arms with ABodyBuilder2 variable domains. Fc glycans are omitted.",
      "H/L 与 K/M 分别为两臂。EGFR × MET 双抗。游离态，Fv 使用 ABodyBuilder2 单模型。抗体按序列重建，未加 Fc 糖链。"
    ],
    "aliases": "",
    "sources": {
      "1HZH": "https://www.rcsb.org/structure/1HZH",
      "CHEMBL4297774": "https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL4297774"
    },
    "views": [
      {
        "file": "51_Amivantamab.pdb",
        "points": 10271,
        "gaps": 0,
        "chains": 4,
        "method": [
          "Amber ff14SB",
          "Amber ff14SB"
        ]
      }
    ],
    "background": [
      "Amivantamab targets the receptor tyrosine kinases EGFR and MET, two signaling pathways implicated in lung cancer.",
      "埃万妥单抗靶向 EGFR 和 MET 两种受体酪氨酸激酶，二者参与肺癌相关的信号传导。"
    ],
    "limit": [
      "The MET–Fab complex in 6WVZ constrains one arm. Simultaneous binding on a cell depends on the height and tilt of both receptors and their separation along the membrane.",
      "6WVZ 的 MET–Fab 复合物为其中一臂提供参照。能否在同一细胞表面同时结合，取决于两个受体的高度、倾角和沿膜面的间距。"
    ],
    "check": [
      "Each heavy chain has a disulfide to its partner light chain. The N-terminal heavy-chain Cα atoms are 134.1 Å apart in this pose, a measure of arm spread that varies with the hinge.",
      "两条重链各有一条二硫键连接对应轻链。这一姿态下，两重链首个残基的 Cα 相距 134.1 Å，反映了双臂的张开程度，铰链转动会改变这个距离。"
    ],
    "ref": "https://doi.org/10.1016/j.jbc.2021.100641",
    "af3": [
      "AF3 can propose a free amivantamab conformation. The MET interface in 6WVZ leaves EGFR placement open, and the native input cannot fix both receptor anchors at a chosen distance on one membrane while requiring dual engagement.",
      "AF3 可预测埃万妥单抗的游离构象。6WVZ 的 MET 界面无法确定 EGFR 的位置，原生输入也无法在要求双臂同时结合的条件下，把两个受体的锚点固定在同一膜面的指定间距。"
    ]
  },
  {
    "id": "52",
    "folder": "52_Faricimab",
    "title": [
      "Faricimab · VEGF-A × Ang-2",
      "Faricimab · VEGF-A × Ang-2"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Bispecific and multivalent antibodies",
      "BsAb 与多价抗体"
    ],
    "question": [
      "Conformational ensembles",
      "构象集合"
    ],
    "scope": [
      "The unbound CrossMAb uses related immunoglobulin folds to approximate the exchanged region. Each variable domain has one modeled conformation.",
      "H/L 与 K/M 分别为两臂。VEGF-A × Ang-2 CrossMAb，交换区按相似免疫球蛋白折叠近似。游离态，Fv 使用 ABodyBuilder2 单模型。抗体按序列重建，未加 Fc 糖链。"
    ],
    "aliases": "faricimab / Vabysmo",
    "sources": {
      "1HZH": "https://www.rcsb.org/structure/1HZH",
      "CHEMBL4297750": "https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL4297750"
    },
    "views": [
      {
        "file": "52_Faricimab.pdb",
        "points": 10316,
        "gaps": 0,
        "chains": 4,
        "method": [
          "Amber ff14SB",
          "Amber ff14SB"
        ]
      }
    ],
    "background": [
      "Faricimab inhibits VEGF-A and angiopoietin-2 in retinal vascular disease. Each arm recognizes a different soluble ligand.",
      "法瑞西单抗用于视网膜血管疾病，两个结合臂分别识别可溶性配体 VEGF-A 和血管生成素 2。"
    ],
    "limit": [
      "The exchanged antibody domains complicate chain assignment. The oligomeric states of both ligands also affect the space available to the hinge.",
      "抗体结构域发生交换，增加了链配对判断的难度。两种配体的寡聚状态还会影响铰链可活动的空间。"
    ],
    "check": [
      "The disulfide linking residue 360 on H to 365 on K and the two heavy–light links support chain pairing. The swapped region and dual-ligand poses need independent structural evidence.",
      "H 链第 360 位与 K 链第 365 位的二硫键，以及两条重轻链间连接，支持模型中的链配对。交换区及双配体结合姿态仍需独立结构证据。"
    ],
    "ref": "https://doi.org/10.1016/j.ophtha.2019.03.023",
    "af3": [
      "AF3 can accept the four CrossMAb chains with their exchanged domains. Predicting one pose cannot determine how often VEGF-A and angiopoietin-2 occupy both arms together or how ligand oligomerization changes the hinge ensemble.",
      "AF3 可接收带结构域交换的四条 CrossMAb 链。单个预测姿态无法给出 VEGF-A 与血管生成素 2 同时占据两臂的概率，也无法说明配体寡聚化如何改变铰链的构象分布。"
    ]
  },
  {
    "id": "53",
    "folder": "53_Ozoralizumab",
    "title": [
      "Ozoralizumab · TNF and albumin",
      "Ozoralizumab · TNFα × 白蛋白"
    ],
    "group": [
      "Experimental reference",
      "实验坐标"
    ],
    "category": [
      "Bispecific and multivalent antibodies",
      "BsAb 与多价抗体"
    ],
    "question": [
      "Spatial constraints",
      "空间约束"
    ],
    "scope": [
      "The experimental complex contains ozoralizumab, a TNF trimer and albumin.",
      "Ozoralizumab、TNF 三聚体和白蛋白复合物。"
    ],
    "aliases": "",
    "sources": {
      "21TV": "https://www.rcsb.org/structure/21TV"
    },
    "views": [
      {
        "file": "53_Ozoralizumab_21TV.pdb",
        "points": 6549,
        "gaps": 6,
        "chains": 5,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      }
    ],
    "background": [
      "Ozoralizumab places an albumin-binding domain between two TNF-binding domains, combining TNF neutralization with prolonged circulation.",
      "Ozoralizumab 在两个 TNF 结合域之间插入一个白蛋白结合域，兼顾 TNF 中和与体内循环时间。"
    ],
    "limit": [
      "The separate interfaces in 8Z8M and 8Z8V leave the angle of albumin relative to the TNF trimer uncertain. The two flexible linkers can permit several relative poses.",
      "8Z8M 和 8Z8V 分别给出局部界面，无法确定白蛋白相对 TNF 三聚体的角度。两段柔性接头允许多种相对姿态。"
    ],
    "check": [
      "Cryo-EM entry 21TV shows both end domains bound to one TNF trimer while the central domain binds albumin. Chain A has coordinate gaps after residues 113 and 239, leaving both linker paths incomplete.",
      "冷冻电镜结构 21TV 显示，两端结构域同时结合一个 TNF 三聚体，中间域结合白蛋白。A 链在第 113 和 239 位之后各有一处坐标缺口，两段连接肽的路径仍不完整。"
    ],
    "ref": "https://doi.org/10.1016/j.bbrc.2026.153572",
    "af3": [
      "AF3 can model the TNF-binding and albumin-binding domains. Separate templates 8Z8M and 8Z8V cannot force both outer domains onto the same TNF trimer while retaining the albumin orientation observed in the 21TV complex.",
      "AF3 可模拟结合 TNF 和白蛋白的各个结构域。单独的 8Z8M 和 8Z8V 模板无法强制两端结构域同时结合一个 TNF 三聚体，并保留 21TV 中观察到的白蛋白朝向。"
    ]
  },
  {
    "id": "54",
    "folder": "54_Caplacizumab",
    "title": [
      "Caplacizumab · Tandem VHHs",
      "Caplacizumab · 串联纳米抗体"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Bispecific and multivalent antibodies",
      "BsAb 与多价抗体"
    ],
    "question": [
      "Spatial constraints",
      "空间约束"
    ],
    "scope": [
      "Two VHHs share an Ala–Ala–Ala linker in a 259-residue chain. The model proposes one relative angle.",
      "两个 VHH 经 AAA 串联，259 aa。域间角度为假设。"
    ],
    "aliases": "",
    "sources": {
      "7EOW": "https://www.rcsb.org/structure/7EOW",
      "CHEMBL2109624": "https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL2109624"
    },
    "views": [
      {
        "file": "54_Caplacizumab.pdb",
        "points": 1960,
        "gaps": 0,
        "chains": 1,
        "method": [
          "Amber ff14SB",
          "Amber ff14SB"
        ]
      }
    ],
    "background": [
      "Caplacizumab blocks platelet binding to the A1 domain of von Willebrand factor in acquired thrombotic thrombocytopenic purpura.",
      "Caplacizumab用于获得性血栓性血小板减少性紫癜，通过结合血管性血友病因子 A1 域阻断血小板黏附。"
    ],
    "limit": [
      "7EOW captures a single binding module with one A1 domain. Simultaneous binding by both modules depends on how adjacent A1 domains sit in the multimer.",
      "7EOW 捕获了单个结合模块与一个 A1 域的复合物。两个模块能否同时结合，取决于多聚体中相邻 A1 域的相对位置。"
    ],
    "check": [
      "Both 128-residue modules have identical sequences, with four continuous peptide bonds of 1.339–1.344 Å across the three-alanine linker. The distance between occupied A1 sites remains unknown.",
      "两个 128 残基模块的序列完全相同，跨越三丙氨酸接头的四条肽键长 1.339–1.344 Å，支持肽链连续性。实际被占用的两个 A1 位点之间的距离仍未知。"
    ],
    "ref": "https://doi.org/10.1016/j.bbrc.2021.06.030",
    "af3": [
      "AF3 can model the tandem VHH chain. The single A1–VHH interface in 7EOW leaves the relative angle between neighboring A1 domains unspecified, so it cannot establish which sites the three-alanine linker allows both modules to reach together.",
      "AF3 可模拟串联 VHH 链。7EOW 的单个 A1–VHH 界面没有限定相邻 A1 域的夹角，因此无法据此判断三丙氨酸接头允许两个模块同时够到哪些位点。"
    ]
  },
  {
    "id": "55",
    "folder": "55_Rilonacept",
    "title": [
      "Rilonacept · IL-1 trap",
      "Rilonacept · 双受体域 IL-1 Trap"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Fusion proteins",
      "融合蛋白"
    ],
    "question": [
      "Spatial constraints",
      "空间约束"
    ],
    "scope": [
      "Each 880-residue chain carries IL1RAcP and IL1R1 ectodomains in tandem. The model uses an open arrangement and omits glycans.",
      "IL1RAcP 和 IL1R1 两个胞外域串联，域间连接采用开放态假说。每链 880 aa。保留序列，缺失区和结构域之间的摆放为计算假设，省略糖链。"
    ],
    "aliases": "rilonacept / Arcalyst",
    "sources": {
      "1E4K": "https://www.rcsb.org/structure/1E4K",
      "4DEP": "https://www.rcsb.org/structure/4DEP",
      "CHEMBL1201830": "https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL1201830"
    },
    "views": [
      {
        "file": "55_Rilonacept.pdb",
        "points": 14174,
        "gaps": 0,
        "chains": 2,
        "method": [
          "Amber ff14SB",
          "Amber ff14SB"
        ]
      }
    ],
    "background": [
      "Rilonacept traps IL-1 using binding domains from the signaling receptor and its accessory protein.",
      "Rilonacept 利用 IL-1 受体及其辅助蛋白的结合域捕获 IL-1。"
    ],
    "limit": [
      "In 4DEP these domains approach the cytokine on separate chains. Joining them in tandem changes which orientations the linker can reach.",
      "在 4DEP 中，两个受体域分属不同链，从两侧接触细胞因子。串联后，连接肽的长度和走向会限制两个域的相对取向。"
    ],
    "check": [
      "Interchain disulfides at Cys659 and Cys662 span 2.032 and 2.030 Å, supporting the modeled dimer. Whether both domains can clasp one IL-1 molecule remains open.",
      "模型中 Cys659 和 Cys662 形成的两条链间二硫键分别长 2.032 和 2.030 Å，支持二聚体的连接方式。两个域能否同时包夹一个 IL-1 分子仍待验证。"
    ],
    "ref": "https://doi.org/10.1038/nsmb.2260",
    "af3": [
      "AF3 can model both IL-1 receptor domains and Fc. Its input offers no direct constraint to hold the tandem domains in the selected open arrangement or specify whether one chain or two should capture IL-1.",
      "AF3 可以预测两个 IL-1 受体域和 Fc，但输入中没有直接约束来固定串联域的开放构象，也难以指定由一条链还是两条链共同捕获 IL-1。"
    ]
  },
  {
    "id": "56",
    "folder": "56_Abatacept",
    "title": [
      "Abatacept · CTLA-4–Fc",
      "Abatacept · CTLA-4–Fc"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Fusion proteins",
      "融合蛋白"
    ],
    "question": [
      "Spatial constraints",
      "空间约束"
    ],
    "scope": [
      "The dimer uses the mature CTLA-4–Fc sequence after removal of 25 precursor residues. The model omits glycans and proposes one domain arrangement.",
      "CTLA4–Fc，同源二聚体。去除 ChEMBL 前体前 25 位。每链 358 aa。保留序列，缺失区和结构域之间的摆放为计算假设，省略糖链。"
    ],
    "aliases": "",
    "sources": {
      "1E4K": "https://www.rcsb.org/structure/1E4K",
      "1I8L": "https://www.rcsb.org/structure/1I8L",
      "CHEMBL1201823": "https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL1201823"
    },
    "views": [
      {
        "file": "56_Abatacept.pdb",
        "points": 5552,
        "gaps": 0,
        "chains": 2,
        "method": [
          "Amber ff14SB",
          "Amber ff14SB"
        ]
      }
    ],
    "background": [
      "Abatacept binds CD80 and CD86 to reduce the costimulatory signal that activates T cells.",
      "阿巴西普结合 CD80 和 CD86，减弱激活 T 细胞所需的共刺激信号。"
    ],
    "limit": [
      "A CTLA-4 binding interface gives a local orientation. Simultaneous engagement by two arms also depends on the hinge and ligand spacing on the cell surface.",
      "CTLA-4 的结合界面只能限定局部朝向。两臂能否同时结合，还取决于铰链构象和细胞表面配体的间距。"
    ],
    "check": [
      "The model draws on the CTLA-4–CD80 interface in 1I8L and the Fc structure in 1E4K. A 2.032 Å Cys121 bridge joins the two chains, leaving the spacing of membrane-bound partners unresolved.",
      "模型参考了 1I8L 的 CTLA-4–CD80 界面和 1E4K 的 Fc 结构。两条链由长 2.032 Å 的 Cys121 二硫键相连，膜上两个配体的间距仍是未知量。"
    ],
    "ref": "https://doi.org/10.1038/35069118",
    "af3": [
      "AF3 can model CTLA-4–Fc and its CD80 or CD86 partners. A prediction of soluble domains leaves the membrane anchor positions unspecified, so it cannot directly test two-arm engagement at a chosen cell-surface spacing.",
      "AF3 可以预测 CTLA-4–Fc 及其与 CD80 或 CD86 的复合物。可溶域预测未指定膜锚位置，无法直接检验在给定细胞表面间距下两臂能否同时结合。"
    ]
  },
  {
    "id": "57",
    "folder": "57_Asfotase",
    "title": [
      "Asfotase alfa · Enzyme–Fc fusion",
      "Asfotase alfa · 酶–Fc–骨靶向肽"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Fusion proteins",
      "融合蛋白"
    ],
    "question": [
      "Spatial constraints",
      "空间约束"
    ],
    "scope": [
      "Two 726-residue TNAP–Fc chains end in acidic D10 tails. Their relative orientation is illustrative. Glycans are omitted.",
      "两份 TNAP–Fc–酸性尾，含 C 端 D10 区。酶域相对取向为示例。每链 726 aa。保留序列，缺失区和结构域之间的摆放为计算假设，省略糖链。"
    ],
    "aliases": "asfotase alfa / Strensiq",
    "sources": {
      "1E4K": "https://www.rcsb.org/structure/1E4K",
      "7YIV": "https://www.rcsb.org/structure/7YIV",
      "CHEMBL2108311": "https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL2108311"
    },
    "views": [
      {
        "file": "57_Asfotase.pdb",
        "points": 11338,
        "gaps": 0,
        "chains": 2,
        "method": [
          "Amber ff14SB",
          "Amber ff14SB"
        ]
      }
    ],
    "background": [
      "Asfotase alfa replaces deficient alkaline phosphatase in hypophosphatasia. An acidic peptide helps direct the enzyme to bone mineral.",
      "Asfotase alfa 用于低磷酸酯酶症的酶替代治疗，酸性肽帮助酶定位到骨矿物表面。"
    ],
    "limit": [
      "The enzyme structure alone leaves the flexible tail’s adsorption geometry and the exposure of the active site at the mineral surface undetermined.",
      "仅凭酶结构，难以判断柔性尾部如何吸附于矿物表面，以及吸附后活性位点是否仍朝向溶液。"
    ],
    "check": [
      "The catalytic domain follows 7YIV and residues 717–726 form the expected ten-Asp tail. The mineral surface is absent, so the pose cannot establish adsorption strength.",
      "催化域以 7YIV 为参照，第 717–726 位连续十个 Asp 与骨靶向尾部的设计吻合。模型未加入矿物表面，无法据此判断吸附强度。"
    ],
    "ref": "https://doi.org/10.1358/dot.2016.52.5.2482878",
    "af3": [
      "AF3 can accept the TNAP–Fc sequence with its ten terminal aspartates. The input lacks a mineral surface and an adsorption constraint to orient both tails, leaving the enzyme’s active-site exposure at the bone interface unresolved.",
      "AF3 可接收含末端十个天冬氨酸的 TNAP–Fc 序列。输入中缺少矿物表面及固定两条尾部吸附方向的约束，难以直接判断酶活性位点在骨表面的暴露程度。"
    ]
  },
  {
    "id": "58",
    "folder": "58_Vutrisiran",
    "title": [
      "Vutrisiran · GalNAc–siRNA",
      "Vutrisiran · 三价 GalNAc–siRNA"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "siRNA and nucleic acids",
      "siRNA 与核酸"
    ],
    "question": [
      "Covalent topology",
      "共价拓扑"
    ],
    "scope": [
      "A 21/23-nt duplex carries triantennary GalNAc at the sense-strand 3′ end. A second structure aligns one branch to the ASGPR sugar site in 9G76.",
      "21/23 nt 双链，S 链 3′ 端连接三价 GalNAc，另附 ASGPR 单分支叠合假说。以 X 链 C47 所在糖环为参照，近似叠合至 9G76 的 NGA。未进行多价对接。由 1RNA 螺旋步长构造。硫代位点采用单一示意方向，未加入反离子。修饰见 sequence.txt。"
    ],
    "aliases": "vutrisiran / Amvuttra",
    "sources": {
      "1RNA": "https://www.rcsb.org/structure/1RNA",
      "AMVUTTRA": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8db0facb-81b6-4006-9239-27dc6409c5d3",
      "9G76": "https://www.rcsb.org/structure/9G76"
    },
    "views": [
      {
        "file": "58_Vutrisiran.pdb",
        "points": 1082,
        "gaps": 0,
        "chains": 3,
        "method": [
          "Nucleic acid refinement",
          "核酸几何优化"
        ]
      },
      {
        "file": "58_Vutrisiran_ASGPR.pdb",
        "points": 2162,
        "gaps": 0,
        "chains": 4,
        "method": [
          "Nucleic acid refinement",
          "核酸几何优化"
        ]
      }
    ],
    "background": [
      "Vutrisiran uses GalNAc recognition by hepatocytes to deliver an siRNA that lowers transthyretin production.",
      "Vutrisiran 通过肝细胞对 GalNAc 的识别递送 siRNA，减少转甲状腺素蛋白（TTR）的合成。"
    ],
    "limit": [
      "A sugar-binding site constrains one branch. Simultaneous binding by three branches would require the spacing and orientations of multiple receptor domains.",
      "单个糖结合口袋只能约束一个分支的位置。判断三个分支能否同时结合，还需要多个受体域的间距与朝向。"
    ],
    "check": [
      "The terminal O3′ on sense residue 21 lies 1.596 Å from P2 of the L96 cluster. This supports the attachment geometry, while the 9G76 alignment tests only one sugar contact.",
      "正义链第 21 位的 O3′ 与 L96 糖簇的 P2 相距 1.596 Å，支持末端连接的局部几何。与 9G76 叠合仅检验了一个糖头的接触位置。"
    ],
    "ref": "https://doi.org/10.1080/13506129.2022.2091985",
    "af3": [
      "AlphaFold Server accepts RNA duplexes and selected 2′-O-methyl residues. Its lists omit the 2′-fluoro substitutions and the L96 ligand, so the exact vutrisiran conjugate needs additional chemical definitions and an explicit terminal attachment in local AF3.",
      "AlphaFold Server 接收 RNA 双链和部分 2′-O-甲基核苷，但其清单未列入所需的 2′-氟修饰及 L96 配体。要完整表达 Vutrisiran 偶联物，需在本地 AF3 中补充化学定义和末端连接。"
    ]
  },
  {
    "id": "59",
    "folder": "59_Nedosiran",
    "title": [
      "Nedosiran · Four GalNAc units",
      "Nedosiran · 四个 GalNAc 的 siRNA"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "siRNA and nucleic acids",
      "siRNA 与核酸"
    ],
    "question": [
      "Spatial constraints",
      "空间约束"
    ],
    "scope": [
      "The 36/22-nt construct follows the label, with four GalNAc nucleosides. The hairpin and linkers are approximate. The model includes a 5′ methyl phosphate end group.",
      "按说明书图转录。36/22 nt，含四个 GalNAc 核苷。发卡环为手工几何近似，Um* 的 5′ 甲基磷酸端基按图补入，连接臂按图近似。由 1RNA 螺旋步长构造。硫代位点采用单一示意方向，未加入反离子。修饰见 sequence.txt。"
    ],
    "aliases": "nedosiran / Rivfloza",
    "sources": {
      "1RNA": "https://www.rcsb.org/structure/1RNA",
      "RIVFLOZA": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ace9d4bc-4d20-4beb-9e9d-888690424833"
    },
    "views": [
      {
        "file": "59_Nedosiran.pdb",
        "points": 1388,
        "gaps": 0,
        "chains": 6,
        "method": [
          "Nucleic acid refinement",
          "核酸几何优化"
        ]
      }
    ],
    "background": [
      "Nedosiran targets hepatic LDHA to reduce oxalate production in primary hyperoxaluria type 1.",
      "Nedosiran 靶向肝脏 LDHA，用于减少 1 型原发性高草酸尿症患者的草酸生成。"
    ],
    "limit": [
      "Four sugar-bearing nucleosides sit in a flexible loop. A two-strand sequence alone leaves the loop geometry and distances between the sugars open.",
      "四个带糖核苷位于柔性环区，仅凭双链序列很难确定环的形状和糖头间距。"
    ],
    "check": [
      "The file contains 57 phosphorus and six sulfur atoms, matching the label counts. Four links at sense positions 27–30 establish placement along the strand, while receptor occupancy remains unknown.",
      "文件中的 57 个磷原子和 6 个硫原子与说明书计数一致。四条连接定位于正义链第 27–30 位，实际能同时结合几个受体仍未知。"
    ],
    "ref": "https://doi.org/10.1007/s40265-023-01976-4",
    "af3": [
      "AlphaFold Server can accept the two RNA sequences, but its RNA modification list lacks the four sugar-bearing nucleosides at sense positions 27–30. Its protein glycosylation option cannot place these branches on an RNA hairpin.",
      "AlphaFold Server 可接收两条 RNA 序列，但其 RNA 修饰清单不涵盖正义链第 27–30 位的四个带糖核苷。蛋白糖基化选项无法把这些分支接到 RNA 发卡上。"
    ]
  },
  {
    "id": "60",
    "folder": "60_Givosiran",
    "title": [
      "Givosiran · L96–siRNA",
      "Givosiran · L96–siRNA"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "siRNA and nucleic acids",
      "siRNA 与核酸"
    ],
    "question": [
      "Covalent topology",
      "共价拓扑"
    ],
    "scope": [
      "The 21/23-nt duplex includes triantennary GalNAc. A separate ASGPR model aligns one sugar branch to 9G76. Multivalent binding remains untested.",
      "21/23 nt 双链，S 链 3′ 端连接三价 GalNAc，另附 ASGPR 单分支叠合假说。以 X 链 C47 所在糖环为参照，近似叠合至 9G76 的 NGA。未进行多价对接。由 1RNA 螺旋步长构造。硫代位点采用单一示意方向，未加入反离子。修饰见 sequence.txt。"
    ],
    "aliases": "givosiran / Givlaari",
    "sources": {
      "1RNA": "https://www.rcsb.org/structure/1RNA",
      "GIVLAARI": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=167e663c-11e1-497b-a3fc-951d65d58eaa",
      "9G76": "https://www.rcsb.org/structure/9G76"
    },
    "views": [
      {
        "file": "60_Givosiran.pdb",
        "points": 1078,
        "gaps": 0,
        "chains": 3,
        "method": [
          "Nucleic acid refinement",
          "核酸几何优化"
        ]
      },
      {
        "file": "60_Givosiran_ASGPR.pdb",
        "points": 2158,
        "gaps": 0,
        "chains": 4,
        "method": [
          "Nucleic acid refinement",
          "核酸几何优化"
        ]
      }
    ],
    "background": [
      "Givosiran suppresses hepatic ALAS1 to reduce heme precursor accumulation in acute hepatic porphyria.",
      "Givosiran 抑制肝脏 ALAS1 表达，减少急性肝卟啉症患者体内血红素前体的积累。"
    ],
    "limit": [
      "The sequence uses shorthand for 2′-fluoro and 2′-O-methyl sugars. The L96 symbol also represents a branched chemical group with its own attachment atom.",
      "序列中的缩写分别代表 2′-氟和 2′-O-甲基修饰。L96 还代表一个有特定连接原子的支化基团，需要展开其化学结构。"
    ],
    "check": [
      "The free duplex contains 16 fluorines and six sulfurs, consistent with its modification map. The S21 O3′–L96 P2 distance is 1.596 Å, supporting the local junction but leaving the branch ensemble unresolved.",
      "游离双链含 16 个氟和 6 个硫，与逐位修饰表相符。S 链第 21 位 O3′ 与 L96 的 P2 相距 1.596 Å，连接处几何合理，分支的构象分布仍待确定。"
    ],
    "ref": "https://doi.org/10.2147/dddt.s281631",
    "af3": [
      "AlphaFold Server supports some methylated RNA nucleosides but cannot directly encode givosiran’s full pattern of 16 fluorines, six phosphorothioates and a terminal L96 cluster. Local AF3 can use custom components once their chemistry and attachment atoms are defined.",
      "AlphaFold Server 支持部分甲基化核苷，但无法直接表达 Givosiran 的完整修饰图，包括 16 个氟、6 个硫代磷酸酯和末端 L96 糖簇。本地 AF3 可在明确定义化学组分及连接原子后使用自定义组分。"
    ]
  },
  {
    "id": "61",
    "folder": "61_Patisiran",
    "title": [
      "Patisiran · siRNA duplex",
      "Patisiran · siRNA 双链"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "siRNA and nucleic acids",
      "siRNA 与核酸"
    ],
    "question": [
      "Large assemblies",
      "超大体系"
    ],
    "scope": [
      "The 21/21-nt duplex carries dTdT overhangs. The lipid nanoparticle is outside this model.",
      "21/21 nt，含两端 dTdT，给出双链药物本体，未装入 LNP。由 1RNA 螺旋步长构造。硫代位点采用单一示意方向，未加入反离子。修饰见 sequence.txt。"
    ],
    "aliases": "patisiran / Onpattro",
    "sources": {
      "1RNA": "https://www.rcsb.org/structure/1RNA",
      "ONPATTRO": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e87ec36f-b4b4-49d4-aea4-d4ffb09b0970"
    },
    "views": [
      {
        "file": "61_Patisiran.pdb",
        "points": 890,
        "gaps": 0,
        "chains": 2,
        "method": [
          "Nucleic acid refinement",
          "核酸几何优化"
        ]
      }
    ],
    "background": [
      "Patisiran delivers TTR-directed siRNA to the liver in a lipid nanoparticle.",
      "Patisiran 通过脂质纳米颗粒将靶向 TTR 的 siRNA 递送至肝脏。"
    ],
    "limit": [
      "Particle size and lipid fractions permit many internal RNA arrangements. Predicting one duplex leaves the packaging problem open.",
      "相同的粒径和脂质配比可以容纳多种 RNA 排列方式。即使确定了双链构象，仍需单独研究颗粒内部的包载方式。"
    ],
    "check": [
      "Each strand ends in two deoxythymidines. Together the two 21-mers contain the expected 40 backbone phosphorus atoms, supporting the free cargo model. RNA–lipid contacts remain unknown.",
      "两条链均以两个脱氧胸苷结尾，两条 21 聚体共含预期的 40 个骨架磷原子，符合游离核酸载荷的组成。RNA 与脂质的接触仍未知。"
    ],
    "ref": "https://doi.org/10.1016/j.dmpk.2021.100424",
    "af3": [
      "AlphaFold Server accepts duplex RNA and the OMC and OMU modifications used here. Its RNA list lacks deoxythymidine for the dTdT overhangs, and the duplex input leaves the distribution of RNA within lipid nanoparticles unspecified.",
      "AlphaFold Server 接收双链 RNA 及本例中的 OMC、OMU 修饰，但其 RNA 清单没有 dTdT 突出端所需的脱氧胸苷。单独输入双链也无法确定 RNA 在脂质纳米颗粒内的分布。"
    ]
  },
  {
    "id": "62",
    "folder": "62_Ago2",
    "title": [
      "Ago2 · Guide and target RNA",
      "Ago2 · 成熟向导链与靶 RNA"
    ],
    "group": [
      "Experimental reference",
      "实验坐标"
    ],
    "category": [
      "siRNA and nucleic acids",
      "siRNA 与核酸"
    ],
    "question": [
      "Conformational ensembles",
      "构象集合"
    ],
    "scope": [
      "The human Ago2 reference retains the deposited guide sequence and the resolved portion of the target RNA.",
      "人 Ago2、向导 RNA 和部分靶 RNA。采用结构原序列。"
    ],
    "aliases": "",
    "sources": {
      "4W5O": "https://www.rcsb.org/structure/4W5O"
    },
    "views": [
      {
        "file": "62_Ago2_4W5O.pdb",
        "points": 7491,
        "gaps": 5,
        "chains": 3,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      }
    ],
    "background": [
      "Human Argonaute 2 uses a bound guide RNA to recognize complementary sites in a target transcript.",
      "人 Argonaute 2（Ago2）借助装载的向导 RNA 识别靶转录本上的互补位点。"
    ],
    "limit": [
      "After loading, the guide strand engages the target. Different experimental structures can capture different sequences and pairing states.",
      "装载后，参与靶标识别的是保留在 Ago2 内的向导链。不同实验结构所用的靶序列和配对状态可能不同。"
    ],
    "check": [
      "4W5O preserves 20 resolved guide nucleotides on B and ten target nucleotides on D. Their contacts provide a reference for local pairing, with limited coverage of the target transcript.",
      "4W5O 中 B 链有 20 个可见的向导核苷，D 链有 10 个可见的靶核苷。两者的接触可用于核对局部配对方式，靶转录本其余区域缺少坐标。"
    ],
    "ref": "https://doi.org/10.1126/science.1258040",
    "af3": [
      "AF3 can model Ago2, guide RNA and target RNA together. The specific 4W5O pairing register at guide positions 2–9 and the experimental pattern of unresolved residues are observations that a sequence input cannot directly prescribe.",
      "AF3 可共同预测 Ago2、向导 RNA 与靶 RNA。4W5O 中向导链第 2–9 位的具体配对关系及实验中哪些残基缺少坐标，均属于序列输入无法直接指定的观测结果。"
    ]
  },
  {
    "id": "63",
    "folder": "63_Nusinersen",
    "title": [
      "Nusinersen · Phosphorothioate ASO",
      "Nusinersen · 全硫代修饰 ASO"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "siRNA and nucleic acids",
      "siRNA 与核酸"
    ],
    "question": [
      "Composition",
      "组成异质性"
    ],
    "scope": [
      "All 18 nucleotides use 2′-MOE chemistry. The chain has 17 phosphorothioate linkages and methylated pyrimidines. One illustrative phosphorus configuration is used at each site.",
      "18 nt，全部 2′-MOE，17 个硫代磷酸酯，嘧啶 5 位甲基化。由 1RNA 螺旋步长构造。硫代位点采用单一示意方向，未加入反离子。修饰见 sequence.txt。"
    ],
    "aliases": "nusinersen / Spinraza",
    "sources": {
      "1RNA": "https://www.rcsb.org/structure/1RNA",
      "D10791": "https://www.kegg.jp/entry/D10791"
    },
    "views": [
      {
        "file": "63_Nusinersen.pdb",
        "points": 457,
        "gaps": 0,
        "chains": 1,
        "method": [
          "Nucleic acid refinement",
          "核酸几何优化"
        ]
      }
    ],
    "background": [
      "Nusinersen binds SMN2 pre-mRNA to promote exon 7 inclusion in spinal muscular atrophy.",
      "诺西那生钠结合 SMN2 前体 mRNA，促进外显子 7 保留，用于治疗脊髓性肌萎缩症。"
    ],
    "limit": [
      "Each phosphorothioate introduces a phosphorus stereocenter. A sequence with 17 unspecified centers permits up to 131,072 stereochemical assignments.",
      "每个硫代磷酸酯引入一个磷手性中心。17 个中心若均未指定构型，理论上可有 131,072 种构型组合。"
    ],
    "check": [
      "The file contains 17 phosphorus and 17 sulfur atoms for 17 internucleotide links. That count supports full substitution, while the abundance of each stereoisomer requires measurements on the sample.",
      "17 个核苷间连接对应 17 个磷和 17 个硫，符合全硫代修饰。每种立体异构体在样品中的比例仍需实测。"
    ],
    "ref": "https://doi.org/10.3389/fncel.2022.942976",
    "af3": [
      "AlphaFold Server’s RNA menu lacks the 2′-MOE and phosphorothioate chemistry used throughout nusinersen. Local AF3 can represent specified modified components, but a single choice of 17 phosphorus configurations supplies no information about stereoisomer frequencies in a batch.",
      "AlphaFold Server 的 RNA 菜单不含诺西那生全链采用的 2′-MOE 和硫代磷酸酯修饰。本地 AF3 可表达已定义的修饰组分，但选定 17 个磷中心的一组构型无法说明批次中各种立体异构体的比例。"
    ]
  },
  {
    "id": "64",
    "folder": "64_Eteplirsen",
    "title": [
      "Eteplirsen · PMO backbone",
      "Eteplirsen · PMO 骨架"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "siRNA and nucleic acids",
      "siRNA 与核酸"
    ],
    "question": [
      "Covalent topology",
      "共价拓扑"
    ],
    "scope": [
      "The 30 morpholino units include a 5′ cap. Geometry refinement followed a finite MMFF run that did not converge. The model samples phosphorus configurations in a single strand.",
      "30 个吗啉代单元，二甲氨基磷酰二胺连接，含 5′ 端帽。按说明书分子图生成单链构象。磷手性为随机抽样，未计算杂交态。按单元生成三维结构后拼接，初次有限步 MMFF 未收敛，随后按化学拓扑完成约束几何优化。"
    ],
    "aliases": "eteplirsen / Exondys",
    "sources": {
      "D09900": "https://www.kegg.jp/entry/D09900",
      "EXONDYS": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=33bff678-7829-479e-9110-b8e33a0bc0aa"
    },
    "views": [
      {
        "file": "64_Eteplirsen.pdb",
        "points": 693,
        "gaps": 0,
        "chains": 1,
        "method": [
          "Nucleic acid refinement",
          "核酸几何优化"
        ]
      }
    ],
    "background": [
      "Eteplirsen promotes skipping of exon 51 in dystrophin pre-mRNA for patients with eligible Duchenne muscular dystrophy mutations.",
      "Eteplirsen 促进肌营养不良蛋白前体 mRNA 跳过外显子 51，适用于携带相应突变的杜氏肌营养不良症患者。"
    ],
    "limit": [
      "A standard RNA input would assign ribose and a charged phosphate backbone. The drug requires morpholine rings and neutral phosphorodiamidate linkages.",
      "常规 RNA 输入会采用核糖和带电磷酸骨架，而该分子需要六元吗啉环及中性磷酰二胺连接。"
    ],
    "check": [
      "Topology-guided refinement removed all 34 flagged nonbonded contacts below 2.2 Å. That improves the single-strand geometry, while the hybrid structure with the target RNA remains untested.",
      "按化学拓扑优化后，34 对小于 2.2 Å 的异常非键接触均已消除。单链局部几何得到改善，与靶 RNA 杂交时的构象仍待验证。"
    ],
    "ref": "https://doi.org/10.2147/dddt.s97635",
    "af3": [
      "AlphaFold Server can model the target RNA, but its nucleotide lists omit morpholino units and neutral phosphorodiamidate links. Local AF3 could treat a defined oligomer as a custom ligand, which changes how individual backbone positions are addressed.",
      "AlphaFold Server 能预测靶 RNA，但核苷酸清单不含吗啉代单元及中性磷酰二胺连接。本地 AF3 可尝试将化学结构明确的寡聚物作为自定义配体输入，此时需要改变定位各骨架单元的方式。"
    ]
  },
  {
    "id": "65",
    "folder": "65_Eplontersen",
    "title": [
      "Eplontersen · GalNAc–ASO",
      "Eplontersen · GalNAc–ASO"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "siRNA and nucleic acids",
      "siRNA 与核酸"
    ],
    "question": [
      "Conformational ensembles",
      "构象集合"
    ],
    "scope": [
      "The 20-nt 5–10–5 MOE gapmer has 13 phosphorothioate linkages and a 5′ triantennary GalNAc cluster. Phosphorus configurations are illustrative.",
      "20 nt，5–10–5 MOE gapmer，13 个硫代磷酸酯，5′ 三价 GalNAc。由 1RNA 螺旋步长构造。硫代位点采用单一示意方向，未加入反离子。修饰见 sequence.txt。"
    ],
    "aliases": "eplontersen / Wainua",
    "sources": {
      "1RNA": "https://www.rcsb.org/structure/1RNA",
      "D12754": "https://www.kegg.jp/entry/D12754"
    },
    "views": [
      {
        "file": "65_Eplontersen.pdb",
        "points": 562,
        "gaps": 0,
        "chains": 2,
        "method": [
          "Nucleic acid refinement",
          "核酸几何优化"
        ]
      }
    ],
    "background": [
      "Eplontersen targets TTR RNA with an antisense strand. Its central DNA segment supports RNase H cleavage of the paired RNA.",
      "Eplontersen 通过反义链靶向 TTR RNA，中间的 DNA 区有助于 RNase H 切割与其配对的 RNA。"
    ],
    "limit": [
      "The single strand can change shape on hybridization. Comparing GalNAc accessibility with vutrisiran also requires accounting for the different linker and attachment end.",
      "单链在杂交后可改变形状。与 Vutrisiran 比较 GalNAc 的可及性时，还要考虑连接臂和偶联端不同。"
    ],
    "check": [
      "The first nucleotide’s O5′ lies 1.595 Å from P2 on the ligand, consistent with the intended 5′ junction. This free-strand pose gives no measure of sugar exposure after hybridization.",
      "第一个核苷的 O5′ 与配体 P2 相距 1.595 Å，符合预期的 5′ 连接方式。杂交后糖簇的暴露程度仍需另行评估。"
    ],
    "ref": "https://doi.org/10.1001/jama.2023.18688",
    "af3": [
      "AlphaFold Server supports DNA and RNA chains, but neither modification list captures the 5–10–5 MOE gapmer with 13 phosphorothioates and a 5′ GalNAc cluster. Local AF3 requires explicit chemistry for those junctions.",
      "AlphaFold Server 支持 DNA 和 RNA 链，但两类修饰清单均无法完整描述含 13 个硫代磷酸酯和 5′ GalNAc 糖簇的 5–10–5 MOE gapmer。本地 AF3 需要显式定义这些连接处的化学结构。"
    ]
  },
  {
    "id": "66",
    "folder": "66_Avacincaptad",
    "title": [
      "Avacincaptad pegol · PEG aptamer",
      "Avacincaptad pegol · PEG–适配体"
    ],
    "group": [
      "Mixed or simplified model",
      "混合与简化"
    ],
    "category": [
      "siRNA and nucleic acids",
      "siRNA 与核酸"
    ],
    "question": [
      "Conformational ensembles",
      "构象集合"
    ],
    "scope": [
      "The extended strand uses simplified 2′-F and 2′-OMe rules and approximate terminal dT orientation. Two PEG arms use beads. The C5-bound fold remains open.",
      "按核苷序列给出伸展参照，嘧啶 2′-F、嘌呤 2′-OMe 为简化规则，末端 dT 方向近似。另加双臂 PEG 粗粒。未折叠至 C5 结合态。由 1RNA 螺旋步长构造。未加入反离子。修饰见 sequence.txt。"
    ],
    "aliases": "avacincaptad / Izervay",
    "sources": {
      "1RNA": "https://www.rcsb.org/structure/1RNA",
      "D11748": "https://www.kegg.jp/entry/D11748"
    },
    "views": [
      {
        "file": "66_Avacincaptad.pdb",
        "points": 1751,
        "gaps": 0,
        "chains": 3,
        "method": [
          "Nucleic acid refinement",
          "核酸几何优化"
        ]
      }
    ],
    "background": [
      "Avacincaptad pegol is a C5-binding RNA aptamer used for geographic atrophy secondary to age-related macular degeneration.",
      "Avacincaptad pegol 是结合补体 C5 的 RNA 适配体，用于治疗年龄相关性黄斑变性继发的地图样萎缩。"
    ],
    "limit": [
      "The folded RNA interface and the conformations of the flexible PEG arms require distinct constraints. The PEG mass alone gives little information about shielding of the C5 interface.",
      "RNA 的结合构象和柔性 PEG 支链需要各自的约束。仅凭 PEG 分子量，很难判断它会遮挡多少 C5 结合界面。"
    ],
    "check": [
      "The two arms contain 455 beads each. The geometry screen covers the 841 RNA heavy atoms only, so the rendering illustrates polymer reach while leaving PEG linkage chemistry and C5 contacts open.",
      "两条 PEG 支链各有 455 个珠点，几何检查仅覆盖核酸的 841 个重原子。图中可观察支链延伸范围，PEG 连接化学和 C5 接触仍属未知。"
    ],
    "ref": "https://doi.org/10.1016/j.ophtha.2020.08.027",
    "af3": [
      "AF3 can model RNA and complement C5. The 910 PEG beads here represent two flexible polymer arms, and AF3 has no input for this coarse representation or for the probability distribution of PEG shielding around the aptamer.",
      "AF3 可预测 RNA 与补体 C5。本例用 910 个 PEG 珠点表示两条柔性支链，AF3 没有直接接收这种粗粒表示或描述 PEG 在适配体周围遮蔽概率分布的输入项。"
    ]
  },
  {
    "id": "67",
    "folder": "67_circRNA",
    "title": [
      "Circular RNA · Closed trace",
      "环状 RNA · 闭合轨迹"
    ],
    "group": [
      "Mixed or simplified model",
      "混合与简化"
    ],
    "category": [
      "siRNA and nucleic acids",
      "siRNA 与核酸"
    ],
    "question": [
      "Covalent topology",
      "共价拓扑"
    ],
    "scope": [
      "A 65-point C4′ trace illustrates closure by rearranging the ends and interpolating a gap in 7SLQ. End chemistry is unspecified. The original RNP is provided separately.",
      "独立的 65 点闭环演示，每核苷以 C4′ 表示。7SLQ 的 R 链仅见 51 个核苷，缺实体位置 8–21。为展示闭环而重排两端和缺口。端部连接是示意，未复原真实端基化学。另附原始 RNP。"
    ],
    "aliases": "",
    "sources": {
      "7SLQ": "https://www.rcsb.org/structure/7SLQ"
    },
    "views": [
      {
        "file": "67_circRNA.pdb",
        "points": 65,
        "gaps": 0,
        "chains": 1,
        "method": [
          "Coarse-grained refinement",
          "粗粒优化"
        ]
      },
      {
        "file": "67_circRNA_7SLQ.pdb",
        "points": 5451,
        "gaps": 4,
        "chains": 3,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      }
    ],
    "background": [
      "A minimal circular 7SK RNA construct in 7SLQ provides a reference for studying how RNA chain closure is represented.",
      "7SLQ 中的最小环状 7SK RNA 构建体可用于研究如何表示 RNA 首尾闭合。"
    ],
    "limit": [
      "Only 51 of 65 nucleotides are visible on chain R. The missing segment at positions 8–21 leaves multiple possible paths for the backbone.",
      "R 链的 65 个核苷中只有 51 个可见。第 8–21 位缺少坐标，骨架可以通过多条路径跨过这段缺口。"
    ],
    "check": [
      "The largest deviation from the prescribed trace step is 0.001 Å after refinement. This supports a continuous coarse path, with the terminal phosphodiester geometry still unspecified.",
      "优化后，轨迹相邻点间距相对设定步长的最大偏差为 0.001 Å，说明粗粒路径连续。首尾磷酸二酯键的原子几何尚未定义。"
    ],
    "ref": "https://doi.org/10.1016/j.molcel.2022.03.001",
    "af3": [
      "AF3 can accept a linear RNA sequence, but its manual bond field cannot require closure between two residues of the same RNA polymer. The 14 missing positions in 7SLQ also leave the interpolated path underdetermined.",
      "AF3 可接收线性 RNA 序列，但手工成键字段无法强制同一 RNA 聚合物的首尾残基闭合。7SLQ 缺失的 14 个位置也让插补路径存在多种可能。"
    ]
  },
  {
    "id": "68",
    "folder": "68_Cyclosporin",
    "title": [
      "Cyclosporin A · Macrocycle",
      "环孢素 A · 首尾成环"
    ],
    "group": [
      "Experimental reference",
      "实验坐标"
    ],
    "category": [
      "Specialized peptides",
      "特殊多肽"
    ],
    "question": [
      "Covalent topology",
      "共价拓扑"
    ],
    "scope": [
      "The reference contains cyclosporin A, cyclophilin and calcineurin.",
      "环孢素 A、亲环素与钙调神经磷酸酶。"
    ],
    "aliases": "",
    "sources": {
      "1MF8": "https://www.rcsb.org/structure/1MF8"
    },
    "views": [
      {
        "file": "68_Cyclosporin_1MF8.pdb",
        "points": 5522,
        "gaps": 0,
        "chains": 4,
        "method": [
          "Connectivity or occupancy revision",
          "连接或占位修订"
        ]
      }
    ],
    "background": [
      "Cyclosporin A binds cyclophilin. The resulting complex inhibits calcineurin, a phosphatase involved in T-cell activation.",
      "环孢素 A 与亲环素形成复合物，进而抑制参与 T 细胞激活的磷酸酶钙调神经磷酸酶。"
    ],
    "limit": [
      "Keeping all 11 residue identities requires a head-to-tail bond within the peptide. AlphaFold 3 currently restricts manual specification of that bond in a polymer input.",
      "保留 11 个残基的独立身份时，需要额外指定肽链首尾的连接。AlphaFold 3 目前限制在聚合物内部手工指定这种键。"
    ],
    "check": [
      "In 1MF8 chain D, the D-Ala1 nitrogen and Ala11 carbonyl carbon are explicitly linked at 1.330 Å. This verifies ring closure in the bound state. Free-ring conformations may differ.",
      "1MF8 的 D 链中，D-Ala1 的氮与 Ala11 的羰基碳有显式连接，键长 1.330 Å，符合结合态宏环闭合的几何要求。游离环肽可采用其他构象。"
    ],
    "ref": "https://doi.org/10.1073/pnas.212504399",
    "af3": [
      "AF3 can model cyclophilin and calcineurin. Preserving cyclosporin as an eleven-residue polymer prevents direct specification of the D-Ala1–Ala11 closure through bondedAtomPairs. Defining the whole ring as a ligand changes how those residues are indexed.",
      "AF3 可预测亲环素和钙调神经磷酸酶。保留环孢素 11 个残基的聚合物身份时，无法通过 bondedAtomPairs 直接指定 D-Ala1 与 Ala11 的闭环键。改用整环配体会改变残基编号方式。"
    ]
  },
  {
    "id": "69",
    "folder": "69_Etelcalcetide",
    "title": [
      "Etelcalcetide · CaSR disulfide",
      "Etelcalcetide · 与 CaSR 的跨链二硫键"
    ],
    "group": [
      "Experimental reference",
      "实验坐标"
    ],
    "category": [
      "Specialized peptides",
      "特殊多肽"
    ],
    "question": [
      "Covalent topology",
      "共价拓扑"
    ],
    "scope": [
      "The receptor-bound reference retains the deposited covalent connectivity.",
      "CaSR 与依特卡肽相关结合态，保留原模型中的共价连接记录。"
    ],
    "aliases": "",
    "sources": {
      "7M3G": "https://www.rcsb.org/structure/7M3G"
    },
    "views": [
      {
        "file": "69_Etelcalcetide_7M3G.pdb",
        "points": 13298,
        "gaps": 6,
        "chains": 9,
        "method": [
          "Connectivity or occupancy revision",
          "连接或占位修订"
        ]
      }
    ],
    "background": [
      "Etelcalcetide activates the calcium-sensing receptor (CaSR) to reduce parathyroid hormone secretion in patients on hemodialysis.",
      "依特卡肽激活钙敏感受体（CaSR），减少血液透析患者的甲状旁腺激素分泌。"
    ],
    "limit": [
      "The free drug carries an L-cysteine partner. In the receptor complex the disulfide partner changes, and requiring this cross-chain link is difficult when both chains retain polymer identity.",
      "游离药物中的二硫键连接 L-半胱氨酸，受体结合后配对对象发生改变。保留两条聚合物链身份时，很难在输入中强制指定这条跨链键。"
    ],
    "check": [
      "In both copies of 7M3G, CaSR Cys482 connects to peptide D-Cys2. The S–S distances of 2.037 and 2.033 Å support the bound topology. The exchange kinetics require separate measurements.",
      "7M3G 的两份复合物中，CaSR 的 Cys482 都与肽上的 D-Cys2 相连。两处 S–S 距离为 2.037 和 2.033 Å，支持结合态的配对方式，交换速率仍需另测。"
    ],
    "ref": "https://doi.org/10.1038/s41586-021-03691-0",
    "af3": [
      "AF3 can model CaSR and a suitably defined peptide, but bondedAtomPairs cannot require the Cys482–D-Cys2 disulfide while both partners remain polymers. The free drug also has a different disulfide partner from the receptor-bound form.",
      "AF3 可预测 CaSR 及化学定义明确的肽，但保留两者的聚合物身份时，bondedAtomPairs 无法强制形成 Cys482–D-Cys2 二硫键。药物游离态的二硫键配对对象也与结合态不同。"
    ]
  },
  {
    "id": "70",
    "folder": "70_Linaclotide",
    "title": [
      "Linaclotide · Three disulfides",
      "Linaclotide · 指定三对二硫键"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Specialized peptides",
      "特殊多肽"
    ],
    "question": [
      "Covalent topology",
      "共价拓扑"
    ],
    "scope": [
      "The chemical graph specifies all three disulfide pairs. The PDB is one RDKit conformer. See the SDF for bond orders and stereochemistry.",
      "利那洛肽的三对二硫键由输入分子图指定。RDKit ETKDG 单构象，分子式 C59H79N15O21S6。键级和立体标记见 SDF。"
    ],
    "aliases": "linaclotide / Linzess",
    "sources": {
      "PubChem:16158208": "https://pubchem.ncbi.nlm.nih.gov/compound/16158208"
    },
    "views": [
      {
        "file": "70_Linaclotide.pdb",
        "points": 101,
        "gaps": 0,
        "chains": 1,
        "method": [
          "MMFF94s",
          "MMFF94s"
        ]
      }
    ],
    "background": [
      "Linaclotide is a 14-residue guanylate cyclase C agonist. Three disulfides constrain its shape.",
      "利那洛肽是由 14 个残基组成的鸟苷酸环化酶 C 激动剂，三条二硫键限制了肽链构象。"
    ],
    "limit": [
      "Six cysteines allow 15 complete pairing patterns. The drug requires pairs 1–6, 2–10 and 5–13, which the current AlphaFold 3 polymer input cannot explicitly impose.",
      "6 个半胱氨酸有 15 种完全配对方式。药物要求 1–6、2–10 和 5–13 三组配对，当前 AlphaFold 3 的聚合物输入无法直接强制指定这些键。"
    ],
    "check": [
      "The single-component model has three S–S distances of 2.052–2.063 Å, consistent with disulfide geometry. The SDF carries the pairing information, which distances alone cannot establish.",
      "单组分模型的三条 S–S 键长在 2.052–2.063 Å 之间，符合二硫键的局部几何。具体配对由 SDF 化学图记录，仅凭键长无法判定。"
    ],
    "ref": "https://doi.org/10.1016/j.jpba.2024.116533",
    "af3": [
      "AF3 may infer the three correct disulfides from linaclotide’s sequence. Its polymer input cannot require all three chosen pairings in advance. Encoding the entire molecule as a custom ligand preserves the bond graph while changing residue addressing.",
      "AF3 可能从利那洛肽序列推断出正确的三对二硫键，但聚合物输入无法预先强制指定这三组配对。将整个分子定义为自定义配体可保留成键图，同时会改变残基定位方式。"
    ]
  },
  {
    "id": "71",
    "folder": "71_Lanreotide",
    "title": [
      "Lanreotide · Peptide nanotube",
      "Lanreotide · 八肽自组装纳米管"
    ],
    "group": [
      "Experimental reference",
      "实验坐标"
    ],
    "category": [
      "Specialized peptides",
      "特殊多肽"
    ],
    "question": [
      "Large assemblies",
      "超大体系"
    ],
    "scope": [
      "Biological assembly 1 contains 800 peptide chains with 800 recorded disulfides. The full mmCIF corresponds to 13 PDB parts.",
      "兰瑞肽自组装纳米管，按生物装配 1 展开。800 条链，PDB 分为 13 片，已恢复 800 条二硫键。"
    ],
    "aliases": "",
    "sources": {
      "7Q5A+": "https://www.rcsb.org/structure/7Q5A"
    },
    "views": [
      {
        "file": "71_Lanreotide_7Q5A_bio1.cif",
        "points": 61600,
        "label": [
          "Full assembly · mmCIF",
          "完整装配 · mmCIF"
        ]
      },
      {
        "file": "71_Lanreotide_7Q5A_bio1_part01.pdb",
        "points": 4774,
        "gaps": 0,
        "chains": 62,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      },
      {
        "file": "71_Lanreotide_7Q5A_bio1_part02.pdb",
        "points": 4774,
        "gaps": 0,
        "chains": 62,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      },
      {
        "file": "71_Lanreotide_7Q5A_bio1_part03.pdb",
        "points": 4774,
        "gaps": 0,
        "chains": 62,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      },
      {
        "file": "71_Lanreotide_7Q5A_bio1_part04.pdb",
        "points": 4774,
        "gaps": 0,
        "chains": 62,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      },
      {
        "file": "71_Lanreotide_7Q5A_bio1_part05.pdb",
        "points": 4774,
        "gaps": 0,
        "chains": 62,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      },
      {
        "file": "71_Lanreotide_7Q5A_bio1_part06.pdb",
        "points": 4774,
        "gaps": 0,
        "chains": 62,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      },
      {
        "file": "71_Lanreotide_7Q5A_bio1_part07.pdb",
        "points": 4774,
        "gaps": 0,
        "chains": 62,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      },
      {
        "file": "71_Lanreotide_7Q5A_bio1_part08.pdb",
        "points": 4774,
        "gaps": 0,
        "chains": 62,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      },
      {
        "file": "71_Lanreotide_7Q5A_bio1_part09.pdb",
        "points": 4774,
        "gaps": 0,
        "chains": 62,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      },
      {
        "file": "71_Lanreotide_7Q5A_bio1_part10.pdb",
        "points": 4774,
        "gaps": 0,
        "chains": 62,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      },
      {
        "file": "71_Lanreotide_7Q5A_bio1_part11.pdb",
        "points": 4774,
        "gaps": 0,
        "chains": 62,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      },
      {
        "file": "71_Lanreotide_7Q5A_bio1_part12.pdb",
        "points": 4774,
        "gaps": 0,
        "chains": 62,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      },
      {
        "file": "71_Lanreotide_7Q5A_bio1_part13.pdb",
        "points": 4312,
        "gaps": 0,
        "chains": 56,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      }
    ],
    "background": [
      "Lanreotide is a cyclic somatostatin analogue that can self-assemble into hollow peptide nanotubes.",
      "兰瑞肽是一种环状生长抑素类似物，可以自组装成中空的多肽纳米管。"
    ],
    "limit": [
      "A single peptide pose leaves the tube’s helical repeat undetermined. The cryo-EM asymmetric unit contains eight peptide environments to account for.",
      "单条肽的构象无法确定管壁的螺旋重复方式。冷冻电镜结构的不对称单元中有八种局部肽链环境，需要一并保留。"
    ],
    "check": [
      "Each of the eight 7Q5A peptide copies recurs 100 times in the assembly. All 800 intrachain S–S distances fall between 2.033 and 2.041 Å. Tube lengths in a formulation can vary.",
      "7Q5A 不对称单元中的八条肽各重复 100 次，800 条链内 S–S 键长均在 2.033–2.041 Å 之间。制剂中实际管长仍会变化。"
    ],
    "ref": "https://doi.org/10.1073/pnas.2120346119",
    "af3": [
      "AlphaFold Server can fit smaller assemblies of standard peptides. The 800 octapeptides alone require at least 6,400 residue tokens, above its 5,000-token job limit. Modified residues add cost, and local AF3 capacity depends on hardware.",
      "AlphaFold Server 可容纳较小的标准肽组装体。800 条八肽至少需要 6,400 个残基 token，已超过单任务 5,000 个 token 的上限。修饰残基还会增加开销，本地 AF3 的容量则取决于硬件。"
    ]
  },
  {
    "id": "72",
    "folder": "72_Glatiramer",
    "title": [
      "Glatiramer acetate · Peptide mixture",
      "Glatiramer acetate · 随机多肽混合物"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Specialized peptides",
      "特殊多肽"
    ],
    "question": [
      "Composition",
      "组成异质性"
    ],
    "scope": [
      "Five sample chains of 45–65 residues use the normalized Glu/Ala/Tyr/Lys molar proportions. Their sequences and conformations are simulated examples.",
      "按 Glu/Ala/Tyr/Lys 的 0.141/0.427/0.095/0.338 摩尔比例归一化抽样。5 条示例链长 45–65 aa，序列和构象均为模拟样本，不代表批次组成。"
    ],
    "aliases": "glatiramer acetate / Copaxone",
    "sources": {
      "COPAXONE": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=aa88f583-4f5f-433b-80b4-1f4c9fb28357"
    },
    "views": [
      {
        "file": "72_Glatiramer_sample1.pdb",
        "points": 346,
        "gaps": 0,
        "chains": 1,
        "method": [
          "Amber ff14SB",
          "Amber ff14SB"
        ]
      },
      {
        "file": "72_Glatiramer_sample2.pdb",
        "points": 405,
        "gaps": 0,
        "chains": 1,
        "method": [
          "Amber ff14SB",
          "Amber ff14SB"
        ]
      },
      {
        "file": "72_Glatiramer_sample3.pdb",
        "points": 438,
        "gaps": 0,
        "chains": 1,
        "method": [
          "Amber ff14SB",
          "Amber ff14SB"
        ]
      },
      {
        "file": "72_Glatiramer_sample4.pdb",
        "points": 425,
        "gaps": 0,
        "chains": 1,
        "method": [
          "Amber ff14SB",
          "Amber ff14SB"
        ]
      },
      {
        "file": "72_Glatiramer_sample5.pdb",
        "points": 479,
        "gaps": 0,
        "chains": 1,
        "method": [
          "Amber ff14SB",
          "Amber ff14SB"
        ]
      }
    ],
    "background": [
      "Glatiramer acetate is a mixture of four-amino-acid copolymers used to treat relapsing forms of multiple sclerosis.",
      "醋酸格拉替雷是由四种氨基酸共聚形成的多肽混合物，用于治疗复发型多发性硬化。"
    ],
    "limit": [
      "Average amino acid fractions leave both residue order and chain length undetermined. Every sequence submitted to a structure predictor fixes one such choice.",
      "氨基酸平均摩尔分数无法确定残基顺序和链长。每向结构预测器输入一条序列，就已经选定了一种组成方式。"
    ],
    "check": [
      "The five samples contain 117 Ala in 275 residues, or 42.5%, close to the target 42.7%. Individual chains contain zero to ten Tyr, illustrating how little the mean predicts about one chain.",
      "五条样本链共 275 个残基，其中 117 个为 Ala，占 42.5%，接近目标的 42.7%。单链 Tyr 数却可从 0 到 10，显示总体均值难以预测单链组成。"
    ],
    "ref": "https://doi.org/10.1038/s41598-017-12416-1",
    "af3": [
      "AF3 can predict any one of the five specified chains. Its sequence input requires a defined residue order and length, so the formulation’s average amino acid fractions cannot directly generate the batch’s sequence and size distributions.",
      "AF3 可以预测五条示例链中任意一条。序列输入要求明确的残基顺序和长度，因此仅凭制剂的平均氨基酸摩尔分数，无法直接得到批次中的序列和链长分布。"
    ]
  },
  {
    "id": "73",
    "folder": "73_Enoxaparin",
    "title": [
      "Enoxaparin · Low-molecular-weight heparin",
      "Enoxaparin · 低分子肝素"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Carbohydrate preparations",
      "糖类与聚合物制剂"
    ],
    "question": [
      "Composition",
      "组成异质性"
    ],
    "scope": [
      "A 12-sugar fragment based on 1HPN includes a terminal residue from 1BFC and an approximate reducing end. The model represents one member of a heterogeneous preparation.",
      "以 1HPN 为十二糖框架，移植 1BFC 的非还原端不饱和糖醛酸 UAP。还原端为游离羟基近似。此为单个高硫酸化代表片段，未模拟依诺肝素批次分布。另附 1TB6 合成类似物结合参照。"
    ],
    "aliases": "",
    "sources": {
      "1HPN": "https://www.rcsb.org/structure/1HPN",
      "1BFC": "https://www.rcsb.org/structure/1BFC",
      "1TB6": "https://www.rcsb.org/structure/1TB6",
      "LOVENOX": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3d263380-4f44-4fd8-aa2a-e69702ab258f"
    },
    "views": [
      {
        "file": "73_Enoxaparin.pdb",
        "points": 210,
        "gaps": 0,
        "chains": 1,
        "method": [
          "MMFF94s",
          "MMFF94s"
        ]
      },
      {
        "file": "73_Enoxaparin_1TB6.pdb",
        "points": 6324,
        "gaps": 2,
        "chains": 7,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      }
    ],
    "background": [
      "Enoxaparin is a low-molecular-weight heparin anticoagulant. Its chains vary in length, sulfation and end groups.",
      "依诺肝素是低分子肝素类抗凝药，不同糖链的长度、硫酸化模式和端基均有差异。"
    ],
    "limit": [
      "A molecular weight distribution leaves the positions of sulfate groups ambiguous. Those positions affect charge patterns and potential protein contacts.",
      "分子量分布无法确定硫酸基的具体位置，而这些位置会影响电荷分布以及与蛋白质的接触。"
    ],
    "check": [
      "The 12-sugar example has 18 sulfur atoms and the unsaturated terminal sugar UAP from 1BFC. It illustrates a highly sulfated chain. The neutral acid representation limits electrostatic interpretation.",
      "十二糖示例含 18 个硫原子，末端为来自 1BFC 的不饱和糖醛酸 UAP，适合展示高硫酸化糖链。模型采用中性酸形式，限制了对静电作用的解读。"
    ],
    "ref": "https://doi.org/10.1080/14789450.2018.1480110",
    "af3": [
      "Local AF3 can represent a specified oligosaccharide using linked chemical components. Enoxaparin’s molecular weight distribution leaves the sulfate positions and terminal sugars unspecified, so a single twelve-sugar graph cannot recover the preparation’s range of structures.",
      "本地 AF3 可以用相连的化学组分表示给定寡糖。依诺肝素的分子量分布无法确定硫酸基位置和末端糖结构，单个十二糖分子图难以还原整批制剂的结构多样性。"
    ]
  },
  {
    "id": "74",
    "folder": "74_Cisplatin",
    "title": [
      "Cisplatin · DNA crosslink",
      "顺铂 · DNA 配位交联"
    ],
    "group": [
      "Experimental reference",
      "实验坐标"
    ],
    "category": [
      "Small molecules and metals",
      "小分子与金属药物"
    ],
    "question": [
      "Covalent topology",
      "共价拓扑"
    ],
    "scope": [
      "The complex shows a platinum–DNA crosslink. Use the deposited mmCIF for metal coordination and atom names.",
      "顺铂与 DNA 的交联结构。配位及原子命名以 CIF 为准。"
    ],
    "aliases": "",
    "sources": {
      "3LPV": "https://www.rcsb.org/structure/3LPV"
    },
    "views": [
      {
        "file": "74_Cisplatin_3LPV.pdb",
        "points": 1130,
        "gaps": 0,
        "chains": 4,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      }
    ],
    "background": [
      "Cisplatin can crosslink adjacent guanines on one DNA strand, altering local duplex geometry.",
      "顺铂可在同一条 DNA 链的相邻鸟嘌呤之间形成交联，改变局部双螺旋几何。"
    ],
    "limit": [
      "Specifying a platinum ion alone leaves its coordination partners open. The deposited metal coordination records also carry information beyond a simple atom-pair list.",
      "只输入铂离子会留下配位对象未定的问题。实验结构中的金属配位记录还包含普通原子对清单无法表达的配位类型。"
    ],
    "check": [
      "In 3LPV chain A, Pt binds the N7 atoms of DG6 and DG7 at 2.073 and 2.108 Å. Their N7–Pt–N7 angle of 90.9° is consistent with adjacent sites in square-planar Pt(II) coordination.",
      "3LPV 的 A 链中，铂与 DG6、DG7 的 N7 距离分别为 2.073 和 2.108 Å。N7–Pt–N7 夹角为 90.9°，符合平面四方形 Pt(II) 配位中相邻位点的几何关系。"
    ],
    "ref": "https://doi.org/10.1016/j.jinorgbio.2010.04.005",
    "af3": [
      "AlphaFold Server accepts DNA, but its published ion list omits platinum and its ligand list omits CPT. Local AF3 can describe a platinum component, while bondedAtomPairs lacks the metal coordination type recorded for both guanine N7 contacts in 3LPV.",
      "AlphaFold Server 接收 DNA，但公布的离子清单不含铂，配体清单也不含 CPT。本地 AF3 可定义含铂组分，但 bondedAtomPairs 缺少 3LPV 中两处鸟嘌呤 N7 接触对应的金属配位类型。"
    ]
  },
  {
    "id": "75",
    "folder": "75_Sotorasib",
    "title": [
      "Sotorasib · Covalent ligand",
      "Sotorasib · 共价小分子"
    ],
    "group": [
      "Experimental reference",
      "实验坐标"
    ],
    "category": [
      "Small molecules and metals",
      "小分子与金属药物"
    ],
    "question": [
      "Covalent topology",
      "共价拓扑"
    ],
    "scope": [
      "This reference contains sotorasib covalently bound to KRAS G12C.",
      "Sotorasib 与 KRAS G12C 的共价复合物。"
    ],
    "aliases": "",
    "sources": {
      "6OIM": "https://www.rcsb.org/structure/6OIM"
    },
    "views": [
      {
        "file": "75_Sotorasib_6OIM.pdb",
        "points": 1613,
        "gaps": 1,
        "chains": 1,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      }
    ],
    "background": [
      "Sotorasib binds the switch-II pocket of KRAS G12C and forms a covalent adduct at the mutant cysteine.",
      "索托拉西布结合 KRAS G12C 的 switch-II 口袋，并与突变产生的半胱氨酸形成共价加合物。"
    ],
    "limit": [
      "AlphaFold 3 supports a named protein–ligand bond. The challenge here is to specify the reacted chemical component and identify the correct carbon atom.",
      "AlphaFold 3 支持指定蛋白与配体之间的共价键。本例的难点在于采用反应后的化学组分，并准确指定参与反应的碳原子。"
    ],
    "check": [
      "The 6OIM record connects Cys12 SG to MOV C25 at 1.805 Å, consistent with a C–S bond. This experimental reference tests atom naming and adduct geometry. Reaction rates need independent data.",
      "6OIM 记录了 Cys12 的 SG 与 MOV 的 C25 之间的连接，距离 1.805 Å，符合 C–S 键长。该实验参照可核对原子命名和加合物几何，反应速率仍需独立测量。"
    ],
    "ref": "https://doi.org/10.1038/s41586-019-1694-1",
    "af3": [
      "AlphaFold Server can model KRAS with GDP but lacks MOV in its ligand list. Local AF3 supports the covalent adduct if the reacted ligand is defined and Cys12 SG is explicitly paired with MOV C25.",
      "AlphaFold Server 能预测 KRAS 与 GDP，但配体清单不含 MOV。本地 AF3 支持此类共价加合物，前提是定义反应后的配体，并明确将 Cys12 的 SG 与 MOV 的 C25 相连。"
    ]
  },
  {
    "id": "76",
    "folder": "76_Lenalidomide",
    "title": [
      "Lenalidomide · Molecular glue",
      "Lenalidomide · 分子胶"
    ],
    "group": [
      "Experimental reference",
      "实验坐标"
    ],
    "category": [
      "Small molecules and metals",
      "小分子与金属药物"
    ],
    "question": [
      "Spatial constraints",
      "空间约束"
    ],
    "scope": [
      "The complex shows CRBN recruitment of CK1α by lenalidomide. Eight terminal bonds of Met or Ile were locally corrected.",
      "来那度胺介导的 CRBN–CK1α 招募复合物。"
    ],
    "aliases": "",
    "sources": {
      "5FQD": "https://www.rcsb.org/structure/5FQD"
    },
    "views": [
      {
        "file": "76_Lenalidomide_5FQD.pdb",
        "points": 23544,
        "gaps": 14,
        "chains": 6,
        "method": [
          "Locally revised experimental coordinates",
          "实验坐标局部修订"
        ]
      }
    ],
    "background": [
      "Lenalidomide acts as a molecular glue that recruits casein kinase 1α (CK1α) to cereblon (CRBN) for degradation.",
      "来那度胺作为分子胶，将酪蛋白激酶 1α（CK1α）招募至 CRBN，促进其降解。"
    ],
    "limit": [
      "A ligand pose inside CRBN accounts for one side of the interface. The recruitment question also requires a compatible CK1α surface at the exposed face of the ligand.",
      "配体在 CRBN 口袋内的姿势只描述了界面的一侧。要解释招募过程，还需在配体暴露面找到与之匹配的 CK1α 表面。"
    ],
    "check": [
      "In each of the two 5FQD copies, ten CRBN and six CK1α residues have a heavy atom within 4 Å of lenalidomide. This supports contact with both proteins. Degradation efficiency remains a functional question.",
      "5FQD 两份复合物中，各有 10 个 CRBN 残基和 6 个 CK1α 残基的重原子距来那度胺不超过 4 Å，支持配体同时接触两种蛋白。降解效率仍需功能实验验证。"
    ],
    "ref": "https://doi.org/10.1038/nature16979",
    "af3": [
      "AlphaFold Server accepts the individual protein sequences in 5FQD, but its ligand list omits lenalidomide (LVY). Local AF3 can include the ligand. Recovering its simultaneous contacts with CRBN and CK1α still requires comparison with the experimental interface.",
      "AlphaFold Server 接收 5FQD 中各蛋白的序列，但配体清单不含来那度胺（LVY）。本地 AF3 可加入该配体，能否同时恢复它与 CRBN 和 CK1α 的接触仍需对照实验界面。"
    ]
  },
  {
    "id": "77",
    "folder": "77_Doxil",
    "title": [
      "Doxil · Liposomal formulation",
      "Doxil · 脂质体药物"
    ],
    "group": [
      "Mixed or simplified model",
      "混合与简化"
    ],
    "category": [
      "Nanoformulations and cell therapies",
      "纳米制剂与细胞药物"
    ],
    "question": [
      "Large assemblies",
      "超大体系"
    ],
    "scope": [
      "An 80 nm example shows the bilayer surfaces, PEG brush and intraliposomal drug phase. An individual doxorubicin molecule is also available. Point counts encode display density.",
      "80 nm 脂质体示例，OUT/INN 为膜的外内表面，PGB 为 PEG 刷层，DOX 为腔内棒状药物相。另附多柔比星单分子。采样点数量只控制图形密度，不能解读为实际化学计量。"
    ],
    "aliases": "Doxil",
    "sources": {
      "DOXIL": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1c153e9e-4cf2-4ac7-9cf9-16f9b48d7dce",
      "PubChem:31703": "https://pubchem.ncbi.nlm.nih.gov/compound/31703"
    },
    "views": [
      {
        "file": "77_Doxil.pdb",
        "points": 16209,
        "gaps": 0,
        "chains": 4,
        "method": [
          "Coarse-grained refinement",
          "粗粒优化"
        ]
      },
      {
        "file": "77_Doxil_doxorubicin.pdb",
        "points": 39,
        "gaps": 0,
        "chains": 1,
        "method": [
          "MMFF94s",
          "MMFF94s"
        ]
      }
    ],
    "background": [
      "Doxil encapsulates doxorubicin in a PEG-coated liposome. The carrier and the internal drug phase occupy different length scales.",
      "Doxil 将多柔比星包封在 PEG 修饰的脂质体内，载体和腔内药物相需要在不同尺度下观察。"
    ],
    "limit": [
      "The drug’s molecular graph leaves the bilayer thickness, PEG coverage and shape of the internal drug phase undetermined.",
      "单个药物分子的化学图无法确定脂质双层厚度、PEG 覆盖程度及腔内药物相的形状。"
    ],
    "check": [
      "The two membrane surfaces have radii of about 40 and 36 nm, leaving a 4 nm shell. The internal rod resembles features in cryo-TEM of Doxil-like liposomes. The sample points give no drug loading measurement.",
      "两层膜表面的半径约为 40 和 36 nm，对应约 4 nm 的膜厚。腔内棒状结构与类似 Doxil 脂质体的冷冻透射电镜观察相符，采样点数无法换算成实际载药量。"
    ],
    "ref": "https://doi.org/10.3390/pharmaceutics13010123",
    "af3": [
      "Local AF3 can accept doxorubicin as a ligand. The formulation also requires a lipid bilayer, a PEG brush and an internal drug phase. The input has no direct way to specify the 80 nm vesicle’s concentric surfaces and drug distribution.",
      "本地 AF3 可将多柔比星作为配体输入。完整制剂还包含脂质双层、PEG 刷层和腔内药物相，现有输入无法直接指定这个 80 nm 囊泡的同心膜表面和药物分布。"
    ]
  },
  {
    "id": "78",
    "folder": "78_Ferumoxytol",
    "title": [
      "Ferumoxytol · Core and shell",
      "Ferumoxytol · 无机核与聚糖外壳"
    ],
    "group": [
      "Mixed or simplified model",
      "混合与简化"
    ],
    "category": [
      "Nanoformulations and cell therapies",
      "纳米制剂与细胞药物"
    ],
    "question": [
      "Large assemblies",
      "超大体系"
    ],
    "scope": [
      "An illustrative 23 nm particle contains a roughly 7 nm iron oxide core and a sampled carbohydrate shell. Point counts encode display density.",
      "23 nm 颗粒示例，约 7 nm 氧化铁核心 FER，GLY 代表外层多糖的体积采样。采样点数量只控制图形密度，不能解读为实际化学计量。"
    ],
    "aliases": "ferumoxytol / Feraheme",
    "sources": {
      "FERAHEME": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=32b0e320-a739-11dc-a704-0002a5d5c51b"
    },
    "views": [
      {
        "file": "78_Ferumoxytol.pdb",
        "points": 6562,
        "gaps": 0,
        "chains": 12,
        "method": [
          "Coarse-grained refinement",
          "粗粒优化"
        ]
      }
    ],
    "background": [
      "Ferumoxytol delivers iron intravenously using a carbohydrate-coated iron oxide nanoparticle.",
      "Ferumoxytol 通过静脉给药补充铁，颗粒由氧化铁核心和多糖包覆层构成。"
    ],
    "limit": [
      "An ion list leaves the crystal lattice, nonstoichiometric composition and hydration of the flexible shell unspecified. These properties affect particle size.",
      "离子清单难以描述氧化铁的晶格、非化学计量组成和柔性外壳的水合状态，这些因素都会影响粒径。"
    ],
    "check": [
      "The selected 23 nm outer diameter lies within the reported 17–31 nm colloidal range. This checks the illustrative scale. Iron content and crystal phase require materials characterization.",
      "示例选取的 23 nm 外径落在文献所报 17–31 nm 胶体粒径范围内，支持图示的尺度选择。铁含量和晶相仍需材料表征。"
    ],
    "ref": "https://doi.org/10.7150/thno.67375",
    "af3": [
      "AlphaFold Server accepts iron ions, but individual ions do not specify a nonstoichiometric iron oxide lattice. The hydrated carbohydrate shell and colloidal size distribution require additional materials data beyond a molecular structure prediction.",
      "AlphaFold Server 接收铁离子，但单个离子无法指定非化学计量氧化铁晶格。水合多糖外壳和胶体粒径分布还需要分子结构预测之外的材料表征数据。"
    ]
  },
  {
    "id": "79",
    "folder": "79_Cilta-cel",
    "title": [
      "Cilta-cel · CAR-T receptor",
      "Cilta-cel · CAR-T 表面受体"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Nanoformulations and cell therapies",
      "纳米制剂与细胞药物"
    ],
    "question": [
      "Spatial constraints",
      "空间约束"
    ],
    "scope": [
      "A mature LCAR-B38M construct uses a proxy VHH fold from 7EOW and an idealized transmembrane helix. The hinge and intracellular tail are modeled. The membrane, BCMA and cell are omitted.",
      "按专利 SEQ ID 1/5/3/15/8/12/10 串联 LCAR-B38M 成熟受体，去除信号肽。7EOW 仅代理 VHH 折叠，跨膜段用理想螺旋，铰链与胞内尾为构象假说。未加入膜、BCMA 或整细胞。"
    ],
    "aliases": "",
    "sources": {
      "US20210128618A1": "https://patents.google.com/patent/US20210128618A1/en",
      "7EOW": "https://www.rcsb.org/structure/7EOW"
    },
    "views": [
      {
        "file": "79_Cilta-cel.pdb",
        "points": 3589,
        "gaps": 0,
        "chains": 1,
        "method": [
          "Amber ff14SB",
          "Amber ff14SB"
        ]
      }
    ],
    "background": [
      "Cilta-cel is a CAR T-cell therapy for multiple myeloma. Its receptor uses tandem single-domain antibodies to recognize BCMA.",
      "西达基奥仑赛是治疗多发性骨髓瘤的 CAR-T 细胞疗法，受体通过串联的两个单域抗体识别 BCMA。"
    ],
    "limit": [
      "A receptor sequence leaves membrane tilt, receptor clustering and antigen spacing undetermined. These variables affect whether both domains can engage at once.",
      "受体序列无法确定膜上倾角、受体聚集状态和抗原间距，而这些变量会影响两个识别域能否同时结合。"
    ],
    "check": [
      "Two modeled disulfides, Cys22–96 and Cys146–217, span 2.035 and 2.036 Å. Their geometry supports the two antibody domains locally. The proxy template provides no BCMA binding pose.",
      "模型中 Cys22–96 和 Cys146–217 两条二硫键分别长 2.035 和 2.036 Å，支持两个抗体域的局部几何。替代模板无法确定 BCMA 结合姿势。"
    ],
    "ref": "https://doi.org/10.1186/s13045-018-0681-6",
    "af3": [
      "AF3 can model the receptor domains and BCMA. Its molecular input cannot directly impose receptor density, membrane tilt or antigen spacing across a cell surface, all of which influence engagement by the two recognition domains.",
      "AF3 可预测受体结构域和 BCMA，但分子输入无法直接规定细胞表面的受体密度、膜上倾角及抗原间距。这些因素都会影响两个识别域的结合方式。"
    ]
  },
  {
    "id": "80",
    "folder": "80_Lecanemab",
    "title": [
      "Lecanemab · Anti-Aβ IgG",
      "Lecanemab · 抗 Aβ 抗体"
    ],
    "group": [
      "Computational model",
      "计算建模"
    ],
    "category": [
      "Bispecific and multivalent antibodies",
      "BsAb 与多价抗体"
    ],
    "question": [
      "Composition",
      "组成异质性"
    ],
    "scope": [
      "The unbound antibody uses ABodyBuilder2 variable domains and omits Fc glycans. A separate Aβ42 fibril is included. The binding interface remains open.",
      "H/L 与 K/M 分别为两臂。抗 Aβ 全抗体。游离态，Fv 使用 ABodyBuilder2 单模型。附 Aβ42 纤维独立参照，未指定结合界面。抗体按序列重建，未加 Fc 糖链。"
    ],
    "aliases": "",
    "sources": {
      "1HZH": "https://www.rcsb.org/structure/1HZH",
      "7Q4B": "https://www.rcsb.org/structure/7Q4B",
      "CHEMBL3833321": "https://www.ebi.ac.uk/chembl/explore/compound/CHEMBL3833321"
    },
    "views": [
      {
        "file": "80_Lecanemab.pdb",
        "points": 10366,
        "gaps": 0,
        "chains": 4,
        "method": [
          "Amber ff14SB",
          "Amber ff14SB"
        ]
      },
      {
        "file": "80_Lecanemab_7Q4B.pdb",
        "points": 2580,
        "gaps": 0,
        "chains": 10,
        "method": [
          "Checked archive",
          "归档核验"
        ]
      }
    ],
    "background": [
      "Lecanemab is a monospecific antibody against aggregated amyloid-β. Its two arms may encounter different epitope spacings across aggregate forms.",
      "仑卡奈单抗是识别聚集态 β-淀粉样蛋白（Aβ）的单特异性抗体，不同聚集形态可为两个抗体臂提供不同的表位间距。"
    ],
    "limit": [
      "A brain-derived Aβ42 fibril provides one antigen arrangement. Soluble protofibrils can present different surfaces, so a single filament leaves the binding geometry underdetermined.",
      "脑组织来源的 Aβ42 纤维只代表一种抗原排列。可溶性原纤维可能暴露不同表面，因此单一纤维结构难以确定抗体的结合方式。"
    ],
    "check": [
      "The IgG model has two heavy–light and two hinge disulfides linking its four chains. The separate 7Q4B fibril supplies a structural comparison. Bivalent occupancy requires a mapped binding interface.",
      "IgG 模型中，两条重轻链间二硫键和两条铰链二硫键连接四条链。独立的 7Q4B 纤维提供抗原形态参照，判断双臂能否同时结合仍需明确表位和结合界面。"
    ],
    "ref": "https://doi.org/10.1007/s13311-022-01308-6",
    "af3": [
      "AF3 can model antibody fragments and selected Aβ peptides. An input built around the 7Q4B fibril fixes one antigen arrangement and cannot directly establish which epitope spacings permit bivalent engagement across heterogeneous soluble protofibrils.",
      "AF3 能预测抗体片段及选定的 Aβ 肽。以 7Q4B 纤维为基础的输入只固定了一种抗原排列，无法直接判断在形态各异的可溶性原纤维上，哪些表位间距允许双臂同时结合。"
    ]
  }
];
