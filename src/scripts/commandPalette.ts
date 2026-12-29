import { scrollToSection } from '../utils/scroll';
import { withViewTransition } from '../utils/viewTransition';
import { copyEncodedEmail, decodeEmail } from '../utils/clipboard';
import { isAnyOverlayOpen, lockPage, onBackdropClick, trapTabKey, unlockPage } from '../utils/overlay';
import { isPlaceholderUrl } from '../config/site';
import { activeDict } from '../i18n/current';

/**
 * Command palette (Ctrl+K / Cmd+K / '/'): go-to-section commands, language
 * toggle, mail and profile actions, and the keyboard-guide toggle. Commands
 * are rebuilt on every open so labels follow the active language.
 */
export function initCommandPalette(): void {
  const palette = document.getElementById('command-palette');
  const input = document.getElementById('command-palette-input') as HTMLInputElement | null;
  const list = document.getElementById('command-palette-list');
  const emptyState = document.getElementById('command-palette-empty');
  const statusEl = document.getElementById('command-palette-status');

  const encodedEmail = palette?.dataset.encodedEmail ?? '';
  const githubUrl = palette?.dataset.githubUrl ?? '';
  const linkedinUrl = palette?.dataset.linkedinUrl ?? '';
  const emailPendingFlag = palette?.dataset.emailPending === '1';

  interface Command {
    id: string;
    label: string;
    searchText: string;
    /** Keep the palette open briefly after running so the ✓/✗ status is visible. */
    feedback?: boolean;
    run: () => void | Promise<void>;
  }

  let commands: Command[] = [];
  let filtered: Command[] = [];
  let activeIndex = 0;
  let previousFocus: HTMLElement | null = null;
  let statusTimer: number | undefined;

  const isOpen = (): boolean => !!palette && !palette.classList.contains('hidden');

  function buildCommands(): Command[] {
    // Active-language dict, read fresh so rebuilt labels follow the current lang.
    const t = activeDict();
    if (!t) return [];
    const items: Command[] = [];

    // "Go to X" — one entry per section[id], labelled by its nav item so the
    // command names always match what the user sees in the navigation.
    document.querySelectorAll('section[id]').forEach((section) => {
      const id = section.id;
      const label = t.nav.items.find((item) => item.id === id)?.label ?? id;
      items.push({
        id: `goto-${id}`,
        label: `${t.palette.goToPrefix} ${label}`,
        searchText: `${t.palette.goToPrefix} ${label} ${id}`.toLowerCase(),
        run: () => scrollToSection(id),
      });
    });

    items.push({
      id: 'toggle-lang',
      label: t.palette.toggleLang,
      searchText: `${t.palette.toggleLang} language idioma es en`.toLowerCase(),
      run: () => document.getElementById('lang-switcher')?.click(),
    });

    // Email commands only exist when the address is real, never a placeholder.
    if (!emailPendingFlag) {
      items.push(
        {
          id: 'copy-email',
          label: t.palette.copyEmail,
          searchText: `${t.palette.copyEmail} email correo mail`.toLowerCase(),
          feedback: true,
          run: async () => {
            const ok = await copyEncodedEmail(encodedEmail);
            showStatus(ok ? '✓' : '✗');
          },
        },
        {
          id: 'write-email',
          label: t.palette.writeEmail,
          searchText: `${t.palette.writeEmail} email correo mail escribir`.toLowerCase(),
          run: () => {
            window.location.href = `mailto:${decodeEmail(encodedEmail)}`;
          },
        },
      );
    }

    // External links are only offered when the URL is real — never navigate a
    // visitor into a placeholder 404.
    if (!isPlaceholderUrl(githubUrl)) {
      items.push({
        id: 'open-github',
        label: t.palette.openGitHub,
        searchText: `${t.palette.openGitHub} github`.toLowerCase(),
        run: () => { window.open(githubUrl, '_blank', 'noopener'); },
      });
    }
    if (!isPlaceholderUrl(linkedinUrl)) {
      items.push({
        id: 'open-linkedin',
        label: t.palette.openLinkedIn,
        searchText: `${t.palette.openLinkedIn} linkedin`.toLowerCase(),
        run: () => { window.open(linkedinUrl, '_blank', 'noopener'); },
      });
    }

    // Controls guide only exists on keyboard-capable devices — offering the
    // command on a tablet would present a dead action.
    if (window.matchMedia('(pointer: fine) and (hover: hover)').matches) {
      items.push(
        {
          id: 'toggle-guide',
          label: t.palette.toggleGuide,
          searchText:
            `${t.palette.toggleGuide} keyboard teclado guide guia shortcuts atajos`.toLowerCase(),
          run: () => {
            window.dispatchEvent(new CustomEvent('portfolio:toggle-keyboard-guide'));
          },
        },
      );
    }

    return items;
  }

  function updateActiveDescendant(): void {
    const active = list?.children[activeIndex] as HTMLElement | undefined;
    if (input && active) {
      input.setAttribute('aria-activedescendant', active.id);
      active.scrollIntoView({ block: 'nearest' });
    } else {
      input?.removeAttribute('aria-activedescendant');
    }
  }

  function renderList(): void {
    if (!list) return;
    list.innerHTML = '';
    filtered.forEach((cmd, index) => {
      const li = document.createElement('li');
      li.id = `command-palette-option-${index}`;
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', index === activeIndex ? 'true' : 'false');
      li.className =
        'flex cursor-pointer items-center px-3 py-2 font-mono text-sm text-metal aria-selected:bg-cyan/15 aria-selected:text-cyan';
      li.textContent = cmd.label;
      li.addEventListener('click', () => runCommand(cmd));
      li.addEventListener('mouseenter', () => setActive(index));
      list.appendChild(li);
    });
    emptyState?.classList.toggle('hidden', filtered.length > 0);
    updateActiveDescendant();
  }

  /** Move the active option, wrapping at both ends. */
  function setActive(index: number): void {
    if (!list || filtered.length === 0) return;
    activeIndex = ((index % filtered.length) + filtered.length) % filtered.length;
    Array.from(list.children).forEach((el, i) => {
      el.setAttribute('aria-selected', i === activeIndex ? 'true' : 'false');
    });
    updateActiveDescendant();
  }

  function applyFilter(): void {
    const query = (input?.value ?? '').trim().toLowerCase();
    filtered = query ? commands.filter((c) => c.searchText.includes(query)) : commands;
    activeIndex = 0;
    renderList();
  }

  function showStatus(symbol: string): void {
    if (!statusEl) {
      closePalette();
      return;
    }
    statusEl.textContent = symbol;
    statusEl.classList.remove('hidden');
    window.clearTimeout(statusTimer);
    statusTimer = window.setTimeout(() => closePalette(), 600);
  }

  function runCommand(cmd: Command): void {
    if (cmd.feedback) {
      void cmd.run(); // shows ✓ status, then closes via showStatus's timer
    } else {
      closePalette();
      void cmd.run();
    }
  }

  function openPalette(): void {
    if (!palette || isOpen() || isAnyOverlayOpen('command-palette')) return;

    // Rebuild every time so labels follow the currently active language
    commands = buildCommands();
    filtered = commands;
    activeIndex = 0;
    if (input) input.value = '';
    statusEl?.classList.add('hidden');
    renderList();

    previousFocus = document.activeElement as HTMLElement | null;
    withViewTransition(() => {
      lockPage();
      palette.classList.remove('hidden');
      input?.focus();
    });
  }

  function closePalette(): void {
    if (!palette || !isOpen()) return;
    window.clearTimeout(statusTimer);
    const focusTarget = previousFocus;
    previousFocus = null;
    withViewTransition(() => {
      statusEl?.classList.add('hidden');
      palette.classList.add('hidden');
      unlockPage();
      focusTarget?.focus();
    });
  }

  if (palette) {
    // Backdrop click closes
    onBackdropClick(palette, closePalette);

    // Focus trap: the input is the only focusable element inside, so keep Tab there
    palette.addEventListener('keydown', (event) => trapTabKey(event, palette));
  }

  // List navigation + activation from the input
  input?.addEventListener('input', applyFilter);
  input?.addEventListener('keydown', (event) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setActive(activeIndex + 1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        setActive(activeIndex - 1);
        break;
      case 'Enter': {
        event.preventDefault();
        const cmd = filtered[activeIndex];
        if (cmd) runCommand(cmd);
        break;
      }
    }
  });

  // Nav trigger button
  document.getElementById('palette-trigger')?.addEventListener('click', () => {
    if (isOpen()) {
      closePalette();
    } else {
      openPalette();
    }
  });

  // Global shortcuts: Ctrl+K / Cmd+K toggles, '/' opens, Esc closes
  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      if (isAnyOverlayOpen('command-palette')) return;
      event.preventDefault();
      if (isOpen()) {
        closePalette();
      } else {
        openPalette();
      }
      return;
    }

    // Never steal keys from the project modal or lightbox
    if (isAnyOverlayOpen('command-palette')) return;

    if (isOpen()) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closePalette();
      }
      return;
    }

    // Plain '/' opens, unless the user is typing in a field
    if (event.key === '/') {
      const target = event.target as HTMLElement | null;
      const typing =
        !!target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);
      if (!typing) {
        event.preventDefault();
        openPalette();
      }
    }
  });
}
