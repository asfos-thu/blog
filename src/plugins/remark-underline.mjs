import { visit } from "unist-util-visit";

// Pages CMS saves underlined text as ++text++.
export function remarkUnderline() {
	return (tree) => {
		visit(tree, "text", (node, index, parent) => {
			const parts = node.value.split(/\+\+([^+\n]+)\+\+/g);
			if (parts.length === 1) return;
			const nodes = parts.map((value, i) => {
				const text = { type: "text", value };
				return i % 2
					? { type: "underline", data: { hName: "u" }, children: [text] }
					: text;
			});
			parent.children.splice(index, 1, ...nodes);
			return index + nodes.length;
		});
	};
}
