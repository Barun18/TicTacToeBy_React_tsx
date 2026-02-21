import React from "react";


interface PropsItem{
    value:string;
    onClick?: () => void;

}

const Block:React.FC<PropsItem>=(props)=>{
return (
    <div onClick={props.onClick} className="block" >
        {props.value}
    </div>
)
}
export default Block;