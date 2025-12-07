// utils/codeSlicer.js
import * as parser from "@babel/parser";
import traverseModule from "@babel/traverse";
const traverse = traverseModule.default;
import fs from "fs";

/**
 * Simple backward slicer for JavaScript code (single file).
 * Finds statements that influence a given variable name.
 */

export function sliceCode(filePath, targetVar) {
  const source = fs.readFileSync(filePath, "utf8");

  // Parse code to AST
  const ast = parser.parse(source, {
    sourceType: "module",
    plugins: ["jsx", "classProperties"],
  });

  // Collect variable definitions and usages
  const reads = {};
  const writes = {};

  traverse(ast, {
    Identifier(path) {
      const name = path.node.name;
      const line = path.node.loc?.start.line;

      if (!line) return;

      if (path.isReferencedIdentifier()) {
        reads[line] = (reads[line] || new Set()).add(name);
      }

      if (
        path.parent.type === "VariableDeclarator" &&
        path.parent.id === path.node
      ) {
        writes[line] = (writes[line] || new Set()).add(name);
      }
    },
  });

  // Backward slice: find lines writing to vars used by targetVar
  const influencing = new Set();
  const toVisit = [targetVar];

  while (toVisit.length) {
    const v = toVisit.pop();
    for (const [line, vars] of Object.entries(writes)) {
      if (vars.has(v)) {
        influencing.add(parseInt(line));
        // Add vars used on that line (reads)
        if (reads[line]) {
          for (const r of reads[line]) toVisit.push(r);
        }
      }
    }
  }

  const lines = source.split("\n");
  console.log(`Backward slice for variable "${targetVar}":`);
  for (const i of Array.from(influencing).sort((a, b) => a - b)) {
    console.log(`${i}: ${lines[i - 1]}`);
  }
}
