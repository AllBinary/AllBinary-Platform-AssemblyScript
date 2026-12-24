/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2003 AllBinary 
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
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD

@global export class PlayerOwnedRTSLayers extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.PlayerOwnedRTSLayers";
    }
    rtsLayerList: BasicArrayList | null = null;

    jfields_PlayerOwnedRTSLayers(): void {
    this.rtsLayerList = new BasicArrayListD().jinit_BasicArrayListD_0();
    }

    jinit_PlayerOwnedRTSLayers_0(): PlayerOwnedRTSLayers {
        super.jinit_JObject_0();
        this.jfields_PlayerOwnedRTSLayers();
        return this;
    }
    

    toString(): string | null {
        if (JThrowable.pending !== null) return null;
        let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
        stringBuffer!.append("All: "); if (JThrowable.pending !== null) return null;
        stringBuffer!.appendint(this.rtsLayerList!.size()); if (JThrowable.pending !== null) return null;
        return JObject.jtoString(stringBuffer);
    }
}

