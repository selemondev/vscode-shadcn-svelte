import {
  FileSystemError,
  Position,
  Uri,
  window,
  workspace,
} from "vscode";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  getIncludeIndexJsSetting,
  getSvelteSnippetScope,
  getImportAliasesForDocument,
  resolveImportAliases,
} from "./document-config";
import { DEFAULT_UI_ALIAS, IMPORTS_INCLUDE_INDEX_JS_SETTING } from "./constants";

type MockDocument = {
  uri: ReturnType<typeof Uri.file>;
  getText: (range?: { end: Position }) => string;
};

type MockWorkspaceFolder = {
  index: number;
  name: string;
  uri: ReturnType<typeof Uri.file>;
};

const getOffset = (text: string, position: Position) => {
  const lines = text.split("\n");
  let offset = 0;

  for (let index = 0; index < position.line; index += 1) {
    offset += (lines[index]?.length ?? 0) + 1;
  }

  return offset + position.character;
};

const createDocument = (text: string) => ({
  uri: Uri.file("/workspace/App.svelte"),
  getText: (range?: { end: Position }) =>
    range ? text.slice(0, getOffset(text, range.end)) : text,
}) as unknown as MockDocument;

describe("document config helpers", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    (workspace as { workspaceFolders: MockWorkspaceFolder[] | undefined }).workspaceFolders = undefined;
  });

  it("resolves the UI alias from config fallbacks", () => {
    expect(resolveImportAliases({ aliases: { ui: "@/ui/" } }).ui).toBe("@/ui");
    expect(resolveImportAliases({ aliases: { components: "@/components/" } }).ui).toBe("@/components/ui");
    expect(resolveImportAliases({ aliases: { lib: "@lib/" } }).ui).toBe("@lib/components/ui");
    expect(resolveImportAliases(null).ui).toBe(DEFAULT_UI_ALIAS);
  });

  it("keeps explicit aliases ahead of package imports and normalizes paths", () => {
    expect(resolveImportAliases({
      aliases: { ui: " @/design/ ", components: "@app/widgets/", lib: "@lib" },
    }, "#lib")).toEqual({ ui: "@/design", components: "@app/widgets" });
    expect(resolveImportAliases({ aliases: { lib: "$lib" } }, "#lib").ui).toBe(DEFAULT_UI_ALIAS);
    expect(resolveImportAliases({ aliases: { ui: "#lib/components/ui" } }).components).toBe("#lib/components");
  });

  it.each([
    [undefined, { "#lib/*": "./src/lib/*" }, "#lib/components/ui"],
    ["{invalid", { "#lib/*": "./src/lib/*" }, "#lib/components/ui"],
    ["{}", { "#lib/*": { default: "./src/lib/*" } }, "#lib/components/ui"],
    ['{"aliases":{"lib":"  "}}', { "#lib/*": "./src/lib/*" }, "#lib/components/ui"],
    ['{"aliases":{"ui":"@/ui"}}', { "#lib/*": "./src/lib/*" }, "@/ui"],
    ['{"aliases":{"components":"@/widgets"}}', { "#lib/*": "./src/lib/*" }, "@/widgets/ui"],
    [undefined, { "#lib": "./src/lib/index.js" }, DEFAULT_UI_ALIAS],
    [undefined, { "#lib/*": null }, DEFAULT_UI_ALIAS],
  ] as const)("resolves workspace imports for components.json %s and imports %j", async (config, imports, expected) => {
    vi.mocked(workspace.getWorkspaceFolder).mockReturnValue({ index: 0, name: "app", uri: Uri.file("/workspace") });
    vi.mocked(workspace.fs.readFile).mockImplementation(async (uri) => {
      if (uri.fsPath === "/workspace/package.json") {
        return Buffer.from(JSON.stringify({ imports }));
      }
      if (uri.fsPath === "/workspace/components.json" && config !== undefined) {
        return Buffer.from(config);
      }
      throw FileSystemError.FileNotFound();
    });

    const aliases = await getImportAliasesForDocument(createDocument("") as never, new Set());
    expect(aliases.ui).toBe(expected);
    if (expected === "@/ui") {
      expect(aliases.components).toBe("#lib/components");
    }
  });

  it("reads the includeIndexJs setting from the workspace configuration", () => {
    const get = vi.fn().mockReturnValue(false);
    vi.mocked(workspace.getConfiguration).mockReturnValue({ get } as never);

    expect(getIncludeIndexJsSetting(createDocument("") as never)).toBe(false);
    expect(get).toHaveBeenCalledWith(IMPORTS_INCLUDE_INDEX_JS_SETTING, true);
  });

  it("reads and normalizes the UI alias from components.json", async () => {
    const workspaceFolder: MockWorkspaceFolder = { index: 0, name: "app", uri: Uri.file("/workspace") };
    vi.mocked(workspace.getWorkspaceFolder).mockReturnValue(workspaceFolder as never);
    (workspace as { workspaceFolders: MockWorkspaceFolder[] | undefined }).workspaceFolders = [workspaceFolder];
    vi.mocked(workspace.fs.readFile).mockResolvedValue(
      Buffer.from(JSON.stringify({ aliases: { ui: "@/custom-ui/" } })),
    );

    await expect(getImportAliasesForDocument(createDocument("") as never, new Set())).resolves.toMatchObject({ ui: "@/custom-ui" });
    expect(window.showWarningMessage).not.toHaveBeenCalled();
  });

  it("falls back to the default alias when components.json is missing", async () => {
    const workspaceFolder: MockWorkspaceFolder = { index: 0, name: "app", uri: Uri.file("/workspace") };
    vi.mocked(workspace.getWorkspaceFolder).mockReturnValue(workspaceFolder as never);
    vi.mocked(workspace.fs.readFile).mockRejectedValue(FileSystemError.FileNotFound());

    await expect(getImportAliasesForDocument(createDocument("") as never, new Set())).resolves.toMatchObject({ ui: DEFAULT_UI_ALIAS });
    expect(window.showWarningMessage).not.toHaveBeenCalled();
  });

  it("warns once when components.json is invalid", async () => {
    const workspaceFolder: MockWorkspaceFolder = { index: 0, name: "app", uri: Uri.file("/workspace") };
    const warnings = new Set<string>();
    vi.mocked(workspace.getWorkspaceFolder).mockReturnValue(workspaceFolder as never);
    vi.mocked(workspace.fs.readFile).mockResolvedValue(Buffer.from("{invalid json"));

    await expect(getImportAliasesForDocument(createDocument("") as never, warnings)).resolves.toMatchObject({ ui: DEFAULT_UI_ALIAS });
    await expect(getImportAliasesForDocument(createDocument("") as never, warnings)).resolves.toMatchObject({ ui: DEFAULT_UI_ALIAS });

    expect(window.showWarningMessage).toHaveBeenCalledTimes(1);
  });

  it("detects import and usage snippet scopes", () => {
    const document = createDocument(`<script>\n  cni-button\n  const value = true;\n</script>\n\nshadcn-x-button\n<Button />`);

    expect(getSvelteSnippetScope(document as never, new Position(1, 5), "cni-button")).toBe("import");
    expect(getSvelteSnippetScope(document as never, new Position(4, 5), "shadcn-x-button")).toBe("usage");
    expect(getSvelteSnippetScope(document as never, new Position(1, 2), "Button")).toBe("import");
    expect(getSvelteSnippetScope(document as never, new Position(5, 5), "Button")).toBe("usage");
  });
});
