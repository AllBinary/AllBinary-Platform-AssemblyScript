/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2022 AllBinary 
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
// package org.allbinary.media.graphics.geography.map.racetrack
// import org.allbinary.logic.NullUtil

@global export class CustomMapGeneratorBase extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.racetrack.CustomMapGeneratorBase";
    }

    jinit_CustomMapGeneratorBase_0(): CustomMapGeneratorBase {
        super.jinit_JObject_0();
        return this;
    }
    

    copyMapIntoCustomMap(): void {
    }
    

    getCustomMapArray(): StaticArray<StaticArray<i32> | null> | null {
        if (JThrowable.pending !== null) return null;
        return jnp<NullUtil | null>(NullUtil.getInstance()).NULL_INT_ARRAY_ARRAY;
    }
    

    getCustomType(column: i32, row: i32, currentType: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        return -1;
    }
}

