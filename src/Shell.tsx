import { useEffect } from 'react';
import { MobileApp } from './mobile/MobileApp';
import { isNativeMobile } from './lib/nativeDesktop';
import { isAppleMobileDevice } from './lib/applePlatform';
import { Desktop } from './desktop/Desktop';
import { MiniChat } from './desktop/MiniChat';
import { WebDataWarning } from './components/WebDataWarning';
export function Shell() {
 useEffect(() => { document.title = 'ownGPT'; }, []);
 const params = new URLSearchParams(location.search);
 if (params.get('mini') === '1') return <MiniChat/>;
 const app = (isNativeMobile() || isAppleMobileDevice() || import.meta.env.MODE === 'mobile' || params.get('mobile') === '1') ? <MobileApp/> : <Desktop/>;
 return <>{app}<WebDataWarning/></>;
}
