import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "LoopC Business Strategies";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), "public/brand/loopc-logo-dark-bg.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "linear-gradient(135deg, #080D18 0%, #101827 60%, #0B2A5C 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} alt="" width={330} height={100} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.08, maxWidth: 980 }}>
            We build software around your business.
          </div>
          <div style={{ fontSize: 28, lineHeight: 1.4, maxWidth: 900, opacity: 0.9, marginTop: 24 }}>
            Mobile apps. Websites. Web applications. Dashboards. Custom software.
          </div>
        </div>
        <div style={{ fontSize: 22, opacity: 0.8 }}>LoopC Business Strategies · OMR, Chennai</div>
      </div>
    ),
    { ...size },
  );
}
