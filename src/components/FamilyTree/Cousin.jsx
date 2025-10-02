import React from 'react';
import Special from './Special';
import Friend from './Friend';

const Cousin = ({name, asset}) => {
    return (
        <div>
            <h3>{name}</h3>
            {
                name=== 'Rom Tom' && <Special asset={asset}></Special>

            }
            {
                name=== 'Rim Rom' && <Friend></Friend>
            }
        </div>
    );
};

export default Cousin;