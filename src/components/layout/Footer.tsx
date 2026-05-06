export function Footer() {
  return (
    <footer className="border-t border-edge bg-void">
      <div className="mx-auto flex max-w-content flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-mist sm:flex-row sm:px-12">
        <p>
          Built by{" "}
          <a
            href="https://twitter.com/Ayomide_Lawal"
            className="text-ghost underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ayo
          </a>
          . Not affiliated with Bungie.
        </p>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/Ayomide-Lawal/ShadeForge"
            target="_blank"
            rel="noopener noreferrer"
            className="text-mist transition-colors duration-fast hover:text-ghost focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge"
          >
            GitHub
          </a>
          <a
            href="https://twitter.com/Ayomide_Lawal"
            target="_blank"
            rel="noopener noreferrer"
            className="text-mist transition-colors duration-fast hover:text-ghost focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forge"
          >
            Twitter
          </a>
        </div>
      </div>
    </footer>
  );
}
