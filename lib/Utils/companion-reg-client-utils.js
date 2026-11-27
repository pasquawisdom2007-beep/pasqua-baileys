export const CompanionWebClientType = {
    UNKNOWN: 0,
    CHROME: 1,
    EDGE: 2,
    FIREFOX: 3,
    IE: 4,
    OPERA: 5,
    SAFARI: 6,
    ELECTRON: 7,
    UWP: 8,
    OTHER_WEB_CLIENT: 9
};
const BROWSER_TO_COMPANION_WEB_CLIENT = {
    Chrome: CompanionWebClientType.CHROME,
    Edge: CompanionWebClientType.EDGE,
    Firefox: CompanionWebClientType.FIREFOX,
    IE: CompanionWebClientType.IE,
    Opera: CompanionWebClientType.OPERA,
    Safari: CompanionWebClientType.SAFARI
};
const DEFAULT_PAIRING_CODE_BROWSER_PLATFORM = { id: '1', displayName: 'Chrome' };
const PAIRING_CODE_BROWSER_PLATFORM = {
    Chrome: DEFAULT_PAIRING_CODE_BROWSER_PLATFORM,
    Firefox: { id: '2', displayName: 'Firefox' },
    IE: { id: '3', displayName: 'IE' },
    Opera: { id: '4', displayName: 'Opera' },
    Safari: { id: '5', displayName: 'Safari' },
    Edge: { id: '6', displayName: 'Edge' }
};
const PAIRING_CODE_OS_DISPLAY = new Set(['Mac OS', 'Windows', 'Ubuntu']);
export const getCompanionWebClientType = ([os, browserName]) => {
    if (browserName === 'Desktop') {
        return os === 'Windows' ? CompanionWebClientType.UWP : CompanionWebClientType.ELECTRON;
    }
    return BROWSER_TO_COMPANION_WEB_CLIENT[browserName] || CompanionWebClientType.OTHER_WEB_CLIENT;
};
export const getCompanionPlatformId = (browser) => {
    return getCompanionWebClientType(browser).toString();
};
/**
 * WhatsApp validates the companion-hello display more strictly than the
 * normal registration payload. Keep custom browser tuples usable for login,
 * but send only canonical browser/OS values for phone pairing.
 */
export const getPairingCodePlatform = ([os, browserName]) => {
    const browser = PAIRING_CODE_BROWSER_PLATFORM[browserName] || DEFAULT_PAIRING_CODE_BROWSER_PLATFORM;
    const osDisplay = PAIRING_CODE_OS_DISPLAY.has(os) ? os : 'Mac OS';
    return {
        id: browser.id,
        display: `${browser.displayName} (${osDisplay})`
    };
};
export const buildPairingQRData = (ref, noiseKeyB64, identityKeyB64, advB64, browser) => {
    return [ref, noiseKeyB64, identityKeyB64, advB64, getCompanionPlatformId(browser)].join(',');
};
