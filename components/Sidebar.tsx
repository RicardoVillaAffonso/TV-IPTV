
export default function Sidebar() {
  return (
    <aside className="w-60 bg-zinc-900 h-screen p-4">
      <h2 className="font-bold text-xl mb-4">StreamApp</h2>
      <nav className="space-y-2 text-gray-300">
        <div>Dashboard</div>
        <div>Playlists</div>
        <div>Favoritos</div>
      </nav>
    </aside>
  )
}
