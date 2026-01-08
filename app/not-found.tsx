export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <h2 className="text-2xl font-bold mb-4">Not Found</h2>
      <p className="mb-4">Could not find requested resource</p>
      <a href="/" className="bg-black text-white px-6 py-3 rounded-lg">
        Return Home
      </a>
    </div>
  )
}



