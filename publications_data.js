/**
 * publications_data.js
 *
 * =====================================================
 * ✅ 論文の追加・更新はこのファイルだけ変更すればOKです
 * =====================================================
 *
 * 手順:
 *   1. 下の BIB_SOURCES の該当カテゴリに BibTeX エントリを追加する。
 *   2. オプションで PAPER_LINKS にリンク情報を追加する（DOI, PDF, Code など）。
 *   3. ファイルを保存してブラウザでリロードする。
 *
 * カテゴリの追加:
 *   BIB_SOURCES に新しいキーを追加し、index.html の
 *   pub-section-tabs にも tab を追加してください。
 */

/* ============================================================
   BibTeX ソース（カテゴリ別）
   ============================================================ */
const BIB_SOURCES = {
  // 国際会議
  international: `
@inproceedings{yamada2022reconstructed,
  title={Reconstructed student-teacher and discriminative networks for anomaly detection},
  author={Yamada, Shinji and Kamiya, Satoshi and Hotta, Kazuhiro},
  booktitle={2022 IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)},
  pages={2725--2732},
  year={2022},
  organization={IEEE}
}

@inproceedings{takama2023improvement,
  title={Improvement of Vision Transformer Using Word Patches},
  author={Takama, Ayato and Kato, Sota and Kamiya, Satoshi and Hotta, Kazuhiro},
  booktitle={Proceedings of the 18th International Joint Conference on Computer Vision, Imaging and Computer Graphics Theory and Applications},
  pages={731--736},
  year={2023},
  organization={SCITEPRESS-Science and Technology Publications}
}

@inproceedings{kamiya2023single,
  title={Single-particle tracking by graph transformer},
  author={Kamiya, Satoshi and Hotta, Kazuhiro and Tsunoyama, Taka-aki and Kusumi, Akihiro},
  booktitle={ICASSP 2023-2023 IEEE International Conference on Acoustics, Speech and Signal Processing (ICASSP)},
  pages={1--5},
  year={2023},
  organization={IEEE}
}

@inproceedings{kamiya2024tracking,
  title={Tracking correction method for rapid and random protein molecules movement},
  author={Kamiya, Satoshi and Toida, Keisuke and Tsunoyama, Taka-aki and Hotta, Kazuhiro},
  booktitle={Proceedings of the Asian Conference on Computer Vision},
  pages={3022--3037},
  year={2024}
}

@inproceedings{takama2024improvement,
  title={Improvement of TransUNet Using Word Patches Created from Different Dataset.},
  author={Takama, Ayato and Kamiya, Satoshi and Hotta, Kazuhiro},
  booktitle={ICPRAM},
  pages={378--385},
  year={2024}
}

@inproceedings{kamiya2024boundary,
  title={Boundary Contrastive Learning for Label-Efficient Medical Image Segmentation.},
  author={Kamiya, Satoshi and Yamashita, Kota and Hotta, Kazuhiro},
  booktitle={BMVC},
  year={2024}
}

@inproceedings{furukawa2024genetic,
  title={Genetic Information Analysis of Age-Related Macular Degeneration Fellow Eye Using Multi-modal Selective ViT},
  author={Furukawa, Yoichi and Kamiya, Satoshi and Sakurada, Yoichi and Kashiwagi, Kenji and Hotta, Kazuhiro},
  booktitle={European Conference on Computer Vision},
  pages={106--121},
  year={2024},
  organization={Springer}
}

@inproceedings{kamiya2025aso,
  title={ASO PatchCore: Memory-Efficient and Fast Anomaly Detection via Automatic Sampling Optimization},
  author={Satoshi, Kamiya and Kota, Yamashita and Kazuhiro, Hotta},
  booktitle={The International Conference on Computer Vision Theory and Applications (VISAPP2026)},
  year={2026},
  organization={Springer}
}
`,

  // 国内学会（必要な場合はここに追加）
  domestic: `
`,
};

/* ============================================================
   論文ごとの追加リンク情報（任意）
   キー = BibTeX の citation key
   ============================================================ */
const PAPER_LINKS = {
  // 例:
  // "kamiya2023single": {
  //   pdf:  "https://arxiv.org/pdf/XXXX.XXXXX",
  //   code: "https://github.com/yourusername/repo",
  //   doi:  "https://doi.org/10.XXXX/XXXXX",
  // },
  "yamada2022reconstructed": {
    doi: "https://ieeexplore.ieee.org/document/9981867",
  },
  "kamiya2023single": {
    doi: "https://ieeexplore.ieee.org/document/10095792",
    code: "https://github.com/Satoshi628/PTGT",
  },
  "kamiya2024tracking": {
    doi: "https://openaccess.thecvf.com/content/ACCV2024/html/Kamiya_Tracking_Correction_Method_for_Rapid_and_Random_Protein_Molecules_Movement_ACCV_2024_paper.html",
  },
  "furukawa2024genetic": {
    doi: "https://link.springer.com/chapter/10.1007/978-3-031-73013-9_7",
  },
};

/* ============================================================
   ハイライトする著者名（自分の名前）
   ============================================================ */
const HIGHLIGHT_AUTHORS = ["Kamiya, Satoshi", "神谷 聡", "Kamiya Satoshi"];
