import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 18,
          background: "linear-gradient(135deg, #f59e0b, #ec4899, #7c3aed)",
          color: "white",
          fontSize: 30,
          fontWeight: 700,
        }}
      >
        KW
      </div>
    ),
    size,
  );
}
