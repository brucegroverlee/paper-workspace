// Bridge to the File Nesting Explorer extension (GroverLee.file-nesting-explorer), an alternative to the Explorer.
import * as vscode from 'vscode';

const EXTENSION_ID = 'GroverLee.file-nesting-explorer';
const REVEAL_COMMAND = 'fileNestingExplorer.reveal';

/** Whether File Nesting Explorer is installed in a version that has the reveal command (older ones do not). */
export function hasFileNestingExplorer(): boolean {
  const commands: { command?: string }[] = vscode.extensions.getExtension(EXTENSION_ID)?.packageJSON?.contributes?.commands ?? [];
  return commands.some((c) => c.command === REVEAL_COMMAND);
}

/** Select `uri` in File Nesting Explorer's tree without taking keyboard focus. Resolves to whether it was revealed. */
export async function revealInFileNestingExplorer(uri: vscode.Uri): Promise<boolean> {
  try {
    return (await vscode.commands.executeCommand<boolean>(REVEAL_COMMAND, uri, { select: true, focus: false, expand: false })) === true;
  } catch (e) {
    console.warn('[paper-workspace] reveal in File Nesting Explorer failed', e);
    return false;
  }
}
