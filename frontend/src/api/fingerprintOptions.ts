const fingerprintOptions = (fingerprint: string) => {
  return {
    headers: {
      'X-Fingerprint': fingerprint
    }
  }
}

export default fingerprintOptions
