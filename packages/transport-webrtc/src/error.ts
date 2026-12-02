export class WebRTCTransportError extends Error {
  constructor (msg: string) {
    super(`WebRTC transport error: ${msg}`)
    this.name = 'WebRTCTransportError'
  }
}

export class SDPHandshakeFailedError extends WebRTCTransportError {
  constructor (message = 'SDP handshake failed') {
    super(message)
    this.name = 'SDPHandshakeFailedError'
  }
}

export class InvalidFingerprintError extends WebRTCTransportError {
  constructor (fingerprint: string, source: string) {
    super(`Invalid fingerprint "${fingerprint}" within ${source}`)
    this.name = 'WebRTC/InvalidFingerprintError'
  }
}

export class UnimplementedError extends WebRTCTransportError {
  constructor (methodName: string) {
    super(`A method (${methodName}) was called though it has been intentionally left unimplemented.`)
    this.name = 'WebRTC/UnimplementedError'
  }
}

export class UnsupportedHashAlgorithmError extends WebRTCTransportError {
  constructor (algo: number) {
    super(`unsupported hash algorithm code: ${algo} please see the codes at https://github.com/multiformats/multicodec/blob/master/table.csv `)
    this.name = 'WebRTC/UnsupportedHashAlgorithmError'
  }
}
