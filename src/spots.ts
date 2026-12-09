import type { Spot } from "./types.ts";

/** Page order. The first Spot with data also supplies the shared tides and daylight. */
export const spots: Spot[] = [
  {
    id: "muizenberg",
    name: "Muizenberg",
    slug: "Muizenberg",
    // Both channel URLs follow the stream when it restarts with a new video ID
    webcam: {
      page: "https://www.youtube.com/channel/UCef_Yfk6baScsTCcDxzXE5Q/live",
      embed:
        "https://www.youtube.com/embed/live_stream?channel=UCef_Yfk6baScsTCcDxzXE5Q&autoplay=1&mute=1&playsinline=1",
    },
  },
  {
    id: "bigbay",
    name: "Big Bay",
    slug: "Big-Bay",
    // The ipcamlive player that bigbaylifesaving.co.za embeds
    webcam: {
      page: "https://bigbaylifesaving.co.za/",
      embed: "https://g0.ipcamlive.com/player/player.php?alias=bigbaybigboy&skin=white&autoplay=1",
    },
  },
  // "Long-Beach" is in Massachusetts and "Llandudno" is in Wales
  { id: "longbeach", name: "Long Beach", slug: "Long-Beach_2", webcam: null },
  { id: "llandudno", name: "Llandudno", slug: "Llandudno_1", webcam: null },
];

export const forecastUrl = (spot: Spot) => `https://www.surf-forecast.com/breaks/${spot.slug}/forecasts/latest`;
