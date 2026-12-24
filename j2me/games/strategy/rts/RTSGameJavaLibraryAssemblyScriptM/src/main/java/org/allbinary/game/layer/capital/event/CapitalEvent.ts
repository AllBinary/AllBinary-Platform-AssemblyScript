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
 */
// Generated Code Do Not Modify
// package org.allbinary.game.layer.capital.event
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.util.event.AllBinaryEventObject

@global export class CapitalEvent extends AllBinaryEventObject {

    jclassName(): string {
        return "org.allbinary.game.layer.capital.event.CapitalEvent";
    }
    value: i32 = 0;

    jfields_CapitalEvent(): void {
    this.value = 0;
    }
    

    jinit_CapitalEvent_1(anyType: Object | null): CapitalEvent {
        if (JThrowable.pending !== null) return this;
        super.jinit_AllBinaryEventObject_1(anyType);
        this.jfields_CapitalEvent();
        return this;
    }
    

    toString(): string | null {
        if (JThrowable.pending !== null) return null;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
        stringBuffer!.append("CapitalEvent: Value: \n"); if (JThrowable.pending !== null) return null;
        stringBuffer!.appendint(this.getValue()); if (JThrowable.pending !== null) return null;
        return JObject.jtoString(stringBuffer);
    }
    

    getValue(): i32 {
        return this.value;
    }
    

    setValue(value: i32): void {
        if (JThrowable.pending !== null) return;
        this.value = value;
    }
}

