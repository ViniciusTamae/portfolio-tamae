import portraitUrl from "../../assets/portrait.webp";

export { portraitUrl };

/** Cópia já decodificada da foto: a abertura lê as cores dela para montar o retrato em pontos. */
export const portraitImage = new Image();
portraitImage.src = portraitUrl;

export const portraitReady = portraitImage.decode().catch(() => {});
