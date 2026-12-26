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

const importTargets = (target: unknown): string[] => {
  if (typeof target === "string" && target.trim()) {
    return [target];
  }
  return target && typeof target === "object" ? Object.values(target).flatMap(importTargets) : [];
};

export const getPackageLibTargets = async (folder: vscode.Uri): Promise<string[]> => {
  try {
    const content = await vscode.workspace.fs.readFile(vscode.Uri.joinPath(folder, "package.json"));
    const pkg = JSON.parse(Buffer.from(content).toString("utf8"));
    return [...new Set(importTargets(pkg?.imports?.["#lib/*"]))];
  } catch {
    return [];
  }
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

  const usePackageAlias = !configuredComponents(config) && (await getPackageLibTargets(workspaceFolder.uri)).length > 0;
  return resolveImportAliases(config, usePackageAlias ? "#lib" : DEFAULT_LIB_ALIAS);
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
