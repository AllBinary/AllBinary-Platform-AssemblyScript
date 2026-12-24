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
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.string.StringUtil
// import org.allbinary.string.CommonSeps

@global export class CompositeShaderUpdater extends ShaderUpdater {

    jclassName(): string {
        return "org.allbinary.graphics.opengles.shader.CompositeShaderUpdater";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (CompositeShaderUpdater.jclinitDone) return;
        const jsaved = JThrowable.take(); CompositeShaderUpdater.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        CompositeShaderUpdater.jclinitDone = true;
        CompositeShaderUpdater.jclinit_instanceC(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instanceC: CompositeShaderUpdater | null = null;
    static get instanceC(): CompositeShaderUpdater | null {
        CompositeShaderUpdater.jclinit();
        return CompositeShaderUpdater.jv_instanceC;
    }
    static set instanceC(value: CompositeShaderUpdater | null) {
        CompositeShaderUpdater.jclinit();
        CompositeShaderUpdater.jv_instanceC = value;
    }
    static jclinit_instanceC(): void {
        CompositeShaderUpdater.jv_instanceC = new CompositeShaderUpdater().jinit_CompositeShaderUpdater_4(jnp<StringUtil | null>(StringUtil.getInstance()).getArrayInstance(), jnp<StringUtil | null>(StringUtil.getInstance()).getArrayInstance(), jnp<StringUtil | null>(StringUtil.getInstance()).getArrayInstance(), jnp<NullUtil | null>(NullUtil.getInstance()).NULL_INT_ARRAY);
    }
    commonSeps: CommonSeps | null = null;
    shaderStrings: ShaderStrings | null = null;
    uniformBlockHandleArray: StaticArray<i32> | null = null;
    uniformBlockArray: StaticArray<string | null> | null = null;
    uniformHandleArray: StaticArray<i32> | null = null;
    uniformArray: StaticArray<string | null> | null = null;
    attributeHandleArray: StaticArray<i32> | null = null;
    attributeArray: StaticArray<string | null> | null = null;

    jfields_CompositeShaderUpdater(): void {
    this.commonSeps = CommonSeps.getInstance();
    this.shaderStrings = ShaderStrings.getInstance();
    
    
    
    
    
    
    }
    

    static getInstance(): CompositeShaderUpdater | null {
        return CompositeShaderUpdater.instanceC;
    }
    

    jinit_CompositeShaderUpdater_4(uniformBlockArray: StaticArray<string | null> | null, uniformArray: StaticArray<string | null> | null, attributeArray: StaticArray<string | null> | null, attributeHandleArray: StaticArray<i32> | null): CompositeShaderUpdater {
        if (JThrowable.pending !== null) return this;
        super.jinit_ShaderUpdater_0();
        this.jfields_CompositeShaderUpdater();
        this.uniformBlockArray = uniformBlockArray;
        this.uniformBlockHandleArray = new StaticArray<i32>(this.uniformBlockArray!.length);
        this.uniformArray = uniformArray;
        this.uniformHandleArray = new StaticArray<i32>(this.uniformArray!.length);
        this.attributeArray = attributeArray;
        this.attributeHandleArray = attributeHandleArray;
        return this;
    }
    

    onSurfaceCreated_3(gl: GL10 | null, eglConfig: EGLConfig | null, programHandle: i32): void {
    }
    

    onSurfaceDestroyed(gl: GL10 | null): void {
    }
}

