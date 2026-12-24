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

@global export class LoadedShaderManager extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.opengles.shader.LoadedShaderManager";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (LoadedShaderManager.jclinitDone) return;
        const jsaved = JThrowable.take(); LoadedShaderManager.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        LoadedShaderManager.jclinitDone = true;
        LoadedShaderManager.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ShaderManager | null = null;
    static get instance(): ShaderManager | null {
        LoadedShaderManager.jclinit();
        return LoadedShaderManager.jv_instance;
    }
    static set instance(value: ShaderManager | null) {
        LoadedShaderManager.jclinit();
        LoadedShaderManager.jv_instance = value;
    }
    static jclinit_instance(): void {
        LoadedShaderManager.jv_instance = new ShaderManager().jinit_ShaderManager_2(-1, -1);
    }

    jinit_LoadedShaderManager_0(): LoadedShaderManager {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): ShaderManager | null {
        return LoadedShaderManager.instance;
    }
}

