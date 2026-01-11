
// Returns true if the argument is a non-null, non-Array plain 'ol object.
export function isPlainObject(obj) {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    !Array.isArray(obj) &&
    Object.prototype.toString.call(obj) === '[object Object]'
  );
}

// For syntactic parity is isPlainObject
export const isArray = Array.isArray;

// Return a "bound method", given an object and the name of an instance method.
export const boundMethod = (obj, methodName) => obj[methodName].bind(obj);

/**
 * Get an object's type in a consistent way (dcrosby42 Jan'26: Copied from Reef's utilities.js file)
 * @param  {*}      obj The object
 * @return {String}     The type
 */
export function getType(obj) {
  return Object.prototype.toString.call(obj).slice(8, -1).toLowerCase();
}
