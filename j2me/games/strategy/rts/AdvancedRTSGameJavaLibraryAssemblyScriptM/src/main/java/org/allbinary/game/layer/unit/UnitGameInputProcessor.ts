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
// package org.allbinary.game.layer.unit
// import org.allbinary.game.input.GameInputProcessor

@global export class UnitGameInputProcessor extends GameInputProcessor {

    jclassName(): string {
        return "org.allbinary.game.layer.unit.UnitGameInputProcessor";
    }
    unitLayer: UnitLayer | null = null;

    jfields_UnitGameInputProcessor(): void {
    
    }
    

    jinit_UnitGameInputProcessor_1(unitLayer: UnitLayer | null): UnitGameInputProcessor {
        if (JThrowable.pending !== null) return this;
        super.jinit_GameInputProcessor_0();
        this.jfields_UnitGameInputProcessor();
        this.unitLayer = unitLayer;
        return this;
    }
}

