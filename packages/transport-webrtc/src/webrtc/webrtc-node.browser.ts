class WebRTCNodeUnavailableError extends Error {
  constructor () {
    super('@webrtc-node/webrtc is not available in browsers')
  }
}

export const RTCPeerConnection = globalThis.RTCPeerConnection
export const RTCSessionDescription = globalThis.RTCSessionDescription
export const RTCIceCandidate = globalThis.RTCIceCandidate

export const nonstandard = {
  IceUdpMuxListener: class {
    constructor () {
      throw new WebRTCNodeUnavailableError()
    }
  }
}
