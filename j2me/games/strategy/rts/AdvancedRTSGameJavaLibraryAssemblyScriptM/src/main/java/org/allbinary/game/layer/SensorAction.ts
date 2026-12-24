/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2006 AllBinary 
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
// package org.allbinary.game.layer

@global export class SensorAction extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.SensorAction";
    }
    name: string | null = null;

    jfields_SensorAction(): void {
    
    }
    

    jinit_SensorAction_1(name: string | null): SensorAction {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_SensorAction();
        this.name = name;
        return this;
    }
}

