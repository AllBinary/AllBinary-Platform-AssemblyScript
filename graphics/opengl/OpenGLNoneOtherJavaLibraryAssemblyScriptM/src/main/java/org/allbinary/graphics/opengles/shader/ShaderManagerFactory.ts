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

@global export class ShaderManagerFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.graphics.opengles.shader.ShaderManagerFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ShaderManagerFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); ShaderManagerFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ShaderManagerFactory.jclinitDone = true;
        ShaderManagerFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ShaderManagerFactory | null = null;
    static get instance(): ShaderManagerFactory | null {
        ShaderManagerFactory.jclinit();
        return ShaderManagerFactory.jv_instance;
    }
    static set instance(value: ShaderManagerFactory | null) {
        ShaderManagerFactory.jclinit();
        ShaderManagerFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        ShaderManagerFactory.jv_instance = new ShaderManagerFactory().jinit_ShaderManagerFactory_0();
    }

    jinit_ShaderManagerFactory_0(): ShaderManagerFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): ShaderManagerFactory | null {
        return ShaderManagerFactory.instance;
    }
    

    create(): ShaderManager | null {
        if (JThrowable.pending !== null) return null;
        return ShaderManager.getInstance();
    }
}

