// Every job photo on the site goes through here.
// Arsalan's own job photos (verified against his Thumbtack "From the pro" uploads).
//
// SELF_HOSTED = false -> images load from Thumbtack's CDN (old behaviour).
// SELF_HOSTED = true  -> images load from /public/gallery/<id>.jpg on ic4u.us.
// To switch: run `bash scripts/fetch-gallery.sh` from the repo root on a Mac
// with internet, commit public/gallery/, then set SELF_HOSTED = true.
export const SELF_HOSTED = false;

export const GALLERY_IDS = ['498519005501972486','445544493443211267','445544493703798793','445544493434814467','445544493704896520','445544493474521098','445544493467918341','445544493846822921','445544493833330689','445544493696835594','431319592553463810'];

const TT = 'https://production-next-images-cdn.thumbtack.com/i/';

// For <img src> and CSS backgrounds.
export const photo = id => SELF_HOSTED ? `/gallery/${id}.jpg` : `${TT}${id}/width/640.jpeg`;
// For Open Graph / schema, which need an absolute URL.
export const photoAbs = id => SELF_HOSTED ? `https://ic4u.us/gallery/${id}.jpg` : `${TT}${id}/desktop/standard/fullscreen`;
