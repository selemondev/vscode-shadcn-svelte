import * as vscode from "vscode";
import { DEFAULT_LIB_ALIAS, IMPORTS_INCLUDE_INDEX_JS_SETTING } from "./constants";
import type { ComponentsConfig, ImportAliases, SnippetScope } from "./types";

const normalizeAlias = (value: unknown) => {
  if (typeof value === "string") {
    return value.trim().replace(/\/+$/, "") || undefined;
  }
};

const configuredComponents = (config: ComponentsConfig | null) => {
  const components = normalizeAlias(config?.aliases?.components);
  if (components) {
    return components;
  }

  const lib = normalizeAlias(config?.aliases?.lib);
  if (lib) {
    return `${lib}/components`;
  }

  // A conventional UI path also identifies the parent of app-sidebar.svelte.
  const ui = normalizeAlias(config?.aliases?.ui);
  if (ui?.endsWith("/components/ui")) {
    return ui.replace(/\/ui$/, "");
  }
  if (ui?.startsWith("#lib/")) {
    return "#lib/components";
  }
};

export const resolveImportAliases = (
  config: ComponentsConfig | null,
  fallbackLib = DEFAULT_LIB_ALIAS,
): ImportAliases => {
  const components = configuredComponents(config) ?? `${fallbackLib}/components`;
  const ui = normalizeAlias(config?.aliases?.ui) ?? `${components}/ui`;
  return { ui, components };
};

const hasImportTarget = (target: unknown): boolean => {
  if (typeof target === "string") {
    return target.trim().length > 0;
  }
  return !!target && typeof target === "object" && Object.values(target).some(hasImportTarget);
};

const getPackageLibAlias = async (folder: vscode.Uri) => {
  try {
    const content = await vscode.workspace.fs.readFile(vscode.Uri.joinPath(folder, "package.json"));
    const pkg = JSON.parse(Buffer.from(content).toString("utf8"));
    if (hasImportTarget(pkg?.imports?.["#lib/*"])) {
      return "#lib";
    }
  } catch {
    // A package manifest is optional for snippet completions.
  }
  return DEFAULT_LIB_ALIAS;
};

export const getIncludeIndexJsSetting = (document: vscode.TextDocument) =>
  vscode.workspace
    .getConfiguration(undefined, document.uri)
    .get<boolean>(IMPORTS_INCLUDE_INDEX_JS_SETTING, true);

export const getImportAliasesForDocument = async (
  document: vscode.TextDocument,
  invalidComponentsConfigWarnings: Set<string>,
) => {
  const workspaceFolder = vscode.workspace.getWorkspaceFolder(document.uri)
    ?? vscode.workspace.workspaceFolders?.find((folder) => folder.uri.scheme === "file");

  if (!workspaceFolder) {
    return resolveImportAliases(null);
  }

  let config: ComponentsConfig | null = null;
  try {
    const configPath = vscode.Uri.joinPath(workspaceFolder.uri, "components.json");
    const configContent = await vscode.workspace.fs.readFile(configPath);
    const rawConfig = Buffer.from(configContent).toString("utf8");
    config = JSON.parse(rawConfig) as ComponentsConfig;

    invalidComponentsConfigWarnings.delete(workspaceFolder.uri.toString());
  } catch (error) {
    if (!(error instanceof vscode.FileSystemError && error.code === "FileNotFound")) {
      warnInvalidComponentsConfig(workspaceFolder, invalidComponentsConfigWarnings);
    }
  }

  const fallbackLib = configuredComponents(config) ? undefined : await getPackageLibAlias(workspaceFolder.uri);
  return resolveImportAliases(config, fallbackLib);
};

const warnInvalidComponentsConfig = (
  workspaceFolder: vscode.WorkspaceFolder,
  invalidComponentsConfigWarnings: Set<string>,
) => {
  const workspaceKey = workspaceFolder.uri.toString();
  if (invalidComponentsConfigWarnings.has(workspaceKey)) {
    return;
  }

  invalidComponentsConfigWarnings.add(workspaceKey);
  void vscode.window.showWarningMessage(
    `shadcn/svelte: Failed to parse components.json in ${workspaceFolder.name}. Using fallback import aliases.`,
  );
};

export const getSvelteSnippetScope = (
  document: vscode.TextDocument,
  position: vscode.Position,
  currentWord: string,
): SnippetScope => {
  if (currentWord.startsWith("cni") || currentWord.startsWith("shadcn-i")) {
    return "import";
  }

  if (currentWord.startsWith("cnx") || currentWord.startsWith("shadcn-x")) {
    return "usage";
  }

  const textBeforeCursor = document.getText(new vscode.Range(new vscode.Position(0, 0), position));
  const lastOpenScript = textBeforeCursor.lastIndexOf("<script");
  const lastCloseScript = textBeforeCursor.lastIndexOf("</script>");

  return lastOpenScript > lastCloseScript ? "import" : "usage";
};
