import type { MessageKey } from "../i18n";

export const WHATS_NEW_CARD_LIFETIME_MS = 7 * 24 * 60 * 60 * 1000;

export interface WhatsNewDemo {
  section: "new" | "improvement";
  title: MessageKey;
  description: MessageKey;
  asset: string;
  alt: MessageKey;
}

export interface WhatsNewRelease {
  version: string;
  headline: MessageKey;
  summary: MessageKey;
  demos: readonly WhatsNewDemo[];
  improvements: readonly MessageKey[];
  fixed: readonly MessageKey[];
}

export interface WhatsNewState {
  whatsNewInitialized: boolean;
  whatsNewAutoOpen: boolean;
  whatsNewReleaseVersion: string;
  whatsNewFirstSeenAt: number;
  whatsNewDismissedVersion: string;
  whatsNewAutoOpenedVersion: string;
}

export const WHATS_NEW_RELEASES: readonly WhatsNewRelease[] = [
  {
    version: "0.14.2",
    headline: "New notes, footnotes and tables",
    summary: "Butter Editor 0.14.2 fixes missed keystrokes when you name a note and press Enter to start writing.",
    demos: [],
    improvements: [
      "Click a footnote to edit its text. Press Enter to save or Escape to cancel.",
    ],
    fixed: [
      "Undo works after saving edits to a paragraph with a block ID.",
      "Links to headings jump to the right section. Switching notes no longer carries over the scroll position.",
      "New tables start in the first cell. The status bar no longer covers the cursor as you move between cells.",
    ],
  },
  {
    version: "0.14.1",
    headline: "Typing, drag and speed fixes",
    summary: "Butter Editor 0.14.1 lets you choose what Enter does, makes Tab type a tab, and fixes dragging, heading folds, and speed in long notes.",
    demos: [],
    improvements: [
      "Choose whether Enter starts a new paragraph or a new line, under Formatting in Editor settings.",
    ],
    fixed: [
      "Tab types a tab in a paragraph instead of moving focus out of the note. Shift+Tab removes it.",
      "Typing and moving the cursor are faster in long notes.",
      "Dragging a block to the top or bottom edge scrolls notes that contain Mermaid, Dataview, Tasks, or chart blocks.",
      "Heading fold arrows can be clicked on desktop again, and image resize corners are no longer clipped.",
      "The first block keeps its spacing after you drag a block to or from the top of a note.",
      "Obsidian's word count stays correct after you view or close a note in Butter.",
      "The table picker stays under the toolbar when opened from a toolbar menu.",
      "Butter menus no longer cover Obsidian tooltips.",
      "A line that holds only spaces or a tab stays visible.",
    ],
  },
  {
    version: "0.14.0",
    headline: "Works with more of your plugins",
    summary: "Butter Editor 0.14.0 lets plugins that insert text or show suggestions work inside Butter, and keeps text you didn't edit exactly as written.",
    demos: [],
    improvements: [
      "Accept autocomplete suggestions from other plugins, such as dates and word completion, with Enter or a click.",
      "Insert templates, dates, and other plugin text at the cursor, even on a new empty line, and undo each insertion in one step.",
      "Checking a task box applies the Tasks plugin's done date and next recurrence when Tasks is installed.",
      "Text you didn't edit now stays exactly as written for everyone. You can change this under Source preservation in Advanced settings.",
    ],
    fixed: [
      "Saving no longer adds backslashes to lines you didn't edit.",
      "Unsupported inline HTML, such as custom tags, no longer locks the whole note; only its block stays as written.",
      "Other plugins' suggestions open only as you type, including after you switch a note from Live Preview to Butter.",
      "The drag handle stays aligned on a new empty line.",
      "Notes changed by another plugin update without replaying the opening animation.",
    ],
  },
  {
    version: "0.13.1",
    headline: "Highlight and alignment fixes",
    summary: "Butter Editor 0.13.1 makes highlight choices and alignment controls follow your formatting preferences.",
    demos: [],
    improvements: [],
    fixed: [
      "Choose Obsidian highlight colors from the toolbar when Rich formatting is off, or HTML highlights when it is on.",
      "Choose left alignment to remove paragraph alignment HTML and restore the default.",
      "Alignment controls and commands now require Rich formatting; existing aligned content remains editable and preserved.",
    ],
  },
  {
    version: "0.13.0",
    headline: "Alignment and Obsidian highlight colors",
    summary: "Butter Editor 0.13.0 adds paragraph alignment and supports Obsidian's six highlight colors, with reliable context-menu submenus.",
    demos: [],
    improvements: [
      "Align paragraphs left, center, right, or justified from the toolbar or command palette.",
      "Edit supported alignment HTML while keeping surrounding Markdown and links intact.",
      "Use Obsidian's six highlight colors and color commands in Butter Editor.",
      "Follow Obsidian's preferred text size and render math with its current engine.",
    ],
    fixed: [
      "Move between context-menu submenus repeatedly without reopening the menu.",
      "Keep aligned task checkboxes on the first line as text wraps.",
    ],
  },
  {
    "version": "0.12.2",
    "headline": "More reliable saves and optional underline",
    "summary": "Butter Editor 0.12.2 fixes more everyday saving issues, adds recovery copies and native HTML previews, and offers optional underline controls.",
    "demos": [],
    "improvements": [
      "Open supported recovery snapshots as separate notes, or copy their text or exact JSON.",
      "Preview supported standalone HTML blocks with Obsidian's native rendering.",
      "Enable Rich formatting to use Underline in your toolbar, context menu, or command palette.",
      "Optionally include recent save failure details in feedback, with a preview and no note content or file paths."
    ],
    "fixed": [
      "Fixed editing cases involving literal text, code, tags, and formatting that could interrupt saving.",
      "Fixed editing around embeds in quotes and callouts that could prevent a note from saving."
    ]
  },
  {
    version: "0.12.1",
    headline: "List editing and link fixes",
    summary:
      "Butter Editor 0.12.1 fixes link suggestions, list editing, and restored mobile toolbars.",
    demos: [],
    improvements: [
      "Replace selected text with Enter while keeping the surrounding list structure intact.",
      "Indent or outdent selected list items together with Tab or Shift+Tab.",
    ],
    fixed: [
      "Link suggestions no longer appear twice and close when you press Escape, click outside, or leave the editor.",
      "Convert selected lines into a list without losing text, including lines separated by soft breaks.",
      "Backspace and Delete preserve continuation paragraphs, list nesting, and Undo after saving.",
      "Toolbar buttons become available again when you resume editing a restored note on mobile.",
    ],
  },
  {
    version: "0.12.0",
    headline: "A more fluid Butter Editor",
    summary:
      "Butter Editor 0.12 makes everyday editing faster and more dependable. The new context menu includes spellcheck, headings and callouts fold naturally, images are easier to place, and settings are simpler to navigate.",
    demos: [
      {
        section: "new",
        title: "A context menu shaped around the way you work",
        description:
          "Right-click to reach the actions you use most. Format text, insert content, run Obsidian or plugin commands, and arrange the menu to fit your workflow.",
        asset: "butter-enhanced-context-menu.gif",
        alt: "Butter Editor's enhanced right-click menu opening over selected text and applying formatting from an organized submenu.",
      },
      {
        section: "new",
        title: "Spellcheck inside Butter's context menu",
        description:
          "Spelling suggestions now appear directly in Butter's context menu. Fix a word or add it to your dictionary without stepping out of the editor.",
        asset: "butter-spellcheck-context-menu.gif",
        alt: "A misspelled word being right-clicked in Butter Editor, corrected with an integrated spelling suggestion, and updated in place.",
      },
      {
        section: "new",
        title: "Fold entire heading sections",
        description:
          "Fold a heading to tuck away everything in its section. Expand it when you need the details again. The Markdown underneath stays unchanged.",
        asset: "butter-heading-folding.gif",
        alt: "A Butter Editor heading section collapsing and expanding in place.",
      },
      {
        section: "new",
        title: "Collapse native callouts",
        description:
          "Collapse a detailed callout to its title, then open it again when you need the full note. Its Markdown source stays intact.",
        asset: "butter-callout-folding.gif",
        alt: "A native Obsidian callout collapsing to its title and expanding again in Butter Editor.",
      },
      {
        section: "new",
        title: "Image resizing and placement",
        description:
          "Resize standalone images in place, or move a smaller image into a sentence. Clear placement feedback shows exactly where it will land.",
        asset: "butter-image-handling.gif",
        alt: "An inline image being resized and dragged onto its own block in Butter Editor.",
      },
      {
        section: "improvement",
        title: "Reorganized settings",
        description:
          "Find editor, drag and drop, toolbar, context menu, advanced, license, and support controls in focused sections.",
        asset: "butter-settings-overhaul.gif",
        alt: "Butter Editor's redesigned settings switching between focused Editor, Toolbar, and Context menu sections.",
      },
    ],
    improvements: [
      "Send bug reports and feature requests from Help & feedback in settings.",
      "Find and replace text safely, including regular expressions, without leaving your note.",
      "Keep your place when switching between Butter, Source, Live Preview, and Reading.",
      "Edit note links and web links through polished desktop popovers and mobile drawers.",
      "Tailor desktop and mobile toolbars with presets, submenus, and command palette actions.",
      "Write faster with smarter slash commands, list indentation, Properties suggestions, footnotes, and inline Markdown shortcuts.",
      "Move blocks with clearer reflow, better nesting intent, compact previews, and steadier drop placement.",
      "Under the hood, rendering is more efficient, saves are more reliable, and long editing sessions stay steadier.",
    ],
    fixed: [
      "Convert selected text to a bullet list without losing its content or selection.",
      "Use <br> tags for explicit line breaks in your notes.",
      "More stable list markers, task checkboxes, block selection, and nested drag geometry.",
      "More predictable keyboard dismissal, disclosure controls, and link editing on iOS.",
      "Safer date-only values in datetime Properties and broader Markdown source-preservation coverage.",
      "Cleaner spacing, icons, presets, responsive layouts, and settings discoverability.",
    ],
  },
];

export const LATEST_WHATS_NEW_RELEASE = WHATS_NEW_RELEASES[0];

export function whatsNewRelease(version: string): WhatsNewRelease | null {
  return WHATS_NEW_RELEASES.find((release) => release.version === version) ?? null;
}

export function stableWhatsNewRelease(runtimeVersion: string): WhatsNewRelease | null {
  if (!/^\d+\.\d+\.\d+$/.test(runtimeVersion)) return null;
  return whatsNewRelease(runtimeVersion);
}

export function whatsNewAssetUrl(release: WhatsNewRelease, asset: string): string {
  return `https://raw.githubusercontent.com/spreadwell/butter-editor/${release.version}/assets/whats-new/${release.version}/${asset}`;
}

export function initializeWhatsNewState(
  current: WhatsNewState,
  raw: Record<string, unknown>,
  runtimeVersion: string,
  now: number,
): { state: WhatsNewState; changed: boolean } {
  const stableRelease = stableWhatsNewRelease(runtimeVersion);
  const previewRelease = stableRelease ?? LATEST_WHATS_NEW_RELEASE;
  const hadExistingInstall = Object.keys(raw).length > 0 && raw.hasCompletedOnboarding === true;
  const state: WhatsNewState = {
    whatsNewInitialized: current.whatsNewInitialized === true,
    whatsNewAutoOpen: typeof current.whatsNewAutoOpen === "boolean"
      ? current.whatsNewAutoOpen
      : true,
    whatsNewReleaseVersion: typeof current.whatsNewReleaseVersion === "string"
      ? current.whatsNewReleaseVersion
      : "",
    whatsNewFirstSeenAt: Number.isFinite(current.whatsNewFirstSeenAt)
      ? Math.max(0, current.whatsNewFirstSeenAt)
      : 0,
    whatsNewDismissedVersion: typeof current.whatsNewDismissedVersion === "string"
      ? current.whatsNewDismissedVersion
      : "",
    whatsNewAutoOpenedVersion: typeof current.whatsNewAutoOpenedVersion === "string"
      ? current.whatsNewAutoOpenedVersion
      : "",
  };
  let changed =
    current.whatsNewInitialized !== state.whatsNewInitialized ||
    current.whatsNewAutoOpen !== state.whatsNewAutoOpen ||
    current.whatsNewReleaseVersion !== state.whatsNewReleaseVersion ||
    current.whatsNewFirstSeenAt !== state.whatsNewFirstSeenAt ||
    current.whatsNewDismissedVersion !== state.whatsNewDismissedVersion ||
    current.whatsNewAutoOpenedVersion !== state.whatsNewAutoOpenedVersion;

  if (raw.whatsNewInitialized !== true) {
    state.whatsNewInitialized = true;
    state.whatsNewReleaseVersion = previewRelease.version;
    if (hadExistingInstall) {
      state.whatsNewFirstSeenAt = now;
      state.whatsNewDismissedVersion = "";
      state.whatsNewAutoOpenedVersion = "";
    } else {
      // Onboarding already introduces the product on a fresh install.
      state.whatsNewFirstSeenAt = 0;
      state.whatsNewDismissedVersion = previewRelease.version;
      state.whatsNewAutoOpenedVersion = previewRelease.version;
    }
    changed = true;
  } else if (
    stableRelease &&
    state.whatsNewReleaseVersion !== stableRelease.version
  ) {
    state.whatsNewReleaseVersion = stableRelease.version;
    state.whatsNewFirstSeenAt = now;
    state.whatsNewDismissedVersion = "";
    state.whatsNewAutoOpenedVersion = "";
    changed = true;
  }

  return { state, changed };
}

export function shouldShowWhatsNewCard(
  state: WhatsNewState,
  now: number,
): boolean {
  const release = whatsNewRelease(state.whatsNewReleaseVersion);
  if (!release || state.whatsNewFirstSeenAt <= 0) return false;
  if (state.whatsNewDismissedVersion === release.version) return false;
  const age = now - state.whatsNewFirstSeenAt;
  return age >= 0 && age < WHATS_NEW_CARD_LIFETIME_MS;
}

export function shouldAutoOpenWhatsNew(
  state: WhatsNewState,
  runtimeVersion: string,
): boolean {
  const release = stableWhatsNewRelease(runtimeVersion);
  return Boolean(
    release &&
    // Patch notes remain available without interrupting the editor on startup.
    /^\d+\.\d+\.0$/.test(release.version) &&
    state.whatsNewAutoOpen &&
    state.whatsNewReleaseVersion === release.version &&
    state.whatsNewAutoOpenedVersion !== release.version,
  );
}
