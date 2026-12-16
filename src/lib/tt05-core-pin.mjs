export const tt05CoreCommit='0a9b5ec5e495a1da5f8539da6e59ff9823c359be';
export const tt05CoreAsset=`generated/tt05-core-${tt05CoreCommit.slice(0,12)}.mjs`;

export const coreAssetUrl=base=>base.replace(/\/$/,'')+'/'+tt05CoreAsset;
export const loadPinnedCore=()=>import(/* @vite-ignore */ coreAssetUrl(import.meta.env.BASE_URL));
