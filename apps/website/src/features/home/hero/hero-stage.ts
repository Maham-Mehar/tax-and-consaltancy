/**
 * Hero composition, measured on the background render
 * (/images/accutax-hero-podium.png, 1672×941, glass podium scene). The image is drawn with
 * object-fit: cover at STAGE_FOCUS, and the WebGL coin uses the same cover fit,
 * so every fraction below is relative to the image.
 *   fx / fy: fraction of image width / height (0,0 = top-left)
 *   r:       coin radius as a fraction of image HEIGHT
 */
export const STAGE_SRC = "/images/accutax-hero-podium.png";
export const STAGE_W = 1672;
export const STAGE_H = 941;

/** object-position of the cover fit: keeps the podium and coin in frame on narrow screens */
export const STAGE_FOCUS = { x: 0.88, y: 0.5 } as const;

/** floats above the glass podium, inside two orbit rings */
export const COIN = { fx: 0.712, fy: 0.46, r: 0.14 } as const;
