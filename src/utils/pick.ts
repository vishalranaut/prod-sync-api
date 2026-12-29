/** @format */

/**
 * Create an object composed of the picked object properties
 * @param {Object} object
 * @param {string[]} keys
 * @returns {Object}
 */
const pick = (object: any, keys: string[]): any => {
  return Object.fromEntries(
    keys
      .filter((key) => object != null && Object.prototype.hasOwnProperty.call(object, key))
      .map((key) => [key, object[key]])
  );
};

export default pick;
