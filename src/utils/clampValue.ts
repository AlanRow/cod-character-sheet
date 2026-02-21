type ClampOptions = { min?: number; max?: number }

export function clampValue(n: number, options: ClampOptions) {
  let result = n

  if ('min' in options && options.min !== undefined) {
    result = Math.max(result, options.min)
  }

  if ('max' in options && options.max !== undefined) {
    result = Math.min(result, options.max)
  }

  return result
}
