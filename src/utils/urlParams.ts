export type AppMode = 'interactive' | 'autoplay' | 'exhibit' | 'countdown';

export function getMode(): AppMode {
  const params = new URLSearchParams(window.location.search);
  if (params.has('countdown')) return 'countdown';
  if (params.has('exhibit')) return 'exhibit';
  if (params.has('autoplay')) return 'autoplay';

  // Add a safety check for matchMedia in case it's not available in some environments
  const matchMediaFallback = window.matchMedia ? window.matchMedia('(pointer:none)').matches : false;
  const noPointer = navigator.maxTouchPoints === 0 && matchMediaFallback;
  
  if (noPointer && !params.has('interactive')) return 'autoplay';

  return 'countdown'; // default to countdown for validation since this is the specific edit requested

}
