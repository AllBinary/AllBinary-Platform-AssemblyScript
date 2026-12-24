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
// import javax.microedition.khronos.egl.EGLConfig
// import javax.microedition.khronos.opengles.GL10
// import org.allbinary.graphics.opengles.renderer.RendererStrings
// import org.allbinary.string.CommonStrings

@global export class ShaderUpdater extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.opengles.shader.ShaderUpdater";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ShaderUpdater.jclinitDone) return;
        const jsaved = JThrowable.take(); ShaderUpdater.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ShaderUpdater.jclinitDone = true;
        ShaderUpdater.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ShaderUpdater | null = null;
    static get instance(): ShaderUpdater | null {
        ShaderUpdater.jclinit();
        return ShaderUpdater.jv_instance;
    }
    static set instance(value: ShaderUpdater | null) {
        ShaderUpdater.jclinit();
        ShaderUpdater.jv_instance = value;
    }
    static jclinit_instance(): void {
        ShaderUpdater.jv_instance = new ShaderUpdater().jinit_ShaderUpdater_0();
    }
    commonStrings: CommonStrings | null = null;
    rendererStrings: RendererStrings | null = null;

    jfields_ShaderUpdater(): void {
    this.commonStrings = CommonStrings.getInstance();
    this.rendererStrings = RendererStrings.getInstance();
    }

    jinit_ShaderUpdater_0(): ShaderUpdater {
        super.jinit_JObject_0();
        this.jfields_ShaderUpdater();
        return this;
    }
    

    static getInstance(): ShaderUpdater | null {
        return ShaderUpdater.instance;
    }
    

    onSurfaceCreated(gl: GL10 | null, eglConfig: EGLConfig | null): void {
    }
}

