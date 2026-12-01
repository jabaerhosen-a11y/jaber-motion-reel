import { describe, expect, it } from "vitest";
import { playbackSource, selectShowreel } from "@/lib/video-media";

describe("Portfolio playback", () => {
  it("uses Cinematic 4K Edit for the showreel instead of the previous selection", () => {
    const previous = { title: "Gym Film", video_url: "previous" };
    const gig = { title: "Cinematic 4K Edit", video_url: "gig" };
    expect(selectShowreel([previous, gig], "previous")).toBe(gig);
  });
  it("resolves the gig video to a playable media file rather than a nested Drive player", () => {
    const source = playbackSource("https://drive.google.com/file/d/12JQ0Tm8HUyIkWqRicARHvbObJySDhOis/preview");
    expect(source).toContain("cinematic-4k-edit.mp4");
    expect(source).not.toContain("drive.google.com");
  });
  it("provides direct playback for all 16 stored portfolio video copies", () => {
    const copies = import.meta.glob("../assets/video-*.mp4.asset.json", { eager: true });
    const ids = Object.keys(copies).map((path) => path.replace("../assets/video-", "").replace(".mp4.asset.json", ""));
    ids.push("12JQ0Tm8HUyIkWqRicARHvbObJySDhOis");
    expect(ids).toHaveLength(16);
    for (const id of ids) {
      expect(playbackSource(`https://drive.google.com/file/d/${id}/preview`)).not.toContain("drive.google.com");
    }
  });
  it("resolves Talking head Reels to its published video file", () => {
    expect(playbackSource("https://drive.google.com/file/d/1tFoBjQzaXw7a9fioICONd_hmR5ZoFTeo/preview")).toContain("video-1tFoBjQzaXw7a9fioICONd_hmR5ZoFTeo.mp4");
  });
  it("plays both videos from the new reels folder without a nested Drive player", () => {
    expect(playbackSource("https://drive.google.com/file/d/11JHoHPGdpFgwJG_Lz6LVmMH5jMCHR8aS/preview")).toContain("mustard-oil-reel.mp4");
    expect(playbackSource("https://drive.google.com/file/d/1f5cgIglcRp3QWoHxPTSfTbtt0-_rZnom/preview")).toContain("lung-cancer-reel.mp4");
  });
});