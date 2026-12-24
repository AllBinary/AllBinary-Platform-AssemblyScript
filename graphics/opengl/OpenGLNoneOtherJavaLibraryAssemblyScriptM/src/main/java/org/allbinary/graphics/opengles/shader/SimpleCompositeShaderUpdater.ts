/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2025 AllBinary 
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
// package org.allbinary.graphics.opengles.shader

@global export class SimpleCompositeShaderUpdater extends CompositeShaderUpdater {

    jclassName(): string {
        return "org.allbinary.graphics.opengles.shader.SimpleCompositeShaderUpdater";
    }
    

    jinit_SimpleCompositeShaderUpdater_4(uniformBlockArray: StaticArray<string | null> | null, uniformArray: StaticArray<string | null> | null, attributeArray: StaticArray<string | null> | null, attributeHandleArray: StaticArray<i32> | null): SimpleCompositeShaderUpdater {
        if (JThrowable.pending !== null) return this;
        super.jinit_CompositeShaderUpdater_4(uniformBlockArray, uniformArray, attributeArray, attributeHandleArray);
        return this;
    }
}

