const Tag = ({ children }: { children: string }) => {
  return (
    <div className="inline-block min-w-12 rounded-3xl border border-white px-4 py-2 text-center">
      {children}
    </div>
  )
}

export default Tag
