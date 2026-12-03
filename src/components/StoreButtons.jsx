import { FaGooglePlay, FaApple } from "react-icons/fa";
import { applyStoreAttribution, trackStoreClick } from "../measurement/index.js";
import { STORES } from "../measurement/constants.js";

/**
 * @param {{
 *   playStore: string,
 *   appStore: string,
 *   size?: 'default' | 'large',
 *   product?: string,
 *   page?: string,
 * }} props - When `product` and `page` are set, clicks send GA4 `store_click` events.
 */
const StoreButtons = ({ playStore, appStore, size = "default", product, page }) => {
  const isLarge = size === "large";
  const trackingEnabled = Boolean(product && page);

  const handlePlayClick = (event) => {
    applyStoreAttribution(event.currentTarget, STORES.GOOGLE_PLAY);
    if (trackingEnabled) {
      trackStoreClick({ store: STORES.GOOGLE_PLAY, product, page });
    }
  };

  const handleAppStoreClick = (event) => {
    applyStoreAttribution(event.currentTarget, STORES.APP_STORE);
    if (trackingEnabled) {
      trackStoreClick({ store: STORES.APP_STORE, product, page });
    }
  };

  return (
    <div className={`flex flex-wrap gap-3 ${isLarge ? "gap-4" : ""}`}>
      <a
        href={playStore}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handlePlayClick}
        className={`inline-flex items-center gap-2.5 bg-black text-white rounded-xl font-medium transition-all duration-300 hover:bg-gray-900 hover:scale-[1.02] active:scale-[0.98] ${
          isLarge ? "px-6 py-3.5 text-base" : "px-4 py-2.5 text-sm"
        }`}
      >
        <FaGooglePlay className={isLarge ? "text-xl" : "text-lg"} />
        <span>
          <span className="block text-[10px] uppercase tracking-wide opacity-70 leading-none">
            Get it on
          </span>
          <span className="block font-semibold leading-tight">Google Play</span>
        </span>
      </a>
      <a
        href={appStore}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleAppStoreClick}
        className={`inline-flex items-center gap-2.5 bg-blue-600 text-white rounded-xl font-medium transition-all duration-300 hover:bg-blue-500 hover:scale-[1.02] active:scale-[0.98] ${
          isLarge ? "px-6 py-3.5 text-base" : "px-4 py-2.5 text-sm"
        }`}
      >
        <FaApple className={isLarge ? "text-xl" : "text-lg"} />
        <span>
          <span className="block text-[10px] uppercase tracking-wide opacity-70 leading-none">
            Download on the
          </span>
          <span className="block font-semibold leading-tight">App Store</span>
        </span>
      </a>
    </div>
  );
};

export default StoreButtons;
