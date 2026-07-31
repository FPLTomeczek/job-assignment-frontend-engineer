import { format, parseISO } from "date-fns";

interface ArticleDateProps {
  value: string;
}

export default function ArticleDate({ value }: ArticleDateProps) {
  return (
    <time className="date" dateTime={value}>
      {format(parseISO(value), "MMMM do")}
    </time>
  );
}
