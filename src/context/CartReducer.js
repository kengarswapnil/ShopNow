export const intialState = {
  cart: [],
  discount: 5,
  platformFee: 100,
  deliveryCharge: 50,
  totalAmount: 0,
  len: 0,
};

function CalculateTotalValue(uCart, dis, platfee, delcharage) {
  const tAmount = uCart.reduce((tamt, p) => {
    return tamt + p.productPrice  * p.productQuantity;
  }, 0);
  let disAmt = tAmount - tAmount * (dis / 100);
  let tAmt = disAmt + platfee + delcharage;
  return {
    cart: uCart,
    discount: dis,
    platformFee: platfee,
    deliveryCharge: delcharage,
    totalAmount: tAmt,
    len: uCart.length,
  };
}

export function CartReducer(state, action){
  switch(action.type){
    case "ADD_TO_CART": {
      const index = state.cart.findIndex(
        (e) => e.productId == action.payload.id,
      );
      let updatedCart;
      if (index !== -1) {
        updatedCart = state.cart.map((e, i) => {
          if (e.productId === action.payload.id) {
            return { ...e, productQuantity: e.productQuantity + 1 };
          }
          return e;
        });
      } else {
        const updatedProd = {
          id: Date.now(),
          productId: action.payload.id,
          productName: action.payload.title,
          productPrice: action.payload.price,
          thumbnail: action.payload.thumbnail,
          productQuantity: 1,
        };
        updatedCart = [...state.cart, updatedProd];
      }
      return CalculateTotalValue(
        updatedCart,
        state.discount,
        state.platformFee,
        state.deliveryCharge,
      );
    }
    case "REMOVE_TO_CART":{
      const filterdCart = state.cart.filter((prd,i)=> prd.id !== action.payload)
      return {...state.cart,cart:filterdCart}
    }

    default:
      return state;
  }
}
