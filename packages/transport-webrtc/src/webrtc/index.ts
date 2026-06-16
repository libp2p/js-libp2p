import * as webrtc from '@webrtc-node/webrtc'

// @webrtc-node/webrtc implements data channels only, so its types lack the
// media parts of the DOM types
export const RTCPeerConnection = webrtc.RTCPeerConnection as unknown as typeof globalThis.RTCPeerConnection
export const RTCSessionDescription = webrtc.RTCSessionDescription as unknown as typeof globalThis.RTCSessionDescription
export const RTCIceCandidate = webrtc.RTCIceCandidate as unknown as typeof globalThis.RTCIceCandidate
