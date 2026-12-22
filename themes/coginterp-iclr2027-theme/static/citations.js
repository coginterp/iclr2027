// Turns in-text citations such as [1–4] or [e.g., 2, 55–58] into buttons that open
// a popup with the matching entries of the page's "References" list.
const heading = document.querySelector("#references");
if (heading) {
    const entries = document.querySelectorAll("#references ~ ol > li");
    const citation = /(\[(?:e\.g\., )?\d+(?:(?:–|, )\d+)*\])/;

    const numbers = (text) => text.match(/\d+(?:–\d+)?/g).flatMap((part) => {
        const [first, last = first] = part.split("–").map(Number);
        return Array.from({ length: last - first + 1 }, (_, i) => first + i);
    });

    const citationNodes = (text) => {
        const popup = document.createElement("div");
        popup.className = "citation-popup";
        popup.popover = "auto";
        const list = popup.appendChild(document.createElement("ol"));
        for (const n of numbers(text)) {
            list.appendChild(entries[n - 1].cloneNode(true)).value = n;
        }

        const button = document.createElement("button");
        button.className = "citation";
        button.textContent = text;
        button.popoverTargetElement = popup;
        // Open towards the larger side of the window; the popup is at most half its height.
        button.addEventListener("click", () => {
            const box = button.getBoundingClientRect();
            const above = box.top > window.innerHeight / 2;
            const width = Math.min(560, document.documentElement.clientWidth - 24);
            const left = Math.min(box.left, document.documentElement.clientWidth - width - 12);
            popup.style.width = `${width}px`;
            popup.style.left = `${left + window.scrollX}px`;
            popup.style.top = `${(above ? box.top - 6 : box.bottom + 6) + window.scrollY}px`;
            popup.style.transform = above ? "translateY(-100%)" : "none";
        });
        return [button, popup];
    };

    const walker = document.createTreeWalker(document.querySelector("#content"), NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode() && !heading.contains(walker.currentNode)) {
        if (citation.test(walker.currentNode.data)) textNodes.push(walker.currentNode);
    }
    for (const node of textNodes) {
        node.replaceWith(...node.data.split(citation).flatMap((part) =>
            citation.test(part) ? citationNodes(part) : [part]));
    }
}
