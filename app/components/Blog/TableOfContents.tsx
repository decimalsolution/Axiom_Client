"use client";
import React, { useEffect, useState } from "react";

interface TocItem {
  id: string;
  text: string;
  level: number;
}

interface TableOfContentsProps {
  contentHtml: string;
}

const TableOfContents = ({ contentHtml }: TableOfContentsProps) => {
  const [toc, setToc] = useState<TocItem[]>([]);

  useEffect(() => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(contentHtml, "text/html");
    const headings = doc.querySelectorAll("h2, h3");

    const tocData: TocItem[] = Array.from(headings).map((el) => {
      const id = el.id || el.textContent?.toLowerCase().replace(/\s+/g, "-") || "";
      el.id = id; // set ID if not present
      return {
        id,
        text: el.textContent || "",
        level: parseInt(el.tagName[1]),
      };
    });

    setToc(tocData);
  }, [contentHtml]);

  return (
    <div className="sticky top-28 p-4 rounded-xl border bg-white shadow-md">
      <h4 className="font-bold mb-3 text-gray-800">Table of Contents</h4>
      <ul className="space-y-2 text-sm text-gray-600">
        {toc.map((item) => (
          <li key={item.id} className={`ml-${(item.level - 2) * 4}`}>
            <a href={`#${item.id}`} className="hover:text-[var(--Blue-Color)]">
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TableOfContents;
