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
    ]
  }
];
