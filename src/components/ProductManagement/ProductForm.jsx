import React, { useState } from 'react';

const ProductForm = ({handleAddProduct}) => {


   const [error, setError] = useState('');
   const handleProductSubmit = e => {
     e.preventDefault();


   const name = e.target.name.value;
   const price = e.target.price.value;
   const quantity = e.target.quantity.value;
   const color = e.target.color.value;
   const action = e.target.action.value;




   const newPeoduct = {
      name,
      price,
      quantity,
      color,
      action
   };

    //  console.log(newPeoduct);
    // Validation

     if(name.length === 0){
      setError('Please provide a product name')
      return;
    }
    else if(price.length === 0){
      setError('Please provide price')
      return;
    }
    else if(price < 0){
      setError('price can not be negative');
      return;
    }
    else{
      setError('');
    

    }

    
      handleAddProduct(newPeoduct);
  
   }





    return (
        <div>
            <h3>Add A Product</h3>
            <form  onSubmit={handleProductSubmit}>
                <input type="text" name='name' placeholder='Product Name' />
                <br />
                <input type="text" name='price' placeholder='Product Price' />
                <br />
                <input type="text" name='quantity' placeholder='Product Quantity' />
                <br />
                <input type="text" name='color' placeholder='Product Color' />
                <br />
                <input type="text" name='action' placeholder='Product Action' />
                <br />

                <input type="submit" value="Submit" />
                
             
            </form>
            <p style={{color: 'red'}}><small>{error}</small></p>
        </div>
    );
};

export default ProductForm;