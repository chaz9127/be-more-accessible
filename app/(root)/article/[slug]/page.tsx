const Article = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params
  return <h1>Article - {slug}</h1>
}

export default Article
