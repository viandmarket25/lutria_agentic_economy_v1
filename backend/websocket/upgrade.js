export const upgrade = ( res, req, context ) => {
  function formatIP(rawIp) {
    if (rawIp === '0000:0000:0000:0000:0000:0000:0000:0001') {
      return '127.0.0.1';
    }
    if (rawIp.includes('::ffff:')) {
      return rawIp.replace('::ffff:', '');
    }
    return rawIp;
  }
  const rawIp = Buffer.from(res.getRemoteAddressAsText()).toString();
  const ipAddress = formatIP(rawIp);
  const userAgent = req.getHeader('user-agent');
  const origin = req.getHeader('origin');
  const referer = req.getHeader('referer');
  const acceptLanguage = req.getHeader('accept-language');
  res.upgrade(
    { 
      ipAddress, 
      userAgent,
      origin,
      referer,
      acceptLanguage,
      connectionTime: Date.now() 
    },
    req.getHeader('sec-websocket-key'),
    req.getHeader('sec-websocket-protocol'),
    req.getHeader('sec-websocket-extensions'),
    context
  );
};
