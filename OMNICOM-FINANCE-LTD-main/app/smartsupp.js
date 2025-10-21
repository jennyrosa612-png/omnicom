'use client';

export default function SmartSuppScript() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `
          var _smartsupp = _smartsupp || {};
          _smartsupp.key =  'f2975ac3f9120bd4ab2ac3f4e36d55ccdf37561b';
          _smartsupp.offsetY = 80;
          _smartsupp.privacyNoticeEnabled = true; 
          _smartsupp.ratingEnabled = true;
_smartsupp.privacyNoticeUrl = "https://www.coinspectrum.net"; 
_smartsupp.privacyNoticeCheckRequired = true;
_smartsupp.backgroundColor = 'transparent';
          window.smartsupp||(function(d) {
            var s,c,o=smartsupp=function(){ o._.push(arguments)};o._=[];
            s=d.getElementsByTagName('script')[0];c=d.createElement('script');
            c.type='text/javascript';c.charset='utf-8';c.async=true;
            c.src='https://www.smartsuppchat.com/loader.js?';s.parentNode.insertBefore(c,s);
          })(document);
          
          smartsupp('chat:widget', {
            buttonStyle: 'background: none; border: none; width: 60px; height: 60px;',
          });
        `,
      }}
    />
  );
}
