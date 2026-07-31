interface ArticleContentProps {
  body: string;
}

export default function ArticleContent({ body }: ArticleContentProps) {
  const paragraphs = body.split(/\n\s*\n/).filter(paragraph => paragraph.trim() !== "");

  return (
    <>
      {paragraphs.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </>
  );
}
