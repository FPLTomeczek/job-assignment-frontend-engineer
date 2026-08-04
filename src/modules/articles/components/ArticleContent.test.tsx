import { render, screen } from "@testing-library/react";

import ArticleContent from "./ArticleContent";

describe("ArticleContent", () => {
  function paragraphs() {
    return Array.from(document.querySelectorAll("p")).map(element => element.textContent);
  }

  it("splits a body into one paragraph per blank line", () => {
    render(<ArticleContent body={"First paragraph.\n\nSecond paragraph."} />);

    expect(paragraphs()).toEqual(["First paragraph.", "Second paragraph."]);
  });

  it("treats a blank line as blank even when it carries spaces or tabs", () => {
    render(<ArticleContent body={"First.\n   \nSecond.\n\t\nThird."} />);

    expect(paragraphs()).toHaveLength(3);
  });

  it("drops the empty pieces that leading, trailing and repeated blank lines produce", () => {
    render(<ArticleContent body={"\n\nOnly one.\n\n\n\n"} />);

    expect(paragraphs()).toEqual(["Only one."]);
  });

  it("keeps a single-line body as one paragraph", () => {
    render(<ArticleContent body="No blank lines here." />);

    expect(paragraphs()).toEqual(["No blank lines here."]);
  });

  it("renders markdown as literal text, which is a documented decision", () => {
    render(<ArticleContent body="See [the orders](https://example.test) and *emphasis*." />);

    expect(screen.getByText("See [the orders](https://example.test) and *emphasis*.")).toBeInTheDocument();
    expect(document.querySelector("a")).toBeNull();
  });
});
