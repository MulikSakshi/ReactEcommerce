const cartInitialState = {
    cartProducts:[],
    totalAmount:0,
    DeliveryCharges:100,
    cartLength:0
}

export const cartReducer = (state,action)=>{
    switch(action.type){
        case 'ADD_TO_BAG':
            return{state}
        case 'EMPTY_BAG':
            return{
                cartProducts:[],
                totalAmount:0,
                DeliveryCharges:100,
                cartLength:0
            }

    }
}