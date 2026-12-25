export class NotSubscribedError extends Error {
  static name = 'NotSubscribedError'

  constructor (message = 'Not subscribed to topic') {
    super(message)
    this.name = 'NotSubscribedError'
  }
}

export class AlreadySubscribedError extends Error {
  static name = 'AlreadySubscribedError'

  constructor (message = 'Already subscribed to topic') {
    super(message)
    this.name = 'AlreadySubscribedError'
  }
}

export class InvalidFrameError extends Error {
  static name = 'InvalidFrameError'

  constructor (message = 'Invalid frame') {
    super(message)
    this.name = 'InvalidFrameError'
  }
}

export class ProtocolViolationError extends Error {
  static name = 'ProtocolViolationError'

  constructor (message = 'Protocol violation') {
    super(message)
    this.name = 'ProtocolViolationError'
  }
}

export class InvalidTopicError extends Error {
  static name = 'InvalidTopicError'

  constructor (message = 'Invalid topic') {
    super(message)
    this.name = 'InvalidTopicError'
  }
}

export class NotStartedError extends Error {
  static name = 'NotStartedError'

  constructor (message = 'The service is not started') {
    super(message)
    this.name = 'NotStartedError'
  }
}

export class InvalidObjectIdError extends Error {
  static name = 'InvalidObjectIdError'

  constructor (message = 'Invalid object id') {
    super(message)
    this.name = 'InvalidObjectIdError'
  }
}
