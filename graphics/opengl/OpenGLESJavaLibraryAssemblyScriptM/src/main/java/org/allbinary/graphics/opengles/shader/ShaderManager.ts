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
// import javax.microedition.khronos.opengles.GL10
// import org.allbinary.string.CommonStrings
// import org.allbinary.util.BasicArrayList

@global export class ShaderManager extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.opengles.shader.ShaderManager";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ShaderManager.jclinitDone) return;
        const jsaved = JThrowable.take(); ShaderManager.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ShaderManager.jclinitDone = true;
        ShaderManager.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ShaderManager | null = null;
    static get instance(): ShaderManager | null {
        ShaderManager.jclinit();
        return ShaderManager.jv_instance;
    }
    static set instance(value: ShaderManager | null) {
        ShaderManager.jclinit();
        ShaderManager.jv_instance = value;
    }
    static jclinit_instance(): void {
        ShaderManager.jv_instance = new ShaderManager().jinit_ShaderManager_2(-1, -1);
    }
    commonStrings: CommonStrings | null = null;
    LOAD_SHADER: string | null = null;
    __VERSION__: string | null = null;
    GL_VERTEX_SHADER: i32 = 0;
    GL_FRAGMENT_SHADER: i32 = 0;

    jfields_ShaderManager(): void {
    this.commonStrings = CommonStrings.getInstance();
    this.LOAD_SHADER = "loadShader";
    this.__VERSION__ = "__VERSION__";
    
    
    }
    

    static getInstance(): ShaderManager | null {
        return ShaderManager.instance;
    }
    

    jinit_ShaderManager_2(GL_VERTEX_SHADER: i32, GL_FRAGMENT_SHADER: i32): ShaderManager {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_ShaderManager();
        this.GL_VERTEX_SHADER = GL_VERTEX_SHADER;
        this.GL_FRAGMENT_SHADER = GL_FRAGMENT_SHADER;
        return this;
    }
    

    load(gl: GL10 | null, resource: string | null, shaderAsStringArray: StaticArray<string | null> | null, shaderType: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        return -1;
    }
    

    loadShader(gl: GL10 | null, resource: string | null, stringList: BasicArrayList | null, shaderType: i32): i32 {
        if (JThrowable.pending !== null) return 0;
        return -1;
    }
}

