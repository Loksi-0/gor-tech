const ERROR_CODES = {
  REQUEST: {
    TIMEOUT: {
      code: 'REQUEST_TIMEOUT',
      status: 408
    },
    TOO_MANY_REQUESTS: {
      code: 'REQUEST_TOO_MANY_REQUESTS',
      status: 429
    },
    BAD_REQUEST: {
      code: 'REQUEST_BAD_REQUEST',
      status: 400
    }
  },
  SESSION: {
    EXPIRED: {
      code: 'SESSION_EXPIRED',
      status: 401
    }
  },
  ACCESS: {
    USER_DENIED: {
      code: 'ACCESS_USER_DENIED',
      status: 403
    },
    ADMIN_ONLY: {
      code: 'ACCESS_ADMIN_ONLY',
      status: 403
    }
  },
  AUTH: {
    CODE_INVALID: {
      code: 'AUTH_CODE_INVALID',
      status: 400
    },
    ALREADY_EXISTS: {
      code: 'AUTH_ALREADY_EXISTS',
      status: 409
    },
    WRONG_PASSWORD: {
      code: 'AUTH_WRONG_PASSWORD',
      status: 400
    }
  },
  USER: {
    NOT_FOUND: {
      code: 'USER_NOT_FOUND',
      status: 404
    },
    MANAGER_NOT_FOUND: {
      code: 'USER_MANAGER_NOT_FOUND',
      status: 404
    }
  },
  CATEGORY: {
    NOT_FOUND: {
      code: 'CATEGORY_NOT_FOUND',
      status: 404
    },
    ALREADY_EXISTS: {
      code: 'CATEGORY_ALREADY_EXISTS',
      status: 409
    }
  },
  PRODUCT: {
    NOT_FOUND: {
      code: 'PRODUCT_NOT_FOUND',
      status: 404
    },
    UNAVAILABLE: {
      code: 'PRODUCT_UNAVAILABLE',
      status: 409
    },
    ALREADY_EXISTS: {
      code: 'PRODUCT_ALREADY_EXISTS',
      status: 409
    }
  },
  TARIFF: {
    NOT_FOUND: {
      code: 'TARIFF_NOT_FOUND',
      status: 404
    }
  },
  TESTIMONIAL: {
    NOT_FOUND: {
      code: 'TESTIMONIAL_NOT_FOUND',
      status: 404
    }
  },
  ORDER: {
    NOT_FOUND: {
      code: 'ORDER_NOT_FOUND',
      status: 404
    },
    WRONG_STATUS_SEQUENCE: {
      code: 'ORDER_WRONG_STATUS_SEQUENCE',
      status: 409
    },
    STATUS_FORBIDDEN: {
      code: 'ORDER_STATUS_FORBIDDEN',
      status: 403
    },
    UNSUPPORTED_AREA: {
      code: 'ORDER_UNSUPPORTED_AREA',
      status: 404
    },
    TARIFF_NOT_FOUND: {
      code: 'ORDER_TARIFF_NOT_FOUND',
      status: 404
    },
    RETURNING_PRODUCT_DOES_NOT_EXIST: {
      code: 'ORDER_RETURNING_PRODUCT_DOES_NOT_EXIST',
      status: 409
    },
    CREATE_INTERNAL_ERROR: {
      code: 'ORDER_CREATE_INTERNAL_ERROR',
      status: 500
    },
    CANCEL_INTERNAL_ERROR: {
      code: 'ORDER_CANCEL_INTERNAL_ERROR',
      status: 500
    },
    FINISH_INTERNAL_ERROR: {
      code: 'ORDER_FINISH_INTERNAL_ERROR',
      status: 500
    },
    INTERNAL_ERROR: {
      code: 'ORDER_INTERNAL_ERROR',
      status: 500
    }
  },
  CALL: {
    NOT_FOUND: {
      code: 'CALL_NOT_FOUND',
      status: 404
    }
  },
  CMS: {
    DOCUMENT_NOT_FOUND: {
      code: 'CMS_DOCUMENT_NOT_FOUND',
      status: 404
    },
    CONTENT_NOT_FOUND: {
      code: 'CMS_CONTENT_NOT_FOUND',
      status: 404
    },
    WRONG_TYPE: {
      code: 'CMS_WRONG_TYPE',
      status: 400
    }
  },
  SERVER: {
    INTERNAL_ERROR: {
      code: 'SERVER_INTERNAL_ERROR',
      status: 500
    }
  }
} as const

export type ErrorCode = {
  [K in keyof typeof ERROR_CODES]: (typeof ERROR_CODES)[K][keyof (typeof ERROR_CODES)[K]]
}[keyof typeof ERROR_CODES]['code']

export default ERROR_CODES
