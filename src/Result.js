import React from "react";

function Result({secretNum , term}){
    let result;

        if(term){
            if(term >secretNum){
                result ='higher';
            }else if(term <secretNum){
                result = 'lower';
            }else if(term == secretNum){
                result ='you have gussed correct';
            }else{
                result = 'enter the valid input';
            }
        }
    return <h3>The Guess is : {result}</h3>
}

export default Result;