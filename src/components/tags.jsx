import React from "react";



export function Tag(props) {
    const { children, className = "" } = props;

    return ( 
        <span className={className}>
            {children} 
        </span>
    );
}
