const controlBase =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-colors outline-none disabled:cursor-not-allowed disabled:opacity-50"

const focusRing =
  "focus-visible:border-neutral-400 focus-visible:ring-3 focus-visible:ring-neutral-950/10 dark:focus-visible:border-neutral-500 dark:focus-visible:ring-neutral-50/14"

const fieldFocus =
  "focus-visible:border-neutral-400 focus-visible:ring-0 focus-visible:outline-none dark:focus-visible:border-neutral-600"

const fieldControl =
  "w-full rounded-lg border border-neutral-300 bg-white text-sm text-neutral-950 shadow-xs transition-colors placeholder:text-neutral-500 hover:border-neutral-400 disabled:cursor-not-allowed disabled:bg-neutral-100 disabled:text-neutral-500 disabled:opacity-70 disabled:hover:border-neutral-300 aria-invalid:border-red-500 aria-invalid:ring-0 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-50 dark:placeholder:text-neutral-500 dark:hover:border-neutral-600 dark:disabled:bg-neutral-900 dark:disabled:hover:border-neutral-700"

const panel =
  "rounded-lg border border-neutral-200 bg-white text-neutral-950 shadow-sm dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-50"

const overlay =
  "fixed inset-0 z-50 bg-neutral-950/35 backdrop-blur-[2px] data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0"

const menuContent =
  "z-50 min-w-40 overflow-hidden rounded-lg border border-neutral-200 bg-white p-1 text-sm text-neutral-950 shadow-lg shadow-neutral-950/8 outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-50 dark:shadow-black/30"

const menuItem =
  "relative flex cursor-default select-none items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none transition-colors focus:bg-neutral-100 focus:text-neutral-950 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 dark:focus:bg-neutral-800 dark:focus:text-neutral-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0"

const iconButton = "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0"

export {
  controlBase,
  fieldControl,
  fieldFocus,
  focusRing,
  iconButton,
  menuContent,
  menuItem,
  overlay,
  panel,
}
