import React from 'react';
// import useInputField from '../../hooks/UseInputField';

const HookForm = () => {

    const [name, nameOnchange] =useInputField('');
    const [email, emailOnChange] =useInputField('');
    const [password, passwordOnChange] =useInputField('')

      
    const handleSubmit =e =>{
         e.preventDefault();
         console.log('submit', name, email, password);

    }
    
   



    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text"  defaultValue={name} onChange={nameOnchange } />
                <br />
                <input type="email"  onChange={emailOnChange} name="" id="" />
                <br />
                <input type="password"  onChange={passwordOnChange} name="" id="" />
                <br />

                <input type="submit" value="Submit" />

            </form>
        </div>
    );
};

export default HookForm;