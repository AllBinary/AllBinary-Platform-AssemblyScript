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

@global export class NullOpenGLTextureProcessor extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.opengles.shader.NullOpenGLTextureProcessor";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullOpenGLTextureProcessor.jclinitDone) return;
        const jsaved = JThrowable.take(); NullOpenGLTextureProcessor.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullOpenGLTextureProcessor.jclinitDone = true;
        NullOpenGLTextureProcessor.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: OpenGLObject3dProcessor | null = null;
    static get instance(): OpenGLObject3dProcessor | null {
        NullOpenGLTextureProcessor.jclinit();
        return NullOpenGLTextureProcessor.jv_instance;
    }
    static set instance(value: OpenGLObject3dProcessor | null) {
        NullOpenGLTextureProcessor.jclinit();
        NullOpenGLTextureProcessor.jv_instance = value;
    }
    static jclinit_instance(): void {
        NullOpenGLTextureProcessor.jv_instance = new OpenGLObject3dProcessor().jinit_OpenGLObject3dProcessor_0();
    }

    jinit_NullOpenGLTextureProcessor_0(): NullOpenGLTextureProcessor {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): OpenGLObject3dProcessor | null {
        return NullOpenGLTextureProcessor.instance;
    }
}

