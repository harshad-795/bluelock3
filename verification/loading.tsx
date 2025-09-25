export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] p-4">
      <h1 className="text-4xl font-bold text-primary mb-4">Loading Verification Dashboard...</h1>
      <p className="text-lg text-muted-foreground">Please wait while we fetch the data.</p>
    </div>
  )
}
