/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2026 AllBinary 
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
// package org.allbinary.util

@global export class ABCharacter extends JObject {

    jclassName(): string {
        return "org.allbinary.util.ABCharacter";
    }

    jinit_ABCharacter_0(): ABCharacter {
        super.jinit_JObject_0();
        return this;
    }
    

    static toString1(ch: u16): string | null {
        if (JThrowable.pending !== null) return null;
        return JCharacter.toString1(ch);
    }
}

