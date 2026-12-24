import BackgroundField from './BackgroundField.jsx'

/**
 * The backdrop for the whole site: one fixed layer behind every route, mounted
 * once in main.jsx. Because it never unmounts, the light and the slow motion
 * carry on across navigation instead of restarting on each page.
 */
export default function SiteBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <BackgroundField variant="site" />
    </div>
  )
}
