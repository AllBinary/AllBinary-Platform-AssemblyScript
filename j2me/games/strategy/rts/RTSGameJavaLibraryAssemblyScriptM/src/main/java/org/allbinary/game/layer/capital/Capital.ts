/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2002 AllBinary 
 *  
 * By agreeing to this license you and any business entity you represent are 
 * legally bound to the AllBinary Open License Version 1 legal agreement. 
 *  
 * You may obtain the AllBinary Open License Version 1 legal agreement from 
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository. 
 *  
 * Created By: Travis Berthelot 
 *   
 */
// Generated Code Do Not Modify
// package org.allbinary.game.layer.capital

@global export class Capital extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.capital.Capital";
    }
    value: i32 = 0;

    jfields_Capital(): void {
    this.value = 0;
    }
    

    jinit_Capital_0(): Capital {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_Capital();
        return this;
    }
    

    getTotalMoney(): i32 {
        return this.value;
    }
    

    removeMoney(points: i32): void {
        if (JThrowable.pending !== null) return;
        this.value -= points;
    }
    

    addMoney(points: i32): void {
        if (JThrowable.pending !== null) return;
        this.value += points;
    }
}

