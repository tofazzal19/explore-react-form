import React, { useState } from 'react';

const ControlledField = () => {
    // console.log(Formdata.get('name'))

    const [name, setName] = useState();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleEmailChange = e => {
        setEmail(e.target.value)
    }
      const handleNameChange = e => {
        setName(e.target.value)
    }

    
    const handleSubmit =(e) =>{
         e.preventDefault();
        console.log(name, email, password);
        // not working without handlpasswordOnchange.
          if(password.length < 6){
            setError('Passowrd must be 6 character or longer.');
        }
        else{
            setError('');
        }

    }

    const handlePasswordOnchange = e =>{
        console.log(e.target.value);
        setPassword(e.target.value);

        if(password.length < 6){
            setError('Passowrd must be 6 character or longer.')
        }
        else{
            setError('');
        }
     }   
    return (
        <div>
            <form onSubmit={handleSubmit}>
               
                <input type="name" name="name"  onChange={handleNameChange} placeholder='Name' required />
                <br />
                <input type="email" name="email" onChange={handleEmailChange} placeholder='email' defaultValue={email} required />
                <br />
                <input type="password" name="password" onChange={handlePasswordOnchange} placeholder='password' defaultValue={password} id="" required />
                <br />
                <input type="submit" value="Submit" />
            </form>
            <p style={{color:'red'}}>
                <small>{error}</small>
            </p>
        </div>
    );
};

export default ControlledField;