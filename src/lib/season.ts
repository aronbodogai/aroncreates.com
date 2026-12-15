/**
 * December logo. Pages are prerendered, so they ship both variants and the
 * inline script in BaseHead.astro picks one from the visitor's clock.
 */
const LOGO = '/favicon.svg';
export const CHRISTMAS_LOGO = '/favicon-christmas.svg';

/** The December version of an image, if it has one. Only the site logo does. */
export const christmasVariant = (src?: string | null) =>
	src === LOGO ? CHRISTMAS_LOGO : undefined;
