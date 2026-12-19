import { imageKitTransform } from "@/lib/blog/text";
import { slugify } from "@/lib/blog/text";

export default function ArticleBody({ blocks = [] }) {
  return (
    <div className="blog-prose">
      {blocks.map((block, index) => {
        if (block.type === "h2") {
          return (
            <h2 key={index} id={slugify(block.text)}>
              {block.text}
            </h2>
          );
        }
        if (block.type === "h3") {
          return (
            <h3 key={index} id={slugify(block.text)}>
              {block.text}
            </h3>
          );
        }
        if (block.type === "ul") {
          return (
            <ul key={index}>
              {(block.items || []).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }
        if (block.type === "ol") {
          return (
            <ol key={index}>
              {(block.items || []).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          );
        }
        if (block.type === "quote") {
          return <blockquote key={index}>{block.text}</blockquote>;
        }
        if (block.type === "table") {
          return (
            <div key={index} className="blog-table-wrap">
              <table>
                <thead>
                  <tr>
                    {(block.headers || []).map((header) => (
                      <th key={header}>{header}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {(block.rows || []).map((row, rowIndex) => (
                    <tr key={rowIndex}>
                      {row.map((cell, cellIndex) => (
                        <td key={cellIndex}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        if (block.type === "image") {
          return (
            <figure key={index}>
              <img src={imageKitTransform(block.url, 1200)} alt={block.alt || ""} loading="lazy" width={1200} height={675} />
              {(block.caption || block.attribution) && (
                <figcaption>
                  {block.caption}
                  {block.attribution ? ` · ${block.attribution}` : ""}
                </figcaption>
              )}
            </figure>
          );
        }
        if (block.type === "faq") {
          return (
            <section key={index} className="blog-faq">
              <h2>Frequently asked questions</h2>
              {(block.faqs || []).map((faq) => (
                <details key={faq.q}>
                  <summary>{faq.q}</summary>
                  <p>{faq.a}</p>
                </details>
              ))}
            </section>
          );
        }
        return <p key={index}>{block.text}</p>;
      })}
    </div>
  );
}
