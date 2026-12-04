/* =====================================================================
   EFS CHINA FREIGHT PRICES — THE ONLY PLACE TO UPDATE PRICES AND THE DATE
   ---------------------------------------------------------------------
   Every price and "Rates effective until …" label on the website is
   filled in from this file by script.js (elements with data-price="…").

   Monthly update: change the values below, save, commit. Nothing else.
   Steps: /workspace/efs/seo-aeo-audit/PRICE-UPDATE.md

   The /china-freight/ pricing section is approved to publish
   (William, Dec 4, 2026). C$450/CBM includes customs brokerage,
   import duty and GST, and one week of Edmonton storage.
   Local delivery, storage after the first week, optional wooden crating,
   and optional freight insurance (losses only, not damage) are extra.
   ===================================================================== */
window.EFS_PRICES = {
  chinaFreightPerCbm: "C$450",        // consolidated sea freight, China -> EFS Edmonton warehouse
  woodenCratingPerCbm: "C$80",        // optional wooden crating
  ratesEffectiveUntil: "December 31, 2026"
};
