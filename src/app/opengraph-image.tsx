import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name}, ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadPhoto() {
  "use cache";
  return readFile(join(process.cwd(), "public", "profile.jpg"), "base64");
}

export default async function OpenGraphImage() {
  const photo = await loadPhoto();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: 80,
          background: "linear-gradient(135deg, #07070c 55%, #2e1065)",
          color: "white",
        }}
      >
        <div
          style={{
            display: "flex",
            padding: 10,
            borderRadius: 999,
            background: "linear-gradient(135deg, #f59e0b, #ec4899, #8b5cf6)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain img */}
          <img src={`data:image/jpeg;base64,${photo}`} width={300} height={300} alt="" style={{ borderRadius: 999 }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 68, fontWeight: 700 }}>{profile.name}</div>
          <div style={{ fontSize: 30, color: "#a78bfa" }}>{`@${profile.username}`}</div>
          <div style={{ marginTop: 28, fontSize: 32 }}>{profile.headline}</div>
          <div style={{ marginTop: 14, fontSize: 26, color: "#a1a1b3" }}>{profile.location}</div>
        </div>
      </div>
    ),
    size,
  );
}
