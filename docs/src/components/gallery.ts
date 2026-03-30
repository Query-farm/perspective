// ┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
// ┃ ██████ ██████ ██████       █      █      █      █      █ █▄  ▀███ █       ┃
// ┃ ▄▄▄▄▄█ █▄▄▄▄▄ ▄▄▄▄▄█  ▀▀▀▀▀█▀▀▀▀▀ █ ▀▀▀▀▀█ ████████▌▐███ ███▄  ▀█ █ ▀▀▀▀▀ ┃
// ┃ █▀▀▀▀▀ █▀▀▀▀▀ █▀██▀▀ ▄▄▄▄▄ █ ▄▄▄▄▄█ ▄▄▄▄▄█ ████████▌▐███ █████▄   █ ▄▄▄▄▄ ┃
// ┃ █      ██████ █  ▀█▄       █ ██████      █      ███▌▐███ ███████▄ █       ┃
// ┣━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┫
// ┃ Copyright (c) 2017, the Perspective Authors.                              ┃
// ┃ ╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌ ┃
// ┃ This file is part of the Perspective library, distributed under the terms ┃
// ┃ of the [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0). ┃
// ┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

import EXAMPLES from "../data/features.js";
import { SUPERSTORE_TABLE } from "../data/superstore.js";
import { getColorMode, getPerspectiveTheme } from "./theme.js";

function showOverlay(index: number) {
    const overlay = document.createElement("div");
    overlay.className = "gallery-overlay";

    const viewer = document.createElement("perspective-viewer") as any;
    viewer.setAttribute("theme", getPerspectiveTheme());
    overlay.appendChild(viewer);

    overlay.addEventListener("click", (event) => {
        if (event.target === overlay) {
            overlay.remove();
            document
                .querySelectorAll(".gallery img")
                .forEach((img) => img.classList.remove("dimmed"));
        }
    });

    document.body.appendChild(overlay);

    SUPERSTORE_TABLE.then((table: any) => {
        viewer.load(table);
        viewer.restore({
            plugin: "Datagrid",
            group_by: [],
            expressions: {},
            split_by: [],
            sort: [],
            aggregates: {},
            ...EXAMPLES[index].config,
            settings: true,
        });
    });
}

export function initGallery(container: HTMLElement) {
    const color = getColorMode() === "dark" ? "_dark" : "";

    EXAMPLES.forEach((config: any, i: number) => {
        const img = document.createElement("img");
        img.alt = config.description;
        img.src = `/features/feature_${i}${color}.png`;
        img.addEventListener("click", () => {
            container
                .querySelectorAll("img")
                .forEach((el) => el.classList.add("dimmed"));
            showOverlay(i);
        });
        container.appendChild(img);
    });
}
