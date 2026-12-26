// Additional site limits. The CMP and Google's own checks still apply.
export function consentForAds(bot, tc) {
  if (bot?.hasResponse !== true || bot.consent?.method !== 'explicit' || bot.consent.marketing !== true)
    return false;
  if (tc?.cmpStatus !== 'loaded' || !['tcloaded', 'useractioncomplete'].includes(tc.eventStatus)) return false;
  // A missing signal is not a regional exemption. Outside TCF require
  // explicit opt-in plus matching region flags from the configured CMP.
  const regions = bot.regulations;
  if (tc.gdprApplies === false) return regions?.gdprApplies === false &&
    regions.ccpaApplies === false && regions.lgpdApplies === false;
  if (tc.gdprApplies !== true || typeof tc.tcString !== 'string' || !tc.tcString.trim() ||
      tc.vendor?.consents?.[755] !== true || regions?.gdprApplies === false) return false;
  // Only non-personalized ads. Respect publisher restrictions and Google's
  // flexible basis for purposes 2, 7, 9 and 10. Purpose 1 always needs consent.
  return [1, 2, 7, 9, 10].every(id => {
    const restriction = tc.publisher?.restrictions?.[id]?.[755];
    if (restriction !== undefined && restriction !== 1 && restriction !== 2) return false;
    if (restriction !== 2 && tc.purpose?.consents?.[id] === true) return true;
    return id !== 1 && restriction !== 1 && tc.vendor?.legitimateInterests?.[755] === true
      && tc.purpose?.legitimateInterests?.[id] === true;
  });
}
