
export const addtocart = (product) => {
  return {
    type: 'ADD_TO_CART',
    payload: product
  };
};

export const setproduct = (product) => {
  return {
    type: 'SET_PRODUCT',
    payload: product
  };
};
