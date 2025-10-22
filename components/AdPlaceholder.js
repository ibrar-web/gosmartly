/**
 * AdPlaceholder Component
 * 
 * This component serves as a placeholder for ad networks.
 * 
 * TODO: Add AdSense integration
 * - Get AdSense account ID from environment variables
 * - Add Google AdSense script to _document.js
 * - Replace this component with actual AdSense ads
 * 
 * TODO: Add Adsterra integration
 * - Get Adsterra publisher ID from environment variables
 * - Add Adsterra script
 * - Configure ad placements
 * 
 * Usage:
 * <AdPlaceholder type="banner" />
 * <AdPlaceholder type="sidebar" />
 */

export default function AdPlaceholder({ type = 'banner', className = '' }) {
  return (
    <div
      className={`bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center ${className}`}
      style={{ minHeight: type === 'banner' ? '100px' : '300px' }}
    >
      <p className="text-gray-500 text-sm font-medium">
        {type === 'banner' ? 'Ad Banner Placeholder' : 'Ad Sidebar Placeholder'}
      </p>
      <p className="text-gray-400 text-xs mt-2">
        {type === 'banner'
          ? 'AdSense or Adsterra banner ad will appear here'
          : 'AdSense or Adsterra sidebar ad will appear here'}
      </p>

      {/* 
        ADSENSE INTEGRATION EXAMPLE:
        
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-xxxxxxxxxxxxxxxx"
          crossOrigin="anonymous"></script>
        <ins className="adsbygoogle"
          style={{ display: 'block' }}
          data-ad-client="ca-pub-xxxxxxxxxxxxxxxx"
          data-ad-slot="xxxxxxxxxx"
          data-ad-format="auto"
          data-full-width-responsive="true"></ins>
        <script>
          (adsbygoogle = window.adsbygoogle || []).push({});
        </script>
      */}

      {/* 
        ADSTERRA INTEGRATION EXAMPLE:
        
        <script type="text/javascript">
          atOptions = {
            'key' : 'YOUR_ADSTERRA_KEY',
            'format': 'iframe',
            'height': 250,
            'width': 300,
            'params': {}
          };
          document.write('<scr' + 'ipt type="text/javascript" src="//YOUR_ADSTERRA_DOMAIN/YOUR_PLACEMENT_ID/invoke.js"><\/scr' + 'ipt>');
        </script>
      */}
    </div>
  );
}

