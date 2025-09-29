
const initialstate = {
    cart: [],
    Selectedproduct: null
}

export default function reducer(state = initialstate, action) {
    switch (action.type) {
        case 'ADD_TO_CART':
            return { ...state, cart: [...state.cart, action.payload] };
        case 'SET_PRODUCT':
            return { ...state, Selectedproduct: action.payload };
        default:
            return state;
    }
}