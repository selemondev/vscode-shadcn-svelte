import { expect, it, vi } from "vitest";
import { Position, Range, Uri, workspace } from "vscode";
import type { ExtensionContext, TextDocument } from "vscode";
import { ShadcnSnippetCompletionProvider } from "./completion-provider";

it("replaces the whole hyphenated import prefix without caching another document's range", async () => {
  const provider = new ShadcnSnippetCompletionProvider({
    extensionPath: process.cwd(),
    globalState: { get: () => ({ updatedAt: Date.now(), components: [] }) },
  } as unknown as ExtensionContext);
  await provider.initialize();

  vi.mocked(workspace.getWorkspaceFolder).mockReturnValue({ index: 0, name: "app", uri: Uri.file("/app") });
  vi.mocked(workspace.fs.readFile).mockResolvedValue(Buffer.from('{"aliases":{"lib":"#lib"}}'));

  const complete = async (languageId: string, line: string) => {
    const position = new Position(0, line.length);
    const document = {
      languageId,
      uri: Uri.file(`/app/demo.${languageId}`),
      getWordRangeAtPosition: (_: Position, pattern: RegExp) => {
        const start = line.search(pattern);
        return start < 0 ? undefined : new Range(new Position(0, start), position);
      },
      getText: (range: Range) => line.slice(range.start.character, range.end.character),
    } as TextDocument;
    const { items } = await provider.provideCompletionItems(document, position);
    return items.find((item) => item.filterText === line.trim());
  };

  const svelte = await complete("svelte", "  cni-x-button");
  const ts = await complete("typescript", "cni-x-button");
  const js = await complete("javascript", "cni-button");
  expect(svelte?.range).toEqual(new Range(new Position(0, 2), new Position(0, 14)));
  expect(ts?.range).toEqual(new Range(new Position(0, 0), new Position(0, 12)));
  expect(js?.range).toEqual(new Range(new Position(0, 0), new Position(0, 10)));
  expect(String(svelte?.insertText)).toContain("#lib/components/ui/button/index.js");
});
