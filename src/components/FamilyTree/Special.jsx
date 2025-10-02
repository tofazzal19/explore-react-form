import React, { useContext } from 'react';
import { AssetContext } from './FamilyTree';

const Special = ({name, asset, trades}) => {

    const newAsset = useContext(AssetContext);
    console.log('new asset', newAsset, trades);
    return (
        <div>
            <h3>Special: {name}</h3> 
            <p>Asset: {asset}</p>
            <p>New Asset: {newAsset}</p>
            <p>Trades: {trades}</p>
        </div>
    );
};

export default Special;