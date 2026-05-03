import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const html = readFileSync("index.html", "utf8");

const style = html.match(/<style>([\s\S]*?)<\/style>/)?.[1]?.trim();
if (!style) {
  throw new Error("Unable to find inline stylesheet in index.html");
}

const bodyBeforeScript = html
  .match(/<body>([\s\S]*?)<script>/)?.[1]
  ?.replace(/^\s+|\s+$/g, "");

if (!bodyBeforeScript) {
  throw new Error("Unable to find body markup in index.html");
}

let jsx = bodyBeforeScript
  .replaceAll('src="assets/', 'src="/assets/')
  .replace(/\bclass=/g, "className=")
  .replace(/\bfor=/g, "htmlFor=")
  .replace(/\bstroke-width=/g, "strokeWidth=")
  .replace(/\bstroke-linecap=/g, "strokeLinecap=")
  .replace(/\bstroke-linejoin=/g, "strokeLinejoin=")
  .replace(/\bstroke-miterlimit=/g, "strokeMiterlimit=")
  .replace(/\bfill-rule=/g, "fillRule=")
  .replace(/\bclip-rule=/g, "clipRule=")
  .replace(/<br>/g, "<br />")
  .replace(/<img([^>]*?)>/g, "<img$1 />")
  .replace(/style="width:100%; margin-top:18px;"/g, 'style={{ width: "100%", marginTop: "18px" }}')
  .replace(/style="background:var\(--teal\);"/g, 'style={{ background: "var(--teal)" }}')
  .replace(/style="background:var\(--gold\);"/g, 'style={{ background: "var(--gold)" }}');

jsx = jsx
  .replace('className="hero-slide is-active"', 'className={`hero-slide ${currentSlide === 0 ? "is-active" : ""}`}')
  .replace('className="hero-slide"', 'className={`hero-slide ${currentSlide === 1 ? "is-active" : ""}`}')
  .replace('className="hero-slide"', 'className={`hero-slide ${currentSlide === 2 ? "is-active" : ""}`}')
  .replace(
    '<button className="carousel-dot is-active" type="button" data-carousel-dot="0" role="tab" aria-selected="true" aria-label="前台接待区"></button>',
    '<button className={`carousel-dot ${currentSlide === 0 ? "is-active" : ""}`} type="button" data-carousel-dot="0" role="tab" aria-selected={currentSlide === 0} aria-label="前台接待区" onClick={() => showSlide(0)}></button>',
  )
  .replace(
    '<button className="carousel-dot" type="button" data-carousel-dot="1" role="tab" aria-selected="false" aria-label="开放洗护区"></button>',
    '<button className={`carousel-dot ${currentSlide === 1 ? "is-active" : ""}`} type="button" data-carousel-dot="1" role="tab" aria-selected={currentSlide === 1} aria-label="开放洗护区" onClick={() => showSlide(1)}></button>',
  )
  .replace(
    '<button className="carousel-dot" type="button" data-carousel-dot="2" role="tab" aria-selected="false" aria-label="猫咪安静护理区"></button>',
    '<button className={`carousel-dot ${currentSlide === 2 ? "is-active" : ""}`} type="button" data-carousel-dot="2" role="tab" aria-selected={currentSlide === 2} aria-label="猫咪安静护理区" onClick={() => showSlide(2)}></button>',
  )
  .replace('data-carousel-prev aria-label="上一张店内环境图"', 'data-carousel-prev aria-label="上一张店内环境图" onClick={() => showSlide(currentSlide - 1)}')
  .replace('data-carousel-next aria-label="下一张店内环境图"', 'data-carousel-next aria-label="下一张店内环境图" onClick={() => showSlide(currentSlide + 1)}')
  .replace('<form className="booking" id="booking">', '<form className="booking" id="booking" onSubmit={handleSubmit}>')
  .replace('<p className="form-note" id="formNote" aria-live="polite"></p>', '<p className="form-note" id="formNote" aria-live="polite">{formNote}</p>');

const component = `"use client";

import { FormEvent, useEffect, useState } from "react";

const slideCount = 3;

export default function HomePageClient() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [formNote, setFormNote] = useState("");

  const showSlide = (index: number) => {
    setCurrentSlide((index + slideCount) % slideCount);
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentSlide((current) => (current + 1) % slideCount);
    }, 5200);

    return () => window.clearInterval(timer);
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = data.get("name") || "您好";
    const service = data.get("service");
    setFormNote(\`\${name}，已收到 \${service} 预约信息。门店会尽快与您确认具体时间。\`);
    form.reset();
  };

  return (
    <>
${jsx
  .split("\n")
  .map((line) => `      ${line}`)
  .join("\n")}
    </>
  );
}
`;

mkdirSync("src/app", { recursive: true });
mkdirSync("src/components", { recursive: true });
writeFileSync("src/app/globals.css", `${style}\n`, "utf8");
writeFileSync("src/components/HomePageClient.tsx", component, "utf8");
