const fingerprintOptions = (fingerprint: string) => {
  return {
    headers: {
      'X-Fingerprint': fingerprint,
      'User-Agent': navigator.userAgent
    }
  }
}

export default fingerprintOptions
