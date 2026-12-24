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
// package org.allbinary.animation

@global export class ShapeType extends JObject {

    jclassName(): string {
        return "org.allbinary.animation.ShapeType";
    }
    name: string | null = null;

    jfields_ShapeType(): void {
    
    }
    

    jinit_ShapeType_1(name: string | null): ShapeType {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_ShapeType();
        this.name = name;
        return this;
    }
    

    getName(): string | null {
        return this.name;
    }
}

