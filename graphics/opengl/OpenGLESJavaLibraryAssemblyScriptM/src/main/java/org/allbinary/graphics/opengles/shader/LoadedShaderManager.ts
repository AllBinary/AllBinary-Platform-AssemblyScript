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
    @lazy static jv_instance: ShaderManager | null = null;
    @lazy static js_instance: bool = false;
    static get instance(): ShaderManager | null {
        if (!LoadedShaderManager.js_instance) {
            LoadedShaderManager.js_instance = true;
            LoadedShaderManager.jv_instance = new ShaderManager().jinit_ShaderManager_2(-1, -1);
        }
        return LoadedShaderManager.jv_instance;
    }
    static set instance(value: ShaderManager | null) {
        LoadedShaderManager.js_instance = true;
        LoadedShaderManager.jv_instance = value;
    }

    jinit_LoadedShaderManager_0(): LoadedShaderManager {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): ShaderManager | null {
        return LoadedShaderManager.instance;
    }
}

