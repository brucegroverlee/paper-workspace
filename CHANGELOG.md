# Changelog

## 1.2.0

- File Nesting Explorer integration: when the [File Nesting Explorer](https://marketplace.visualstudio.com/items?itemName=GroverLee.file-nesting-explorer) extension is installed, selecting a file, editor or folder paper also selects it in the File Nesting Explorer panel. Toggle it with "Reveal file in File Nesting Explorer" in the ⚙ panel (shown only when the extension is installed) or the `paperWorkspace.revealInFileNestingExplorer` setting. It works independently of "Reveal file in Explorer", so the File Nesting Explorer can follow the canvas while the native Explorer stays closed. Needs a File Nesting Explorer version with the `fileNestingExplorer.reveal` command.

## 1.1.0

- Link routes: drag the middle handle of a selected link to bend it, drag or double-click bend points to move or remove them, and drag a link's label along the line or off to the side. *Reset path* and *Reset label position* in the link toolbar undo them.
- Align: select several items and right-click → *Align* to line them up by their left, center, right, top, middle or bottom edges. Locked items stay put.
- Refresh button in the canvas toolbar.
- Shift+click in a paper's code extends the text selection, like in VS Code, instead of box-selecting or deselecting the paper.
- "Reveal file in Explorer" option in the ⚙ panel (setting `paperWorkspace.revealInExplorer`), so selecting a paper no longer has to open the Explorer.
- The default focus fill is now 95% (was 80%).
- Fixed: link handle dots keep their size when zooming.
- Fixed: item border thickness.

## 1.0.0

First public preview on the Visual Studio Marketplace and Open VSX.

- Infinite canvas of movable, editable code papers (file nodes with snippets, folder nodes, targets).
- Syntax colors from your installed grammars and color theme, Git gutter, minimap.
- Shapes, notes, text and images for diagrams.
- Workspaces panel with Off / Manual / Take over modes.
- Snapshots to PNG, duplicate, copy & paste between workspaces, export / import as `.paperbundle`.
- Copy reference and an AI skill for agents that read and build workspaces.
