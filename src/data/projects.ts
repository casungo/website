import type { ImageMetadata } from "astro";

import BeRealImg from "@images/bereal.png";
import CartaVivaImg from "@images/cartaviva.png";
import Excel2MdImg from "@images/excel2md.png";
import MarkdownDocx from "@images/markdown-docx-formatter.png";
import MsgEmlViewer from "@images/msg-eml-viewer.png";
import OsservaprezziCarburantiHa from "@images/osservaprezzi-carburanti-ha.jpg";
import P7mReaderImg from "@images/p7m-reader.png";
import PuntarioImg from "@images/puntario.png";
import RelationSync from "@images/relation-sync.png";
import Sedbot from "@images/sedbot.png";
import SplitMediaImg from "@images/splitmedia.png";

import type { UiTranslationKey } from "@i18n/utils";

export interface ProjectItem {
  id: string;
  category: "app" | "open-source";
  img: ImageMetadata;
  titleKey: UiTranslationKey;
  descKey: UiTranslationKey;
  btnLink: string;
  btnTextKey: UiTranslationKey;
  btnIcon: string;
  tags: string[];
}

export const projects: ProjectItem[] = [
  {
    id: "bereal",
    category: "app",
    img: BeRealImg,
    titleKey: "apps.cards.bereal.title",
    descKey: "apps.cards.bereal.desc",
    btnLink: "https://berealgdprviewer.eu",
    btnTextKey: "apps.cards.bereal.btnText",
    btnIcon: "material-symbols:open-in-new-rounded",
    tags: ["BeReal", "GDPR"],
  },
  {
    id: "cartaviva",
    category: "app",
    img: CartaVivaImg,
    titleKey: "apps.cards.cartaviva.title",
    descKey: "apps.cards.cartaviva.desc",
    btnLink: "https://cartaviva.casungo.top",
    btnTextKey: "apps.cards.cartaviva.btnText",
    btnIcon: "material-symbols:open-in-new-rounded",
    tags: ["Handwriting", "PDF", "SVG"],
  },
  {
    id: "puntario",
    category: "app",
    img: PuntarioImg,
    titleKey: "apps.cards.puntario.title",
    descKey: "apps.cards.puntario.desc",
    btnLink: "https://puntario.casungo.top",
    btnTextKey: "apps.cards.puntario.btnText",
    btnIcon: "material-symbols:open-in-new-rounded",
    tags: ["Scoreboard", "PWA"],
  },
  {
    id: "excel2md",
    category: "app",
    img: Excel2MdImg,
    titleKey: "apps.cards.excel2md.title",
    descKey: "apps.cards.excel2md.desc",
    btnLink: "https://exceltomarkdown.app",
    btnTextKey: "apps.cards.excel2md.btnText",
    btnIcon: "material-symbols:table-chart-outline",
    tags: ["Excel", "Markdown"],
  },
  {
    id: "osservaprezziCarburantiHa",
    category: "open-source",
    img: OsservaprezziCarburantiHa,
    titleKey: "projects.cards.osservaprezziCarburantiHa.title",
    descKey: "projects.cards.osservaprezziCarburantiHa.desc",
    btnLink: "https://github.com/casungo/osservaprezzi-carburanti-ha",
    btnTextKey: "projects.cards.osservaprezziCarburantiHa.btnText",
    btnIcon: "bxl:github",
    tags: ["Home Assistant", "Fuel prices"],
  },
  {
    id: "p7mreader",
    category: "app",
    img: P7mReaderImg,
    titleKey: "apps.cards.p7mreader.title",
    descKey: "apps.cards.p7mreader.desc",
    btnLink: "https://p7mreader.eu",
    btnTextKey: "apps.cards.p7mreader.btnText",
    btnIcon: "material-symbols:open-in-new-rounded",
    tags: ["P7M", "Digital signatures"],
  },
  {
    id: "markdownDocx",
    category: "app",
    img: MarkdownDocx,
    titleKey: "projects.cards.markdownDocx.title",
    descKey: "projects.cards.markdownDocx.desc",
    btnLink: "https://markdown-docx-formatter.casungo.top",
    btnTextKey: "projects.cards.markdownDocx.btnText",
    btnIcon: "material-symbols:open-in-new-rounded",
    tags: ["Markdown", "DOCX"],
  },
  {
    id: "relationSync",
    category: "open-source",
    img: RelationSync,
    titleKey: "projects.cards.relationSync.title",
    descKey: "projects.cards.relationSync.desc",
    btnLink: "https://github.com/casungo/relation-sync-plugin",
    btnTextKey: "projects.cards.relationSync.btnText",
    btnIcon: "bxl:github",
    tags: ["Obsidian", "YAML"],
  },
  {
    id: "msgEmlViewer",
    category: "app",
    img: MsgEmlViewer,
    titleKey: "projects.cards.msgEmlViewer.title",
    descKey: "projects.cards.msgEmlViewer.desc",
    btnLink: "https://msgemlviewer.casungo.top",
    btnTextKey: "projects.cards.msgEmlViewer.btnText",
    btnIcon: "material-symbols:open-in-new-rounded",
    tags: ["Email", "MSG", "EML"],
  },
  {
    id: "splitmedia",
    category: "app",
    img: SplitMediaImg,
    titleKey: "apps.cards.splitmedia.title",
    descKey: "apps.cards.splitmedia.desc",
    btnLink: "https://splityourmedia.top",
    btnTextKey: "apps.cards.splitmedia.btnText",
    btnIcon: "material-symbols:call-split",
    tags: ["Audio", "Video"],
  },
  {
    id: "sedbot",
    category: "open-source",
    img: Sedbot,
    titleKey: "projects.cards.sedbot.title",
    descKey: "projects.cards.sedbot.desc",
    btnLink: "https://github.com/casungo/sedbot",
    btnTextKey: "projects.cards.sedbot.btnText",
    btnIcon: "bxl:github",
    tags: ["Telegram", "Cloudflare Workers"],
  },
];
