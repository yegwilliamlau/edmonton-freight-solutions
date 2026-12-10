/* =====================================================================
   EFS CHINA FREIGHT PRICES — THE ONLY PLACE TO UPDATE PRICES AND THE DATE
   ---------------------------------------------------------------------
   Every price and "Rates effective until …" / "plus GST" label on the
   website is filled in from this file by script.js (data-price="…").

   Monthly update: change the values below, save, commit. Nothing else.
   Steps: /workspace/efs/seo-aeo-audit/PRICE-UPDATE.md

   The /services/china-freight/ pricing section is approved to publish
   (William, Dec 4, 2026). C$450/CBM includes customs brokerage,
   import duty, and one week of Edmonton storage. GST is charged on
   top of both the freight rate and optional wooden crating (plus GST).
   Local delivery, storage after the first week, optional wooden crating,
   and optional freight insurance (losses only, not damage) are extra.
   ===================================================================== */
window.EFS_PRICES = {
  chinaFreightPerCbm: "C$450",        // consolidated sea freight, China -> EFS Edmonton warehouse
  woodenCratingPerCbm: "C$80",        // optional wooden crating
  plusGst: "plus GST",                // GST is charged on top of both rates
  ratesEffectiveUntil: "December 31, 2026"
};
