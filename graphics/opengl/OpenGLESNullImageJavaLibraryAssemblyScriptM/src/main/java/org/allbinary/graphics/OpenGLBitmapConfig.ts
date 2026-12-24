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
// package org.allbinary.graphics

@global export class OpenGLBitmapConfig extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.OpenGLBitmapConfig";
    }
    bitmapConfig: Object | null = null;

    jfields_OpenGLBitmapConfig(): void {
    
    }
    

    jinit_OpenGLBitmapConfig_1(bitmapConfig: Object | null): OpenGLBitmapConfig {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_OpenGLBitmapConfig();
        this.bitmapConfig = bitmapConfig;
        return this;
    }
}

